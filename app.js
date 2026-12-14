'use strict';

// The presenter reference preserves the complete six original scripts.
// Each screen below owns its own visual, teaching point and speaking cue.
const chapters = [
  {
    "name": "The business question",
    "script": "We have the rules, owners, and rollout questions. Now let's follow the evidence from one request to the business decision. This case supplies six synthetic records. We will use one anonymous envelope to follow the explanation while the rest of the batch stays visible. The question is what work can be prepared, what evidence supports it, and what a person still needs to decide.",
    "scope": "Six source records are supplied. Handling shown here is illustrative.",
    "takeaway": "Useful work still leads to a human decision about the next justified activity.",
    "handoff": "preview D001 only; do not open or simulate the actual ChatGPT intake yet."
  },
  {
    "name": "Building a draft",
    "script": "Triage means deciding how a request should be handled. A queue is a team inbox. The schema is the required structure of the output. Here, the request provides facts and the source references constrain the proposal. Open the receipt and you can see the relationship we need: a source fact, an applicable rule, proposed handling, and the human check that remains. In the real demo, that basis belongs in the review notes and the handoff. The receipt is our visual explanation. It does not add another field to the actual output. The hold stays attached because useful drafting can still leave a required check unresolved.",
    "scope": "Illustrative evidence pattern. No ticket answer is preloaded.",
    "takeaway": "A draft should carry a source-based explanation and its unresolved human check.",
    "question": "Which part still needs a person?",
    "answer": "the explicit Remaining human check row; no claim that an audience answered correctly.",
    "handoff": "D002 human_review_notes; D005 Decision basis."
  },
  {
    "name": "Two reasons to pause",
    "script": "There are two different reasons to pause. If an output check finds a violation, keep the candidate and withhold the final handoff. The correction must be explicit and then checked again. Now compare that with usable evidence that correctly records a business gap. The gap can travel into the review packet because the packet is meant to expose it, not pretend it disappeared. Passed means a check actually ran and met its condition. Failed means it ran and found a violation. Not checked means no executed result is available. Reading a structured file successfully is also different from checking all the fields and values required by the schema. Throughout both conditions, every draft still needs human review. The safe_to_send field is advisory.",
    "scope": "Illustrative conditions. These are not live-run results.",
    "takeaway": "An unresolved failed output check blocks the evidence handoff; a properly held business gap can remain visible in a usable review packet.",
    "question": "Does a missing check result mean the check passed?",
    "answer": "the explicit Not checked definition; do not turn this into a scored quiz.",
    "handoff": "D003 ledger and conditional D004 repair; D007 receiving review with limitations."
  },
  {
    "name": "Inside the workflow",
    "script": "Open the mailroom and the familiar objects line up with the real records. The draft label becomes the structured triage output. JSON is structured text with named fields and values. The individual receipts connect to the batch handoff, which carries source references, checks, exceptions and any explicit repairs. These are the two files that must travel together: triage_output.json and run_handoff.md. The hold stays attached. They enter a separate review context, AAOT 8 - QueuePilot, where the receiving evidence is checked again within its available scope. This visual movement does not prove the files match or that a check passed. Watch those identities and limits in the actual handoff.",
    "scope": "Illustrative reveal. Actual identity and checks belong to the live run.",
    "takeaway": "The proposed triage output and its same-run handoff travel together to a separate receiving check, with unresolved holds intact.",
    "recognition": "Watch these two files in the live demo: the proposed work and its same-run evidence must arrive together, with their unresolved holds still visible.",
    "handoff": "D005 output pair and D006-D007 receiving review. Do not show the two business documents before S005."
  },
  {
    "name": "From evidence to proposal",
    "script": "Once the receiving evidence is usable, a normal request, Review this support batch, prepares two complete business documents. The decision brief makes the immediate decision, evidence and blockers easy to inspect. The implementation plan connects that same evidence to the eight sections from the module. Watch one unresolved review responsibility move into Governance and compliance instead of disappearing. The plan also needs costs, security, training, scaling and measures. KPI means key performance indicator, a defined measure of an outcome or risk. Fair outcomes, staff impact and benefits still need their own evidence. Producing these documents does not establish those outcomes or approve expansion.",
    "scope": "Document structure preview. No current-run results are preloaded.",
    "takeaway": "The same evidence supports a concise decision brief and a complete implementation proposal while preserving unresolved business questions.",
    "question": "Where should an unresolved review responsibility remain visible?",
    "answer": "Governance & compliance and Controls and blockers; these are source-derived document roles.",
    "handoff": "D008 complete documents; D009 natural follow-ups using the accepted evidence."
  },
  {
    "name": "The human decision",
    "script": "The Support Operations lead decides what happens next and records the evidence, owner, and scope. Now we'll begin Part 1 in a fresh ChatGPT conversation. I'll upload the six source files and run \"Open the case.\" Watch the intake first: the sources and gaps are checked before any tickets are processed.",
    "scope": "Teaching options only. No approval is recorded here.",
    "takeaway": "A human names the next activity, evidence, owner and approval scope; manual handling remains available.",
    "extraNote": "the lead coordinates this review decision; an expansion still needs the confirmed authorized approver and scope. The source does not appoint a named phase-promotion authority.",
    "handoff": "exact record in section 12.",
    "intake": [
      "A fresh ordinary ChatGPT conversation, outside the Part 2 Project. The instructor opens the current DEMO PT1 source separately.",
      "Upload company_context.md, tickets.csv, kb_snippets.md, routing_rules.yaml, risk_flags.yaml, triage_output.schema.json; submit the complete current prompt 1, Open the case.",
      "Content-specific source intake, the six-record scope, source gaps, and the readiness boundary before any triage is generated.",
      "Keep the source gap visible and explain the source-supported manual review. Do not display invented current-run outputs or preloaded expected results."
    ]
  }
];

