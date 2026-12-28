// The three tools the visitor's model gets. They run in the page, on the evidence in work.js, so the page needs no
// server. The cards beside the chat come from the ids given to show_receipts, never from the model's own words.

import { EVIDENCE, PROJECTS } from './work.js';

const STOP_WORDS = new Set(('a an and any are as at be by can did do does for from had has have how in is it its me my '
  + 'of on or she he they that the their them this to was we were what when where which who why with you your anjali '
  + 'work worked tell show about ever').split(' '));

// Light stemming, so "prototypes" finds "prototype" and "testing" finds "tested".
const stem = (word) => (word.length > 4 ? word.replace(/(ing|ies|ed|es|s|e|y)$/, '') : word);

const wordsOf = (text) => (text.toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? [])
  .filter((word) => !STOP_WORDS.has(word)).map(stem);

const INDEX = EVIDENCE.map((record) => ({
  record,
  strong: new Set(wordsOf(`${record.about} ${PROJECTS[record.project].name}`)),
  weak: new Set(wordsOf(`${record.value} ${record.claim} ${record.quote} ${record.caveat ?? ''}`)),
}));

export function findEvidence(query, project) {
  const words = [...new Set(wordsOf(String(query ?? '')))];
  return INDEX
    .filter(({ record }) => !project || record.project === project)
    .map(({ record, strong, weak }) => ({
      record, score: words.reduce((sum, word) => sum + (strong.has(word) ? 3 : 0) + (weak.has(word) ? 1 : 0), 0),
    }))
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 6)
    .map(({ record }) => record);
}

const forModel = ({ id, project, value, claim, quote, caveat }) => (
  { id, project: PROJECTS[project].name, value, claim, quote, ...(caveat ? { caveat } : {}) });

export const recordsOf = (ids) => [...new Set(Array.isArray(ids) ? ids : [])]
  .map((id) => EVIDENCE.find((record) => record.id === id)).filter(Boolean).slice(0, 3);

const readOnly = { readOnlyHint: true };

export const tools = {
  async listTools() {
    return [
      {
        name: 'find_evidence', annotations: readOnly,
        description: 'Search the portfolio for claims with their source sentence and caveat. Call it before any answer '
          + 'about the work. Use plain topic words, such as "user research" or "what went wrong".',
        inputSchema: {
          type: 'object', required: ['query'],
          properties: {
            query: { type: 'string', description: 'Topic words' },
            project: { type: 'string', enum: Object.keys(PROJECTS), description: 'Only this project' },
          },
        },
      },
      {
        name: 'list_projects', annotations: readOnly,
        description: 'List every project with the ids of its evidence.',
        inputSchema: { type: 'object', properties: {} },
      },
      {
        name: 'show_receipts', annotations: readOnly,
        description: 'Show the visitor the source of what you are about to say. Pass the ids of the 1 to 3 records your '
          + 'answer relies on, then write the answer.',
        inputSchema: {
          type: 'object', required: ['ids'],
          properties: { ids: { type: 'array', items: { type: 'string' }, minItems: 1, maxItems: 3 } },
        },
      },
    ];
  },
  async callTool(name, args) {
    if (name === 'find_evidence') {
      const found = findEvidence(args.query, args.project);
      return JSON.stringify(found.length ? found.map(forModel)
        : { found: 0, note: 'The portfolio does not show this. Say so, and do not guess.' });
    }
    if (name === 'list_projects') {
      return JSON.stringify(Object.entries(PROJECTS).map(([id, { name: title }]) => ({
        id, title, evidence: EVIDENCE.filter((record) => record.project === id).map((record) => record.id),
      })));
    }
    if (name === 'show_receipts') {
      const records = recordsOf(args.ids);
      if (!records.length) {
        throw new Error('No record has these ids. Take ids from find_evidence.');
      }
      return JSON.stringify({ shown: records.map(({ id }) => id) });
    }
    throw new Error(`Unknown tool ${name}`);
  },
};
