// The evidence the chat may cite. Each record is one claim from the public portfolio: the number, the sentence it
// comes from, word for word, and the caveat the portfolio gives with it. The model picks records by id. It never
// writes a number or a quote into a card.

export const SITE = 'https://www.uiuxanjali.com';

export const PROJECTS = {
  harmony: { name: 'Contact center workspace', page: 'contact-center-workspace.html', thumb: 'assets/thumbs/workspace-v2.jpg' },
  voicebot: { name: 'Voicebot', page: 'ai-voicebot.html', thumb: 'assets/thumbs/voicebot-v2.jpg' },
  chatbots: { name: 'Chatbots', page: 'cogno-ai-chatbot.html', thumb: 'assets/thumbs/chatbots-v2.jpg' },
  signal: { name: 'Signal design system', page: 'signal-design-system.html', mark: 'Aa' },
  build: { name: 'Side projects', page: 'genai-lab.html', mark: 'ai' },
};

export const EVIDENCE = [
  // Contact center workspace
  {
    id: 'harmony-first-call', project: 'harmony', at: 'adoption', value: '91%',
    claim: 'less time from login to first call, 7m 05s to 38s',
    quote: 'Four customer accounts ran both versions between Feb and Aug 2026. The numbers at the top of this page come from this comparison.',
    caveat: 'The Harmony sample is small, about 360 users.',
    about: 'speed time efficiency impact results metrics outcome agents',
  },
  {
    id: 'harmony-went-wrong', project: 'harmony', at: 'adoption', value: '63.6%',
    claim: 'of Harmony logins led to a call, against 82.2% on the old tool',
    quote: 'One number went the other way: fewer Harmony logins led to a call (82.2% on 4x, 63.6% on Harmony), partly because some Harmony users were supervisors or pilot testers.',
    caveat: 'We need to separate supervisors and testers from agents before reading this as a problem.',
    about: 'failure failed wrong worse mistake regression drop negative honest metrics',
  },
  {
    id: 'harmony-floor-visits', project: 'harmony', at: 'research', value: '41 points',
    claim: 'collected from six customers and testing',
    quote: 'I sat with agents during live calls at redBus, Ather and Slice for 1 to 2 days each, without stepping in, then interviewed agents and supervisors.',
    about: 'user research field study interviews shadowing observation discovery',
  },
  {
    id: 'harmony-usability', project: 'harmony', at: 'research', value: '92 issues',
    claim: 'found with 12 people, each with a type, a fix and a priority',
    quote: 'I tested the new build with 12 people: 5 new to the product and 7 who knew 4x.',
    about: 'usability testing user research validation prioritisation prioritization severity',
  },
  {
    id: 'harmony-constraint', project: 'harmony', at: 'evolution', value: 'Changed course',
    claim: 'when the first concept did not fit the backend',
    quote: 'But the backend treats each call, chat and email as a separate interaction with its own queue, SLA, timer and disposition. Changing that was out of scope. So I kept the customer as the anchor in the frontend.',
    about: 'tradeoff trade-off constraint engineering technical decision scope compromise iteration',
  },
  {
    id: 'harmony-priorities', project: 'harmony', at: 'priorities', value: '3 questions',
    claim: 'decided what was solved first',
    quote: 'I sorted every point by three questions: does it happen on every call, does it hit every agent, and is it inside the agent workspace?',
    about: 'product management prioritise prioritize roadmap scope phases strategy pm',
  },
  {
    id: 'harmony-adoption', project: 'harmony', at: 'adoption', value: '12.9×',
    claim: 'more daily active users, 328 to 4,241',
    quote: 'I owned adoption for the contact center product (ECC) while agents moved from 4x to Harmony: Amplitude tracking, in-app guides, surveys and the Help Center.',
    caveat: 'Most of these users were still on 4x, so the growth and guide numbers are for ECC as a whole.',
    about: 'product ownership owner growth launch onboarding analytics amplitude management pm',
  },
  {
    id: 'harmony-ignored-guides', project: 'harmony', at: 'adoption', value: '96%',
    claim: 'of viewers dismissed the Ask AI announcement',
    quote: 'Guides shown on every page get ignored. Guides tied to a page, like the Live Monitoring tips, were completed by about half.',
    about: 'failure failed wrong mistake learned lesson onboarding honest',
  },
  // Voicebot
  {
    id: 'voicebot-growth', project: 'voicebot', at: 'adoption', value: '4.2×',
    claim: 'more bots created per month, January to October 2026, 109 to 460',
    quote: 'I owned adoption for the voicebot: success metrics, Amplitude tracking, in-app guides, surveys and the Resource Center.',
    caveat: 'The numbers below cover production from the first tracked day, 17 Dec 2025, to 18 Nov 2026.',
    about: 'ai growth impact results metrics product ownership owner launch pm management',
  },
  {
    id: 'voicebot-help', project: 'voicebot', at: 'adoption', value: '42.2%',
    claim: 'of users who saw an in-app guide built a bot, against 4.3% who saw no help',
    quote: 'Users who saw in-app help built bots far more often than users who saw none.',
    caveat: 'This is a comparison of groups, not a controlled test.',
    about: 'activation onboarding conversion experiment causation metrics analytics growth',
  },
  {
    id: 'voicebot-entry-point', project: 'voicebot', at: 'adoption', value: '35%',
    claim: 'more time to start after the builder redesign',
    quote: 'The redesign made bots more reliable but the entry point harder to find: fewer Build Bot clicks and 35% more time to start. The next fix is the entry point.',
    about: 'failure failed wrong worse mistake regression drop negative honest next',
  },
  {
    id: 'voicebot-latency', project: 'voicebot', at: 'research', value: 'Under 1 second',
    claim: 'per turn, set by what pilot callers said',
    quote: 'A sub-second response time became a hard requirement.',
    about: 'ai voice conversation design latency research requirement engineering prd',
  },
  {
    id: 'voicebot-wizard-of-oz', project: 'voicebot', at: 'research', value: 'Tested before AI',
    claim: 'with people playing the bot on real phone lines',
    quote: 'Before the AI was ready, people played the bot on real phone lines. This showed how much delay and formality callers would accept.',
    about: 'user research prototype validation ai wizard of oz experiment discovery',
  },
  {
    id: 'voicebot-builder', project: 'voicebot', at: 'decisions', value: 'A sentence',
    claim: 'starts the builder, where a flowchart was expected',
    quote: 'Instead of a flowchart editor, the builder starts with plain language. You describe the callers, the goal and the guardrails, and the AI drafts the call flow.',
    about: 'ai agent builder no-code prompt decision tradeoff 0 to 1',
  },
  {
    id: 'voicebot-human', project: 'voicebot', at: 'decisions', value: 'Always a person',
    claim: 'behind the bot, with the context attached',
    quote: 'When a case is complex or emotional, like a fraud dispute, the bot doesn\'t improvise. It transfers the call to a person with the summary, intent, captured details and a sentiment flag.',
    about: 'ai safety trust handoff escalation guardrails human in the loop',
  },
  // Chatbots
  {
    id: 'chatbots-automation', project: 'chatbots', at: '', value: '28% → 56%',
    claim: 'bot automation rate',
    quote: 'I worked on the conversation design and the agent console, including when the bot should hand over to a person.',
    about: 'ai chatbot impact results metrics conversation design automation whatsapp',
  },
  // Design system
  {
    id: 'signal-review-time', project: 'signal', at: '', value: '−80%',
    claim: 'design review cycle time',
    quote: 'With tokens and specs in place, most work now clears in one round. This was measured across squad design reviews before and after rollout.',
    about: 'design system tokens impact results efficiency metrics speed',
  },
  {
    id: 'signal-governance', project: 'signal', at: '', value: '48 hours',
    claim: 'to a decision on a proposed pattern',
    quote: 'Design systems often fail when squads start forking them. We set up a contribution process that is faster than forking',
    about: 'design system governance rfc collaboration engineers process teamwork contribution open source',
  },
  // Side projects
  {
    id: 'build-mf-facts', project: 'build', at: '', value: '12 of 12',
    claim: 'checks passed by MF Facts, a fund assistant that cites its source',
    quote: 'for finance questions, people trust the answer trace. It shows which guardrail ran, what it found and which page the fact came from.',
    about: 'ai rag code coding build built shipped developer engineer retrieval guardrails trust github pages prototype',
  },
  {
    id: 'build-scheduler', project: 'build', at: '', value: 'Voice scheduler',
    claim: 'books, cancels and reschedules on a real calendar',
    quote: 'the useful part is the logic before it acts. It checks for clashes and suggests other times, like an assistant would.',
    about: 'ai agent code coding build built shipped developer engineer next.js api voice',
  },
];

export const linkOf = ({ project, at }) => `${SITE}/${PROJECTS[project].page}${at ? `#${at}` : ''}`;