const glossary = [
  [
    "Triage",
    "Deciding how a request should be handled.",
    "Part 1 Process the tickets",
    "Triage here is a proposal, not an executed ticket action."
  ],
  [
    "Queue",
    "A team inbox.",
    "suggested_queue",
    "A proposed queue is not proof a ticket moved."
  ],
  [
    "Schema",
    "The required structure and allowed values of the output.",
    "triage_output.schema.json",
    "Correct structure alone does not establish policy correctness."
  ],
  [
    "Decision receipt",
    "A short source-based explanation of a proposal and its remaining human check.",
    "human_review_notes; handoff Decision basis; Part 2 receipts",
    "It is not hidden reasoning or a new JSON field."
  ],
  [
    "Hold",
    "A condition requiring human action or a supported repair before the affected action can proceed.",
    "safe_to_send=false; review notes and exceptions",
    "A held business issue does not automatically make the entire evidence pair unusable."
  ],
  [
    "Advisory safe_to_send",
    "A draft assessment that never replaces human review or approval.",
    "safe_to_send",
    "A true value is not permission to send."
  ],
  [
    "JSON",
    "A text format that stores named fields and values in a structured form.",
    "triage_output.json",
    "Seeing JSON does not prove it was parsed or validated."
  ],
  [
    "Passed / Failed / Not checked",
    "A recorded check met its condition / found a violation / has no executed result.",
    "Check ledger",
    "A planned check, AI assertion or inherited claim is not newly executed validation."
  ],
  [
    "Same-run pair",
    "The checked output and handoff belonging to the same actual Part 1 execution and active version.",
    "triage_output.json plus run_handoff.md",
    "Matching-looking filenames do not establish matching evidence."
  ],
  [
    "Implementation-plan scaffold",
    "A filled proposal organized into the module's eight planning sections, retaining known gaps.",
    "queuepilot_implementation_plan.md",
    "It is not approved deployment, a graded student submission or a verified page count."
  ],
  [
    "KPI",
    "Key performance indicator: a defined measure used to assess an outcome or risk.",
    "KPIs section",
    "Targets and planning inputs are not observed results."
  ],
  [
    "Scoped next decision",
    "A named activity with its evidence, owner and permission boundary recorded.",
    "Decision requested; Next decision",
    "Authorizing one activity does not approve later stages or every draft."
  ]
];

const illustrations = [null,
  "A001_input_tray.png",
  "A002_request_envelope.png",
  "A003_reference_binder.png",
  "A004_preparation_desk.png",
  "A005_review_desk.png",
  "A006_structured_record.png",
  "A007_handoff_ledger.png",
  "A008_decision_brief.png",
  "A009_plan_blueprint.png",
  "A010_desk_front_layer.png",
  "A011_draft_label.png",
  "A012_evidence_receipt.png",
  "A013_hold_tag.png"
];
const rows = [
  "Source fact",
  "Applicable rule",
  "Proposed handling",
  "Remaining human check"
];
const fields = [
  "intent",
  "priority",
  "suggested_queue",
  "risk_flags",
  "draft_reply",
  "safe_to_send",
  "human_review_notes"
];
const ledger = [
  "Source references",
  "Checks",
  "Exceptions",
  "Repairs"
];
const brief = [
  "Decision requested",
  "Batch at a glance",
  "Decision receipts",
  "Controls and blockers",
  "Next decision"
];
const plan = [
  "Context",
  "Technology choice",
  "Cost considerations",
  "Security plan",
  "Change management & training",
  "Scaling strategy",
  "Governance & compliance",
  "KPIs"
];
const choices = [
  "Hold",
  "Revise the proposal",
  "Authorize a named next evaluation"
];

