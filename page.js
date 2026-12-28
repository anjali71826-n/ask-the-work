// The page around the chat: the list of sources, and the proof panel that shows either the receipts of the latest
// answer or every record of the source the visitor picked.

import { EVIDENCE, PROJECTS, linkOf } from './work.js';
import { recordsOf, tools } from './tools.js';

const make = (tag, className, text) => {
  const node = document.createElement(tag);
  if (className) {
    node.className = className;
  }
  if (text) {
    node.textContent = text;
  }
  return node;
};

function receipt(record) {
  const card = make('article', 'receipt');
  const claim = make('p', 'claim');
  claim.append(make('strong', '', record.value), ` ${record.claim}`);
  const quote = make('blockquote');
  quote.textContent = record.quote;
  card.append(claim, quote);
  if (record.caveat) {
    const caveat = make('p', 'caveat');
    caveat.append(make('span', '', 'Caveat'), record.caveat);
    card.append(caveat);
  }
  const link = make('a', '', `Open in ${PROJECTS[record.project].name}`);
  link.href = linkOf(record);
  link.target = '_blank';
  link.rel = 'noopener';
  card.append(link);
  return card;
}

const proof = document.querySelector('#proof');
const title = document.querySelector('#proof-title');
const shown = document.querySelector('#shown');
const sources = document.querySelector('#sources');

// The orb of the voicebot's call screen, moving while the chat looks for a source.
function searching() {
  const stage = make('div', 'stage live');
  stage.append(make('span', 'orb'), make('p', '', 'Looking for the source'));
  return stage;
}

function showProof(heading, nodes, source) {
  title.textContent = heading;
  shown.replaceChildren(...nodes);
  proof.scrollTop = 0;
  for (const button of sources.querySelectorAll('button')) {
    button.setAttribute('aria-pressed', String(button.dataset.source === source));
  }
}

for (const [id, { name }] of Object.entries(PROJECTS)) {
  const records = EVIDENCE.filter(({ project }) => project === id);
  const button = make('button', '', name);
  button.type = 'button';
  button.dataset.source = id;
  button.setAttribute('aria-pressed', 'false');
  button.append(make('span', 'count', String(records.length)));
  button.addEventListener('click', () => {
    showProof(name, records.map(receipt), id);
    // On a phone the panel sits under the chat.
    if (matchMedia('(max-width: 900px)').matches) {
      proof.scrollIntoView();
    }
  });
  const item = make('li');
  item.append(button);
  sources.append(item);
}

// A new search clears the panel, so an old source never stands next to a new answer.
document.querySelector('aiconnect-chat').tools = {
  listTools: tools.listTools,
  async callTool(name, args) {
    const result = await tools.callTool(name, args);
    if (name === 'show_receipts') {
      const records = recordsOf(args.ids);
      showProof(`Proof for this answer (${records.length})`, records.map(receipt));
    } else {
      showProof('Proof', [searching()]);
    }
    return result;
  },
};
