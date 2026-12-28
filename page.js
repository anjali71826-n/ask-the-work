// Draws the receipts, beside the chat and in the full list, and hands the tools to the chat.

import { EVIDENCE, PROJECTS, SITE, linkOf } from './work.js';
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
  const head = make('p', 'receipt-claim');
  head.append(make('strong', '', record.value), ` ${record.claim}`);
  card.append(head, make('blockquote', '', record.quote));
  if (record.caveat) {
    const caveat = make('p', 'receipt-caveat');
    caveat.append(make('span', '', 'Caveat'), ` ${record.caveat}`);
    card.append(caveat);
  }
  const link = make('a', '', `Read it in ${PROJECTS[record.project].name}`);
  link.href = linkOf(record);
  link.target = '_blank';
  link.rel = 'noopener';
  card.append(link);
  return card;
}

// The receipts for the latest answer sit beside the chat. A new search clears them, so an old source never stands
// next to a new answer.
const shown = document.querySelector('#shown');
const empty = shown.firstElementChild;

document.querySelector('aiconnect-chat').tools = {
  listTools: tools.listTools,
  async callTool(name, args) {
    const result = await tools.callTool(name, args);
    shown.replaceChildren(...(name === 'show_receipts' ? recordsOf(args.ids).map(receipt) : [empty]));
    return result;
  },
};

const ledger = document.querySelector('#ledger');
for (const [id, { name, thumb }] of Object.entries(PROJECTS)) {
  const group = make('section');
  const title = make('h3');
  const picture = make('span', 'th', thumb ? '' : name[0]);
  picture.setAttribute('aria-hidden', 'true');
  if (thumb) {
    const image = make('img');
    image.src = `${SITE}/${thumb}`;
    image.alt = '';
    image.loading = 'lazy';
    picture.append(image);
  }
  title.append(picture, name);
  group.append(title);
  for (const record of EVIDENCE.filter(({ project }) => project === id)) {
    const row = make('details');
    const line = make('summary');
    line.append(make('strong', '', record.value), make('span', '', record.claim));
    row.append(line, receipt(record));
    group.append(row);
  }
  ledger.append(group);
}
document.querySelector('#count').textContent = String(EVIDENCE.length);