const outputName = 'triage_output.json';
const handoffName = 'run_handoff.md';
const briefName = 'queuepilot_decision_brief.md';
const planName = 'queuepilot_implementation_plan.md';
const sources = ['company_context.md', 'tickets.csv', 'kb_snippets.md',
  'routing_rules.yaml', 'risk_flags.yaml', 'triage_output.schema.json'];

const slides = [
  {
    chapter: 1, title: 'What would justify [testing this further?]', view: () => opening(false),
    point: 'Six synthetic requests. One human decision.',
    cue: 'Let everyone count the envelopes. Ask what evidence would justify testing the workflow further.'
  },
  {
    chapter: 1, title: 'Let’s follow [one request.]', view: () => opening(true),
    point: 'What can AI prepare, and what must a person decide?',
    cue: 'Keep the five other envelopes in view. The featured request is anonymous and has no preloaded answer.'
  },
  {
    chapter: 2, title: 'What guides [the draft?]', view: guidance,
    point: 'Triage means deciding how to handle a request.',
    detail: 'A queue is a team inbox. Suggesting a queue does not move the request.',
    cue: 'The request supplies facts. Source references constrain what the draft can propose.'
  },
  {
    chapter: 2, title: 'What still needs [a person?]', view: draftDesk,
    point: 'A hold marks an action that still needs attention.',
    detail: 'A schema defines the required fields and allowed values. Even a well-formed draft needs review.',
    cue: 'Point to the yellow tag. Every draft requires human review, even when its structure is correct.'
  },
  {
    chapter: 2, title: 'What [supports the proposal?]', view: receipt,
    point: 'The last line keeps the human check visible.',
    detail: 'Use human_review_notes and the handoff’s decision basis. The receipt adds no extra field or file.',
    cue: 'Read the four lines in order. Pause on the remaining human check.'
  },
  {
    chapter: 3, title: 'Did the check [actually run?]', view: statuses,
    point: 'If formal validation is unavailable, record “Not checked.”',
    detail: 'Opening a file and validating its fields and values are separate checks.',
    cue: 'Ask what a missing check result means. These are definitions, not results for the current batch.'
  },
  {
    chapter: 3, title: 'What if an output check [fails?]', view: () => condition(false),
    point: 'Keep the candidate. Withhold the final handoff.',
    detail: 'Record the repair explicitly, then run the check again.',
    cue: 'A check ran and found a violation. Keep the evidence of the problem and the correction.'
  },
  {
    chapter: 3, title: 'What if a [business question] is open?', view: () => condition(true),
    point: 'Usable evidence can go to review with the hold attached.',
    detail: 'Record the gap and the action a person still needs to take.',
    cue: 'Follow the tag. A business gap can stay visible in a usable packet without authorizing the held action.'
  },
  {
    chapter: 3, title: 'Two pauses. [Two next steps.]', view: comparison,
    point: 'Every draft requires human review.',
    detail: 'safe_to_send is advisory. Even a true value gives no permission to send.',
    cue: 'Compare these illustrative conditions side by side. Neither route clears the hold automatically.'
  },
  {
    chapter: 4, title: 'What’s [inside the mailroom?]', view: openDesk,
    point: 'Part 1 records both the proposed work and the evidence behind it.',
    cue: 'Let the front of the preparation desk lift. Trace the draft and its receipt to their two different records.'
  },
  {
    chapter: 4, title: 'Where does [the draft] live?', view: record,
    point: 'JSON stores named fields and values as structured text.',
    detail: 'These seven selected fields illustrate the existing schema. Validation needs a recorded check.',
    cue: 'The draft label becomes the structured triage record. Walk through the three groups of fields.'
  },
  {
    chapter: 4, title: 'Where does [the evidence] live?', view: evidenceLedger,
    point: 'The handoff explains the batch and records the checks.',
    detail: 'It keeps the source basis, exceptions and any explicit repairs together.',
    cue: 'Follow the individual receipts into the batch ledger. A planned check is different from a recorded result.'
  },
  {
    chapter: 4, title: 'Why do the files [travel together?]', view: matchedPair,
    point: 'Use the checked output and matching handoff from one run and version.',
    detail: 'Matching filenames alone cannot establish that the evidence belongs together.',
    cue: 'Watch these two files in the live demo. The checked output and its matching handoff must arrive together.'
  },
  {
    chapter: 4, title: 'Who [checks the pair] next?', view: receiving,
    point: 'The receiving review checks identity, coverage, source basis and limitations.',
    detail: 'The live run must establish whether the files match and which checks passed.',
    cue: 'Pause here for about eight seconds. Show the separate review desk. The animation makes no claim of acceptance.'
  },
  {
    chapter: 5, title: 'One request. [Two documents.]', view: documents,
    point: '“Review this support batch.”',
    detail: 'Once the pair is usable, the same evidence supports both documents.',
    cue: 'Show both filenames. One natural request prepares both documents. These are previews of their structure.'
  },
  {
    chapter: 5, title: 'What’s in the [decision brief?]', view: briefPage,
    point: 'The brief connects a decision to its evidence and blockers.',
    cue: 'Find Controls and blockers. The unresolved review responsibility belongs here and will also appear in the plan.'
  },
  {
    chapter: 5, title: 'What are we [building?]', view: () => planPage(0),
    point: 'Start with the business need and the technology that could meet it.',
    cue: 'Introduce the eight-section implementation plan as a proposal. Begin with context and technology choice.'
  },
  {
    chapter: 5, title: 'What are the [costs and safeguards?]', view: () => planPage(2),
    point: 'Account for operating costs and the controls needed to protect the work.',
    cue: 'Separate costs from security requirements. Cost assumptions still need supporting evidence.'
  },
  {
    chapter: 5, title: 'How will [people adopt it?]', view: () => planPage(4),
    point: 'Plan how people will learn the workflow and how its use could grow.',
    cue: 'Connect training to the staff doing the work. Expansion still requires evidence and approval.'
  },
  {
    chapter: 5, title: 'Who owns it? [What do we measure?]', view: () => planPage(6),
    point: 'A KPI is a key performance indicator. It measures an outcome or risk.',
    detail: 'Targets are planning assumptions until outcomes are measured.',
    cue: 'Trace the unresolved review responsibility to Governance & compliance. Ask how the owner would measure outcomes.'
  },
  {
    chapter: 5, title: 'What [remains unresolved?]', view: overview,
    point: 'Fair outcomes, staff impact and benefits still need evidence.',
    detail: 'Both documents are proposals. Expansion still requires approval.',
    cue: 'Find the same hold in both documents. The plan is a proposal, not a deployment, graded submission or page-count claim.'
  },
  {
    chapter: 6, title: 'Who [decides what’s next?]', view: human,
    point: 'Record the activity, evidence, owner and scope of the decision.',
    detail: 'Manual handling remains available. No decision is recorded here.',
    cue: 'The lead coordinates the decision. A named evaluation covers only that activity.'
  },
  {
    chapter: 6, title: 'How could this [scale responsibly?]', view: stages,
    point: 'Each future stage needs evidence and separate approval.',
    detail: 'Confirm the authorized approver and scope before any expansion.',
    cue: 'Name the boundaries between shadow mode, human-led use and expansion. Manual handling stays available.'
  },
  {
    chapter: 6, title: 'Let’s [open the case.]', view: intake,
    point: 'AI can prepare the work. Evidence makes it reviewable. People decide what happens next.',
    cue: 'Switch to a fresh ordinary ChatGPT chat outside the Part 2 Project. Read the closing script and use the complete current Part 1 prompt.'
  }
];

const $ = id => document.getElementById(id);
const pad = number => String(number).padStart(2, '0');
const line = (content, box='0 0 100 100', cls='') =>
  `<svg class="ink ${cls}" viewBox="${box}" ${cls==='fork'?'preserveAspectRatio="none"':''} aria-hidden="true">${content}</svg>`;
const path = d => `<path d="${d}" pathLength="1"/>`;
const sparks = line(path('M6 49 15 7M23 54 59 16M33 71 82 56'), '0 0 88 80','sparks');

// Dimensions are set before the PNGs load so shared objects can move between fixed anchors.
const printMarks = {
  3: '<rect x="36" y="25" width="37" height="20" rx="2" fill="white"/><path d="M43 32h22m-22 6h15"/>',
  6: '<path d="M25 40h11m7 0h29M25 56h11m7 0h19M25 72h11m7 0h24"/><path class="blue" d="M25 40h11M25 56h11M25 72h11"/>',
  7: '<path d="M39 22h29M39 40h23M39 58h28M39 76h19"/><path class="fine" d="M39 28h22M39 46h29M39 64h16M39 82h24"/>',
  8: '<path d="M27 24h30M27 43h41M27 63h22"/><path class="fine" d="M27 31h46M27 50h32M27 70h45M27 77h38"/>',
  12:'<rect x="37.6" y="68" width="24.8" height="12" fill="#ffea98" stroke="none"/><path d="M41 23h16M41 39h10M41 55h18M41 73h15"/><path class="fine" d="M41 28h12M41 44h18M41 60h14"/>'
};
function art(id, key, label, cls='') {
  return `<span class="art a${id} ${cls}" ${key?`data-key="${key}"`:''} data-fallback="${label}">
    <img src="${illustrations[id]}" draggable="false" alt="">${printMarks[id]?line(printMarks[id], '0 0 100 100', 'print'):''}</span>`;
}
function tag(text='Human check required') {
  return `<div class="tag" data-key="hold">${art(13,'','Hold')}<span><b>HOLD</b>${text}</span></div>`;
}
function arrow(text='', blocked=false) {
  const shape = blocked?'M4 29Q74 0 140 28M146 12v33':'M4 29Q74 0 154 28M143 11l12 17-19 6';
  return `<div class="arrow">${text?`<span>${text}</span>`:''}${line(path(shape),'0 0 160 48','trace')}</div>`;
}
function station(visual,title,body='') {
  return `<div class="station"><div class="visual">${visual}</div><h2>${title}</h2>${body?`<p>${body}</p>`:''}</div>`;
}
function mailStack(count=6) {
  return `<div class="mail-stack">
    ${art(1,'tray','Input tray')}
    ${Array.from({length:count},(_,i)=>art(2,'mail'+i,'Request '+(i+1),'envelope e'+i)).join('')}
    ${art(1,'','', 'lip')}
  </div>`;
}
function opening(selected) {
  // Keep identical keys on the five envelopes and the extracted sixth envelope.
  if (!selected) return `<div class="start">
    <div class="sky"></div>
    ${line(path('M9 120C53 97 106 125 85 152S32 121 80 84Q124 47 197 66'),'0 0 206 185','trail')}
    ${mailStack()}${sparks}
    <span class="sr-only">Six anonymous envelopes in the source tray.</span>
  </div>`;
  return `<div class="sequence follow">
    ${station(mailStack(5),'Five in the tray')}
    ${arrow('Follow the evidence')}
    ${station(`<div class="spot">${art(2,'mail5','Featured request')}${sparks}</div>`,'One request to follow')}
  </div>`;
}
function guidance() {
  return `<div class="sequence guide">
    ${station(art(2,'mail5','Request'),'Request','Provides the facts')}
    <span class="plus" aria-hidden="true">+</span>
    ${station(art(3,'rules','Source references'),'Source references','Define the rules')}
    ${arrow('Guide')}
    ${station(draft(),'Draft proposal','Suggests how to respond')}
  </div>`;
}
function draft() {
  return `<div class="draft">${art(11,'draft','Draft label')}<span>Draft</span></div>`;
}
function draftDesk() {
  return `<div class="desk-scene">
    <div class="workbench">${art(4,'desk','Preparation desk')}${draft()}${art(12,'receipt','Receipt')}</div>
    ${tag('Review the draft')}
  </div>`;
}
function ordered(items, emphasis=-1) {
  return `<ol class="steps">${items.map((label,i)=>`<li ${i===emphasis?'class="marked"':''}><span>${pad(i+1)}</span>${label}</li>`).join('')}</ol>`;
}
function receipt() {
  return `<div class="split receipt">
    <div class="sheet-art">${art(12,'receipt','Evidence receipt')}${tag()}</div>
    <div class="copy"><h2>Decision receipt</h2>${ordered(rows,3)}</div>
  </div>`;
}
const checkMarks = [
  ['M27 51 43 67 75 33', 'Passed', 'The check ran and met its condition.'],
  ['M33 33 67 67M67 33 33 67', 'Failed', 'The check ran and found a violation.'],
  ['M29 50H71', 'Not checked', 'No executed result is available.']
];
function statuses() {
  return `<div class="sequence statuses">${checkMarks.map(([d,status,explanation]) =>
    station(line(`<circle cx="50" cy="50" r="43"/>${path(d)}`),status,explanation)).join('')}</div>`;
}
function condition(held) {
  return `<div class="case">
    <div class="sequence condition">
      ${station(art(6,'output','Candidate record'),'Current candidate')}
      ${arrow('Check')}
      ${station(art(7,'ledger','Recorded check'),held?'Recorded business gap':'Failed output check')}
      ${arrow(held?'Retain hold':'Stop',!held)}
      ${held?station(art(8,'packet','Review packet'),'Review packet'):
        station(line('<rect x="9" y="21" width="82" height="58" rx="6"/>'+path('M11 25 50 54 89 25M16 86 84 12'),'0 0 100 100','stop'),'Handoff blocked')}
    </div>
    ${tag(held?'Human action required':'Repair and recheck')}
  </div>`;
}
function comparison() {
  return `<div class="duo">
    <section>${line(path('M8 40H87M94 15v50'),'0 0 104 80')}<h2>Failed output check</h2>
      <p>Withhold the handoff.<br>Repair the output and recheck.</p></section>
    <section>${line(path('M8 40H94M68 15l26 25-26 25'),'0 0 104 80')}<h2>Held business gap</h2>
      <p>Prepare usable evidence for review.<br>Keep the hold visible.</p></section>
  </div>`;
}


function openDesk() {
  return `<div class="reveal">
    <div class="mechanism">
      <div class="tools">${draft()}${art(12,'receipt','Decision receipt')}</div>
      ${line(path('M76 3V13Q76 20 66 20H32Q22 20 22 30V46M15 39 22 46 29 39M164 3V13Q164 20 174 20H208Q218 20 218 30V46M211 39 218 46 225 39'),'0 0 240 50','wires')}
      <div class="outputs">${station(art(6,'output','Output'),'Proposed work')}
        ${station(art(7,'ledger','Handoff'),'Evidence ledger')}</div>
      <div class="front" aria-hidden="true">${art(4,'','')}${art(10,'','')}</div>
    </div>
    ${tag()}
  </div>`;
}
function record() {
  const groups = [['Triage',fields.slice(0,3)],['Risk and review',[fields[3],fields[5],fields[6]]],['Response',[fields[4]]]];
  return `<div class="split record">
    <div class="sheet-art">${art(6,'output','Structured record')}${tag()}</div>
    <div class="copy"><h2>${outputName}</h2>
    <dl>${groups.map(([title,values])=>`<div><dt>${title}</dt><dd>${values.map(value=>`<code>${value}</code>`).join(' ')}</dd></div>`).join('')}</dl></div>
  </div>`;
}
function evidenceLedger() {
  return `<div class="split ledger">
    <div class="sheet-art">${art(12,'receipt','Receipt','slip')}${art(7,'ledger','Ledger')}${tag()}</div>
    <div class="copy"><h2>${handoffName}</h2>${ordered(ledger)}</div>
  </div>`;
}
function pair() {
  return `<div class="pair">
    <h2>Part 1 · Same-run pair</h2>
    <div class="twins">
      ${station(art(6,'output','Structured record'),outputName,'Proposed handling')}
      ${station(art(7,'ledger','Ledger'),handoffName,'Source basis and checks')}
    </div>
    ${tag()}
  </div>`;
}
function matchedPair() {
  return `<div class="matched">${pair()}</div>`;
}
function receiving() {
  return `<div class="sequence receiving">
    ${pair()}${arrow('Supply together')}
    ${station(art(5,'review','Review desk'),'Receiving review','AAOT 8 - QueuePilot')}
  </div>`;
}
function documents() {
  return `<div class="documents">
    <div class="feed">
      ${art(6,'output','Output')}${art(7,'ledger','Ledger')}<h2>Current evidence pair</h2>
    </div>
    ${line(path('M180 0V9Q180 17 169 17H30Q14 17 14 28V39M6 31 14 39 22 31M180 0V9Q180 17 191 17H330Q346 17 346 28V39M338 31 346 39 354 31'),'0 0 360 44','fork')}
    <div class="twins">
      ${station(art(8,'brief','Decision brief'),'Decision brief',briefName.replaceAll('_','_<wbr>'))}
      ${station(art(9,'plan','Plan'),'Implementation plan',planName.replaceAll('_','_<wbr>'))}
    </div>
    ${tag('Review owner needed')}
  </div>`;
}
function briefPage() {
  return `<div class="split brief">
    <div class="sheet-art">${art(8,'brief','Decision brief')}${tag('Review owner needed')}</div>
    <div class="copy"><h2>${briefName}</h2>${ordered(brief,3)}</div>
  </div>`;
}
const questions = [
  'Which support problem are we solving?',
  'Which tools fit this workflow?',
  'What will setup and daily use cost?',
  'Who can access the data?',
  'How will the team learn the new process?',
  'Which conditions would justify wider use?',
  'Who is responsible for review?',
  'Which outcomes and risks should we track?'
];
function planPage(start) {
  const tabs = plan.map((_,i)=>`<span class="${i<start?'seen':i<start+2?'active':''}">${i+1}</span>`).join('');
  return `<div class="split plan">
    <div class="sheet-art">
      <div class="blueprint">
        ${art(9,'plan','Plan')}
        <div class="tabs" aria-hidden="true">${tabs}</div>
        <div class="page-label">Implementation<br>plan</div>
      </div>
      ${tag('Review owner needed')}
    </div>
    <div class="copy">
      <p class="filename">${planName}</p>
      ${[start,start+1].map(i=>`<section><div class="number">${pad(i+1)}</div>
      <div><h2>${plan[i]}</h2><p>${questions[i]}</p></div></section>`).join('')}
    </div>
  </div>`;
}
function overview() {
  return `<div class="overview">
    <div class="blockers">
      <div class="doc-title">${art(8,'brief','Brief')}<h2>Decision brief</h2></div>
      <strong>Controls and blockers</strong>
      ${tag('Review owner needed')}
    </div>
    ${arrow('Still open')}
    <div class="outline">
      <div class="doc-title">${art(9,'plan','Plan')}<h2>Implementation plan</h2></div>
      ${ordered(plan,6)}
    </div>
  </div>`;
}
function human() {
  return `<div class="human">
    <div class="sequence decision">
      <div class="packet">
        <div>${art(8,'brief','Decision brief')}${art(9,'plan','Plan')}</div>
        <h2>Brief and plan</h2>${tag('Review owner needed')}
      </div>
      ${arrow('Inform')}
      ${station(art(5,'review','Decision desk'),'Support Operations lead')}
    </div>
    <ul class="choices">${choices.map(choice=>`<li>${choice}</li>`).join('')}</ul>
  </div>`;
}
function stages() {
  const symbol = (level)=>line([0,1,2].map(n=>`<rect x="${7+n*31}" y="${72-26*n}" width="23" height="${18+26*n}" rx="3" class="${n<=level?'built':''}"/>`).join(''));
  return `<div class="sequence stages">
    ${station(symbol(0),'Crawl','Shadow mode')}
    ${arrow('Approval')}
    ${station(symbol(1),'Walk','Human-led use')}
    ${arrow('Approval')}
    ${station(symbol(2),'Run','Only after approved gates')}
  </div>`;
}
function intake() {
  return `<div class="split intake">
    <div class="sheet-art">${mailStack()}<h2>Six source files</h2></div>
    <div class="copy">
      <h2>Start a new ChatGPT conversation</h2>
      <ul>${sources.map(name=>`<li>${name}</li>`).join('')}</ul>
      <p>Upload all six files and run the full <strong>“Open the case”</strong> prompt. Check for source gaps before triage.</p>
    </div>
  </div>`;
}


// A slide is the only position in the talk. Motion never owns navigation or information.
const preference = matchMedia('(prefers-reduced-motion: reduce)');
let reduced = preference.matches;
let index = 0;
let panel = '';
const scene = $('scene');
const segments = chapters.map((_,i)=>{
  const bar = document.createElement('span');
  bar.style.flex = slides.filter(slide=>slide.chapter===i+1).length;
  $('segments').append(bar);
  return bar;
});
function stopMotion() {
  for(const animation of scene.getAnimations({subtree:true})) animation.cancel();
}
function bounds() {
  return new Map([...scene.querySelectorAll('[data-key]')].map(node =>
    [node.dataset.key, node.getBoundingClientRect()]));
}
function animate(old, first) {
  if(reduced || !scene.animate) return;
  const easing = 'cubic-bezier(.22,.68,.24,1)';
  function move(node, from, to, duration, delay=0) {
    node?.animate([from,to],{duration,delay,easing,fill:'backwards'});
  }
  const find = selector=>scene.querySelector(selector);
  const each = (selector,fn)=>scene.querySelectorAll(selector).forEach(fn);
  // Translate common objects from their previous resting positions. Use local
  // entrances on stacked screens, where travel would cross the reading order.
  if(scene.clientWidth>780) {
    const next = bounds();
    each('[data-key]',node=>{
      const key = node.dataset.key, a=old.get(key), b=next.get(key);
      if (!a || !a.width || !b.width) return;
      const x=a.x+a.width/2-b.x-b.width/2, y=a.y+a.height/2-b.y-b.height/2;
      if(Math.abs(x)+Math.abs(y)<2 && Math.abs(a.width-b.width)<2) return;
      const scale = Math.max(.44,Math.min(2,a.width/b.width));
      move(node,{translate:`${x}px ${y}px`,scale,opacity:.6},
        {translate:'0px 0px',scale:1,opacity:1},key==='hold'?680:550);
    });
  }
  const enter = (node,delay=0)=>move(node,{opacity:0,translate:'0px 10px'},{opacity:1,translate:'0px 0px'},420,delay);
  each('.steps li,.plan section,.statuses .station,.stages .station,.choices li,.record dl > div',
    (node,i)=>enter(node,70+i*70));
  each('.trace path,.wires path,.fork path,.trail path,.sparks path',p=>{
    move(p,{strokeDasharray:'1',strokeDashoffset:'1'},{strokeDasharray:'1',strokeDashoffset:'0'},460,
      p.closest('.wires')?550:180);
  });
  if(first || find('.intake')) {
    each('.mail-stack .envelope',(node,i)=>move(node,
      {translate:'0 -55%',opacity:0},{translate:'0 0',opacity:1},500,i*75));
    return;
  }
  each('.art[data-key]',node=>{
    if(!old.has(node.dataset.key) && !node.closest('.mechanism, .receipt, .mail-stack')) enter(node,140);
  });
  if(!old.has('hold')) enter(find('.tag'),280);
  move(find('.receipt .a12'),{clipPath:'inset(0 0 97% 0)'},{clipPath:'inset(0)'},640);
  move(find('.front'),{opacity:1},{opacity:0},480,310);
  move(find('.front .a10'),{translate:'0 0'},{translate:'0 -60%'},490,240);
  enter(find('.outputs'),760);
  enter(find('.pair > h2'),280);
  const trail=find('.overview .arrow');
  if(trail) enter(trail,430);
  each('.tabs .active',(node,i)=>move(node,{translate:'0 35%',opacity:0},{translate:'0 0',opacity:1},350,120*i));
  each('.duo section',(node,i)=>enter(node,170*i));
}
function show(to, initial=false) {
  if(to<0 || to>=slides.length || (!initial && to===index)) return;
  stopMotion();
  const forward = to>index;
  const old = forward && !reduced ? bounds() : new Map();
  index=to;
  const slide=slides[index],chapter=chapters[slide.chapter-1];
  const position=`Slide ${index+1} of ${slides.length}`;
  $('position').innerHTML=`<b>${pad(index+1)}</b><span> / </span>${slides.length}`;
  $('position').setAttribute('aria-label',position);
  let played=index+1;
  segments.forEach(bar=>{
    const count=Number(bar.style.flexGrow);
    bar.style.setProperty('--played',Math.min(1,Math.max(0,played/count))*100+'%');
    played-=count;
  });
  $('stage').dataset.chapter=slide.chapter;
  $('chapter').textContent=pad(slide.chapter)+'  /  '+chapter.name;
  $('headline').innerHTML=slide.title.replace(/\[(.+?)\]/,'<mark>$1</mark>');
  scene.innerHTML=slide.view();
  $('lesson').innerHTML=`<p>${slide.point}</p>${slide.detail?`<p>${slide.detail}</p>`:''}`;
  $('pending').hidden=index<3 || index===slides.length-1;
  const focus=document.activeElement;
  $('previous').disabled=index===0;
  $('next').disabled=index===slides.length-1;
  if(focus=== $('previous') && index===0) $('next').focus({preventScroll:true});
  if(focus=== $('next') && index===slides.length-1) $('previous').focus({preventScroll:true});
  if(panel) fillPanel();
  window.scrollTo(0,0);
  if(forward || initial) animate(old,index===0);
  $('announcement').textContent=`${position}. ${chapter.name}. ${$('headline').textContent} ${slide.point}`;
}
function fillPanel() {
  const slide=slides[index],chapter=chapters[slide.chapter-1];
  const item=(heading,value)=>value?`<section><h3>${heading}</h3><p>${value}</p></section>`:'';
  $('panel-title').textContent=panel==='notes'?'Presenter notes':'Terms';
  $('panel-body').innerHTML=`<p class="keys">N · Notes &nbsp; G · Terms &nbsp; M · Motion &nbsp; Esc · Close</p>`+
    (panel==='notes' ?
      item(`${pad(index+1)} / ${slides.length} · ${$('headline').textContent}`,slide.cue)+
      item('Chapter script',chapter.script)+item('Takeaway',chapter.takeaway)+
      item(chapter.question,chapter.answer)+item('Watch for',chapter.recognition)+
      item('Scope',chapter.scope)+item('Authority',chapter.extraNote)+
      item('Live demo handoff',chapter.handoff)+
      (chapter.intake??[]).map((value,i)=>item(['Opening surface','First action','Intake','Fallback'][i],value)).join('') :
      glossary.map(([term,meaning,cue,limit])=>item(term,`${meaning}<br><em>${cue}</em><br>${limit}`)).join(''));
  $('panel-body').scrollTop=0;
}
function togglePanel(kind) {
  stopMotion();
  panel=panel===kind?'':kind;
  $('panel').hidden=!panel;
  if(panel) {
    fillPanel();
    $('close').focus({preventScroll:true});
  } else {
    ($('next').disabled?$('previous'):$('next')).focus({preventScroll:true});
  }
}
function setReduced(value) {
  stopMotion();
  reduced=value;
  $('announcement').textContent=reduced?'Reduced motion on':'Motion on';
}
scene.addEventListener('error',event=>{
  const parent=event.target.closest('.art');
  if(!parent) return;
  parent.classList.add('missing');
  parent.textContent=parent.dataset.fallback;
},true);
$('previous').onclick=()=>show(index-1);
$('next').onclick=()=>show(index+1);
$('close').onclick=()=>togglePanel('');
document.addEventListener('keydown',event=>{
  if(event.defaultPrevented || event.altKey || event.metaKey || event.ctrlKey || event.shiftKey ||
    event.target.closest?.('input,textarea,select,[contenteditable]') || !window.getSelection().isCollapsed) return;
  const key=event.key.toLowerCase();
  const actions={
    arrowleft:()=>show(index-1), arrowright:()=>show(index+1),
    home:()=>show(0), end:()=>show(slides.length-1),
    n:()=>togglePanel('notes'),g:()=>togglePanel('terms'),
    m:()=>setReduced(!reduced),escape:()=>{if(panel)togglePanel('');}
  };
  if(!Object.hasOwn(actions,key)) return;
  event.preventDefault();
  if(!event.repeat) actions[key]();
});
preference.addEventListener('change',e=>setReduced(e.matches));
show(0,true);

