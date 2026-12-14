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
    chapter: 1, title: 'What would justify [testing this further?]', motion: arrival, view: () => opening(false),
    point: 'Six synthetic requests. One human decision.',
    cue: 'Let everyone count the envelopes. Ask what evidence would justify testing the workflow further.'
  },
  {
    chapter: 1, title: 'Let’s follow [one request.]', motion: extract, view: () => opening(true),
    point: 'What can AI prepare, and what must a person decide?',
    cue: 'Keep the five other envelopes in view. The featured request is anonymous and has no preloaded answer.'
  },
  {
    chapter: 2, title: 'What guides [the draft?]', motion: converge, view: guidance,
    point: 'Triage means deciding how to handle a request.',
    detail: 'A queue is a team inbox. Suggesting a queue does not move the request.',
    cue: 'The request supplies facts. Source references constrain what the draft can propose.'
  },
  {
    chapter: 2, title: 'What still needs [a person?]', motion: attach, view: draftDesk,
    point: 'A hold marks an action that still needs attention.',
    detail: 'A schema defines the required fields and allowed values. Even a well-formed draft needs review.',
    cue: 'Point to the yellow tag. Every draft requires human review, even when its structure is correct.'
  },
  {
    chapter: 2, title: 'What [supports the proposal?]', motion: printReceipt, view: receipt,
    point: 'The last line keeps the human check visible.',
    detail: 'Use human_review_notes and the handoff’s decision basis. The receipt adds no extra field or file.',
    cue: 'Read the four lines in order. Pause on the remaining human check.'
  },
  {
    chapter: 3, title: 'Did the check [actually run?]', motion: checkResults, view: statuses,
    point: 'If formal validation is unavailable, record “Not checked.”',
    detail: 'Opening a file and validating its fields and values are separate checks.',
    cue: 'Ask what a missing check result means. These are definitions, not results for the current batch.'
  },
  {
    chapter: 3, title: 'What if an output check [fails?]', motion: blockHandoff, view: () => condition(false),
    point: 'Keep the candidate. Withhold the final handoff.',
    detail: 'Record the repair explicitly, then run the check again.',
    cue: 'A check ran and found a violation. Keep the evidence of the problem and the correction.'
  },
  {
    chapter: 3, title: 'What if a [business question] is open?', motion: carryHold, view: () => condition(true),
    point: 'Usable evidence can go to review with the hold attached.',
    detail: 'Record the gap and the action a person still needs to take.',
    cue: 'Follow the tag. A business gap can stay visible in a usable packet without authorizing the held action.'
  },
  {
    chapter: 3, title: 'Two pauses. [Two next steps.]', motion: compareRoutes, view: comparison,
    point: 'Every draft requires human review.',
    detail: 'safe_to_send is advisory. Even a true value gives no permission to send.',
    cue: 'Compare these illustrative conditions side by side. Neither route clears the hold automatically.'
  },
  {
    chapter: 4, title: 'What’s [inside the mailroom?]', motion: liftDesk, view: openDesk,
    point: 'Part 1 records both the proposed work and the evidence behind it.',
    cue: 'Let the front of the preparation desk lift. Trace the draft and its receipt to their two different records.'
  },
  {
    chapter: 4, title: 'Where does [the draft] live?', motion: draftToRecord, view: record,
    point: 'JSON stores named fields and values as structured text.',
    detail: 'These seven selected fields illustrate the existing schema. Validation needs a recorded check.',
    cue: 'The draft label becomes the structured triage record. Walk through the three groups of fields.'
  },
  {
    chapter: 4, title: 'Where does [the evidence] live?', motion: gatherReceipts, view: evidenceLedger,
    point: 'The handoff explains the batch and records the checks.',
    detail: 'It keeps the source basis, exceptions and any explicit repairs together.',
    cue: 'Follow the individual receipts into the batch ledger. A planned check is different from a recorded result.'
  },
  {
    chapter: 4, title: 'Why do the files [travel together?]', motion: alignPair, view: matchedPair,
    point: 'Use the checked output and matching handoff from one run and version.',
    detail: 'Matching filenames alone cannot establish that the evidence belongs together.',
    cue: 'Watch these two files in the live demo. The checked output and its matching handoff must arrive together.'
  },
  {
    chapter: 4, title: 'Who [checks the pair] next?', motion: deliverPair, view: receiving,
    point: 'The receiving review checks identity, coverage, source basis and limitations.',
    detail: 'The live run must establish whether the files match and which checks passed.',
    cue: 'Pause here for about eight seconds. Show the separate review desk. The animation makes no claim of acceptance.'
  },
  {
    chapter: 5, title: 'One request. [Two documents.]', motion: splitDocuments, view: documents,
    point: '“Review this support batch.”',
    detail: 'Once the pair is usable, the same evidence supports both documents.',
    cue: 'Show both filenames. One natural request prepares both documents. These are previews of their structure.'
  },
  {
    chapter: 5, title: 'What’s in the [decision brief?]', motion: openFolio, view: briefPage,
    point: 'The brief connects a decision to its evidence and blockers.',
    cue: 'Find Controls and blockers. The unresolved review responsibility belongs here and will also appear in the plan.'
  },
  {
    chapter: 5, title: 'What are we [building?]', motion: unfoldPlan, view: () => planPage(0),
    point: 'Start with the business need and the technology that could meet it.',
    cue: 'Introduce the eight-section implementation plan as a proposal. Begin with context and technology choice.'
  },
  {
    chapter: 5, title: 'What are the [costs and safeguards?]', motion: frameSafeguards, view: () => planPage(2),
    point: 'Account for operating costs and the controls needed to protect the work.',
    cue: 'Separate costs from security requirements. Cost assumptions still need supporting evidence.'
  },
  {
    chapter: 5, title: 'How will [people adopt it?]', motion: fanTabs, view: () => planPage(4),
    point: 'Plan how people will learn the workflow and how its use could grow.',
    cue: 'Connect training to the staff doing the work. Expansion still requires evidence and approval.'
  },
  {
    chapter: 5, title: 'Who owns it? [What do we measure?]', motion: showOwnership, view: () => planPage(6),
    point: 'A KPI is a key performance indicator. It measures an outcome or risk.',
    detail: 'Targets are planning assumptions until outcomes are measured.',
    cue: 'Trace the unresolved review responsibility to Governance & compliance. Ask how the owner would measure outcomes.'
  },
  {
    chapter: 5, title: 'What [remains unresolved?]', motion: traceOwner, view: overview,
    point: 'Fair outcomes, staff impact and benefits still need evidence.',
    detail: 'Both documents are proposals. Expansion still requires approval.',
    cue: 'Find the same hold in both documents. The plan is a proposal, not a deployment, graded submission or page-count claim.'
  },
  {
    chapter: 6, title: 'Who [decides what’s next?]', motion: returnToLead, view: human,
    point: 'Record the activity, evidence, owner and scope of the decision.',
    detail: 'Manual handling remains available. No decision is recorded here.',
    cue: 'The lead coordinates the decision. A named evaluation covers only that activity.'
  },
  {
    chapter: 6, title: 'How could this [scale responsibly?]', motion: buildStages, view: stages,
    point: 'Each future stage needs evidence and separate approval.',
    detail: 'Confirm the authorized approver and scope before any expansion.',
    cue: 'Name the boundaries between shadow mode, human-led use and expansion. Manual handling stays available.'
  },
  {
    chapter: 6, title: 'Let’s [open the case.]', motion: returnToTray, view: intake,
    point: 'AI can prepare the work. Evidence makes it reviewable. <span class="closing-mark">People decide</span> what happens next.',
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
  9: '<path class="fine" d="M9 38H90M9 61H90M33 29V80M64 29V80"/><path d="M12 47H24M43 70H54M70 47H83"/>',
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
  return `<div class="mail-stack" data-key="stack">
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
    ${station(`<div class="spot"><i class="aura" aria-hidden="true"></i>${art(2,'mail5','Featured request')}${sparks}</div>`,'One request to follow')}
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
  return `<div class="draft" data-key="draft">${art(11,'','Draft label')}<span>Draft</span></div>`;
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
    <div class="sequence condition ${held?'held':'blocked'}">
      ${station(art(6,'output','Candidate record'),'Current candidate')}
      ${arrow('Check')}
      ${station(art(7,'ledger','Recorded check'),held?'Recorded business gap':'Failed output check')}
      ${arrow(held?'Retain hold':'Stop',!held)}
      ${held?station(art(8,'packet','Review packet')+art(13,'','Hold','attached'),'Review packet'):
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
    <div class="mechanism"><i class="underlay" aria-hidden="true"></i>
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
  return `<div class="pair" data-key="pair">
    <h2>Part 1 · Same-run pair</h2>
    <div class="twins"><i class="brace" aria-hidden="true"></i>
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
    ${line(path('M180 0V9Q180 17 169 17H30Q14 17 14 28V39M6 31 14 39 22 31')+
      path('M180 0V9Q180 17 191 17H330Q346 17 346 28V39M338 31 346 39 354 31'),'0 0 360 44','fork')}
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
      <div class="blueprint" data-key="blueprint">
        ${art(9,'plan','Plan')}
        <div class="tabs" aria-hidden="true">${tabs}</div>
        <div class="page-label">Implementation<br>plan</div><i class="crease" aria-hidden="true"></i>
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
    <div class="arrow"><span>Still open</span></div>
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

// The DOM is always the finished slide. A forward step plays one short sequence
// over it. Removing the animations immediately restores that same still.
const find = selector => scene.querySelector(selector);
const all = selector => [...scene.querySelectorAll(selector)];
const compact = () => matchMedia('(max-width:760px)').matches;
const ease = 'cubic-bezier(.22,.68,.24,1)';
const glide = 'cubic-bezier(.45,0,.2,1)';
function stopMotion() {
  for(const animation of $('stage').getAnimations({subtree:true})) animation.cancel();
  all('.transient').forEach(el=>el.remove());
}
function bounds() {
  return new Map(all('[data-key]').map(node=>[node.dataset.key,node.getBoundingClientRect()]));
}
function play(node,frames,duration,delay=0,easing=ease) {
  node?.animate(frames,{duration,delay,easing,fill:'backwards'});
}
function appear(node,duration,delay=0) {
  play(node,[{opacity:0},{opacity:1}],duration,delay);
}
function wipe(node,duration,delay=0,from='right') {
  const edge = {right:'0 100% 0 0',bottom:'0 0 100% 0',left:'0 0 0 100%',top:'100% 0 0 0'};
  play(node,[{clipPath:`inset(${edge[from]})`,opacity:.12},{clipPath:'inset(0)',opacity:1}],duration,delay,glide);
}
function highlight(node,delay,duration=330) {
  const height=getComputedStyle(node).backgroundSize.split(' ')[1] || '100%';
  play(node,[{backgroundSize:'0% '+height},{backgroundSize:'100% '+height}],duration,delay,glide);
}
function ink(selector,duration,delay=0) {
  for(const path of all(selector)) {
    drawStroke(path,duration,delay);
  }
}
function drawStroke(path,duration,delay) {
  play(path,[{strokeDasharray:'1 1',strokeDashoffset:1,opacity:0},
    {strokeDasharray:'1 1',strokeDashoffset:.97,opacity:1,offset:.035},
    {strokeDasharray:'1 1',strokeDashoffset:0,opacity:1}],duration,delay,glide);
}
function offset(a,b) {
  return [a.x+a.width/2-b.x-b.width/2,a.y+a.height/2-b.y-b.height/2];
}
function follow(node,previous,duration,resize=true) {
  if(!previous || compact()) return;
  const here=node.getBoundingClientRect();
  const [x,y]=offset(previous,here);
  const scale=resize?Math.max(.38,Math.min(2,previous.width/here.width)):1;
  play(node,[{translate:`${x}px ${y}px`,scale},{translate:'0px 0px',scale:1}],duration,0,glide);
}
// Local coordinates for paths between responsive anchors. No per-frame layout reads.
function anchor(selector,x=.5,y=.5) {
  const r=find(selector).getBoundingClientRect(), origin=scene.getBoundingClientRect();
  return {x:r.x+x*r.width-origin.x,y:r.y+y*r.height-origin.y};
}
function route(d,cls) {
  const svg=line(path(d),`0 0 ${scene.clientWidth} ${scene.clientHeight}`,`route ${cls}`);
  scene.insertAdjacentHTML('beforeend',svg);
  return scene.lastElementChild;
}
function drawBindings() {
  all('.binding').forEach(el=>el.remove());
  if(find('.desk-scene')) {
    const a=anchor('.draft',.88,.71),b=anchor('.a13',.64,.18);
    route(`M${a.x} ${a.y} Q${a.x+13} ${b.y-10} ${b.x} ${b.y}`,'binding twine');
  }
  if(find('.overview')) {
    const a=anchor('.blockers .tag',compact()?0:1,.5);
    const b=anchor('.outline .marked',0,.5);
    const edge=b.x-10;
    // Keep the link in the outer gutter when the two documents stack.
    const lineToRow=compact()
      ? `M${a.x} ${a.y} H${edge+10} q-10 0 -10 10 V${b.y-8} q0 8 8 8`
      : `M${a.x} ${a.y} Q${(a.x+b.x)/2} ${a.y-24} ${b.x-3} ${b.y}`;
    route(lineToRow,'binding governance-line');
  }
  if(find('.plan .tabs .active:last-child')) {
    const a=anchor('.tag',compact() ? .5:1,compact()?1:.5),b=anchor('.plan .number',0,.5);
    if(compact()) {
      // The hold sits beside the plan on short phones. Clear both before turning.
      const y=Math.max(a.y,anchor('.blueprint',.5,.91).y)+7;
      route(`M${a.x} ${a.y} V${y-7} q0 7 -7 7 H${b.x} q-7 0 -7 7 V${b.y-7} q0 7 7 7`,'binding ownership-line');
    } else {
      const corner=(a.x+b.x)/2;
      route(`M${a.x} ${a.y} C${corner+25} ${a.y} ${corner-25} ${b.y} ${b.x} ${b.y}`,'binding ownership-line');
    }
  }
}

// 01–05 · One of six requests turns into a proposal with a visible hold.
function arrival() {
  wipe(find('.trail'),410);
  all('.envelope').forEach((node,i)=>{
    const side=i%2?1:-1;
    play(node,[
      {translate:`${-side*16}% -45%`,rotate:`${-side*14}deg`,opacity:0},
      {translate:`${-side*5}% -28%`,rotate:`${side*5}deg`,opacity:1,offset:.35,easing:'ease-out'},
      {translate:'0 2%',rotate:`${side}deg`,opacity:1,offset:.76,easing:'ease-in-out'},
      {translate:'0 0',rotate:'0deg',opacity:1}
    ],400,i*102,'linear');
  });
  ink('.sparks path',230,720);
}
function extract(old) {
  const letter=find('.spot .a2'),start=old.get('mail5'),end=letter.getBoundingClientRect();
  const [dx,dy]=start?offset(start,end):[-end.width,0];
  const lift=Math.min(scene.clientHeight*.23,end.width*.5);
  // The tray front, back and remaining mail share one transform.
  follow(find('.mail-stack'),old.get('stack'),610);
  play(letter,[
    {translate:`${dx}px ${dy}px`,scale:compact() ? .6:.78,rotate:'6deg'},
    {translate:`${dx*.86}px ${dy*.45-lift}px`,scale:.86,rotate:'-5deg',offset:.33},
    {translate:`${dx*.25}px ${-lift*.73}px`,scale:.98,rotate:'4deg',offset:.69},
    {translate:'0 0',scale:1,rotate:'0deg'}
  ],805,0,'cubic-bezier(.26,.04,.23,1)');
  play(find('.aura'),[{opacity:0,scale:.54},{opacity:1,scale:1}],400,330);
  appear(find('.arrow span'),210,410);
  wipe(find('.trace'),315,355);
  all('.follow h2').forEach(label=>appear(label,205,300));
  ink('.sparks path',220,620);
}
function converge() {
  const a=anchor('.a2',compact() ? .26:.65,compact() ? .75:.18);
  const b=anchor('.a3',.77,compact() ? .73:.22), c=anchor('.draft',compact() ? .5:.04,compact() ? .26:.48);
  const y=Math.max(2,Math.min(a.y,b.y)-scene.clientHeight*.33);
  const fork=compact()?`M${a.x} ${a.y} C4 ${a.y+40} 3 ${c.y-24} ${c.x} ${c.y} M${b.x} ${b.y} Q${b.x+20} ${c.y-30} ${c.x} ${c.y}`:
    `M${a.x} ${a.y} C${a.x+22} ${y} ${b.x} ${y} ${c.x} ${c.y} M${b.x} ${b.y} Q${b.x+20} ${y} ${c.x} ${c.y}`;
  const trails=route(fork,'transient streams');
  play(trails,[{opacity:0},{opacity:1,offset:.22},{opacity:1,offset:.78},{opacity:0}],690,0,'linear');
  ink('.streams path',510);
  appear(find('.arrow span'),185,565);
  wipe(find('.trace'),270,415);
  wipe(find('.draft'),360,415);
}
function attach(old) {
  follow(find('.draft'),old.get('draft'),360);
  appear(find('.workbench .a12'),205,245);
  ink('.twine path',335,215);
  play(find('.tag'),[{opacity:0,translate:'0 -20px'},{opacity:1,translate:'0 0'}],240,320);
  play(find('.a13'),[{rotate:'-50deg'},{rotate:'16deg'},{rotate:'-7deg'},{rotate:'3deg'},{rotate:'0deg'}],540,340);
}
function printReceipt() {
  // A single printer feed, synchronized with the four rows and last-line highlight.
  const strip=find('.receipt .a12');
  play(strip,[
    {clipPath:'inset(0 0 88% 0)',rotate:'7deg'},
    {clipPath:'inset(0)',rotate:'7deg',offset:.82},
    {clipPath:'inset(0)',rotate:'0deg'}
  ],930,0,'linear');
  all('.steps li').forEach((row,i)=>wipe(row,180,145+i*157,'bottom'));
  highlight(find('.marked'),805,370);
}

// 06–09 · Different recorded conditions have different consequences.
function checkResults() {
  all('.statuses path').forEach((mark,i)=>{
    drawStroke(mark,290,i*205);
  });
  const ring=find('.statuses .station:last-child circle');
  // Reveal each part of the open ring while retaining its dashed final outline.
  const frames=Array.from({length:16},(_,n)=>({
    strokeDasharray:'11 9 '.repeat(n)+'0 280'
  }));
  play(ring,frames,400,410,'steps(15,end)');
}
function blockHandoff() {
  const gate='.condition .arrow:nth-child(4)';
  const bar=anchor(gate+' svg',compact() ? .5:.92,compact() ? .92:.5);
  const size=compact()?22:Math.min(64,find('.a6').clientWidth*.52);
  const copy=find('.a6').cloneNode(true);
  copy.removeAttribute('data-key');
  copy.classList.add('transient','stopped');
  copy.setAttribute('aria-hidden','true');
  copy.style.cssText=`width:${size}px;left:${bar.x-size*(compact() ? .5:.86)}px;top:${bar.y-size*(compact()?1:.5)}px`;
  scene.append(copy);
  play(copy,[{opacity:0,translate:compact()?'0 -88%':'-131% 0'},
    {opacity:1,translate:compact()?'0 -70%':'-100% 0',offset:.25},
    {opacity:1,translate:'0 0',offset:.61},
    {opacity:1,translate:compact()?'0 -8%':'-12% 0',offset:.72},
    {opacity:0,translate:compact()?'0 -13%':'-18% 0'}],585,0,'linear');
  wipe(find('.condition .trace'),275);
  appear(find(gate+' span'),180,485);
  play(find('.condition .arrow:nth-child(4) svg'),[
    {translate:'0 0'},{translate:compact()?'0 5px':'6px 0'},{translate:'0 0'}
  ],180,356);
  play(find('.stop'),[{scale:.8,opacity:.12},{scale:1.06,opacity:1,offset:.67},{scale:1,opacity:1}],310,345);
}
function carryHold() {
  const packet=find('.a8').parentElement,start=find('.a7').getBoundingClientRect();
  play(find('.attached'),[{rotate:'-20deg'},{rotate:'7deg',offset:.76},{rotate:'0deg'}],850);
  appear(find('.condition .arrow:nth-child(4)'),215,450);
  const end=packet.getBoundingClientRect();
  const [x,y]=offset(start,end);
  play(packet,[
    {translate:`${x*.68}px ${y*.65}px`,scale:.66,rotate:'-9deg',opacity:0},
    {translate:`${x*.25}px ${y*.3-18}px`,scale:.91,rotate:'-4deg',opacity:1,offset:.55},
    {translate:'0 0',scale:1,rotate:'0deg',opacity:1}
  ],655,0,glide);
  appear(find('.tag'),250,535);
}
function compareRoutes() {
  all('.duo section').forEach((side,i)=>{
    const direction=i?1:-1;
    play(side,[{opacity:0,translate:compact()?`0 ${direction*12}%`:`${direction*11}% 0`},
      {opacity:1,translate:'0 0'}],510,0,glide);
  });
  ink('.duo path',300,310);
}


// 10–14 · Open the desk, expose both records, then move them as one packet.
function liftDesk() {
  const desk=find('.front .a4'),rail=find('.front .a10');
  // The records emerge while the solid desk is still present, so there is
  // always something underneath the lifting front.
  play(desk,[{opacity:1},{opacity:.93,offset:.28},{opacity:0}],610,190,glide);
  play(rail,[{opacity:1,translate:'0 0'},{opacity:1,translate:'0 -31%',offset:.58},
    {opacity:0,translate:'0 -63%'}],625,120,glide);
  wipe(find('.underlay'),640,160,'top');
  wipe(find('.wires'),465,255,'bottom');
  play(find('.outputs'),[
    {opacity:0,translate:'0 -10%',scale:.89},
    {opacity:.95,translate:'0 0',scale:.98,offset:.58},
    {opacity:1,translate:'0 0',scale:1}
  ],630,270,'linear');
  all('.outputs .print').forEach(sheet=>wipe(sheet,310,880,'bottom'));
}
function draftToRecord(old) {
  const record=find('.a6');
  const label=document.createElement('span');
  label.className='transient label-to-field';
  label.setAttribute('aria-hidden','true');
  label.innerHTML=art(11,'','');
  record.append(label);
  // The previous draft label closes into the blue band on the structured record.
  const before=old.get('draft'),after=label.getBoundingClientRect();
  const [x,y]=before && !compact()?offset(before,after):[0,-10];
  play(label,[{opacity:1,translate:`${x}px ${y}px`,rotate:'-5deg'},
    {opacity:1,translate:'0 0',rotate:'0deg',offset:.65},
    {opacity:0,translate:'0 0',scale:.92}],465,0,glide);
  for(const layer of record.querySelectorAll(':scope > img,:scope > .print')) {
    play(layer,[{clipPath:'inset(25% 15% 64%)',opacity:0},{clipPath:'inset(0)',opacity:1}],480,195,glide);
  }
  all('dl > div').forEach((row,i)=>wipe(row,260,260+i*180));
}
function gatherReceipts() {
  const slip=find('.slip');
  // Extra silhouettes represent a stack, with no extra labels or evidence rows.
  for(const side of [-1,1]) {
    const leaf=slip.cloneNode(true);
    leaf.classList.add('transient');
    leaf.removeAttribute('data-key');
    slip.before(leaf);
    play(leaf,[{opacity:0,translate:`${side*35}% -40%`,rotate:`${side*26}deg`},
      {opacity:1,translate:`${side*20}% -20%`,rotate:`${side*14}deg`,offset:.3},
      {opacity:1,translate:'35% 0',rotate:'17deg',offset:.8},
      {opacity:0,translate:'56% 0',rotate:'17deg'}],580,0,glide);
  }
  play(find('.a7'),[{opacity:0,translate:'15% 0',rotate:'9deg'},{opacity:1,translate:'0 0',rotate:'0deg'}],410,225);
  wipe(find('.a7 .print'),320,470,'bottom');
  appear(find('.steps'),300,415);
}
function alignPair() {
  all('.twins .visual').forEach((file,i)=>{
    const side=i?1:-1;
    play(file,[
      {translate:`${side*38}% 0`,rotate:`${side*9}deg`,opacity:.36},
      {translate:`${-side*2}% 0`,rotate:'0deg',opacity:1,offset:.76},
      {translate:'0 0',rotate:'0deg',opacity:1}
    ],535,0,glide);
  });
  play(find('.brace'),[{clipPath:'inset(0 50%)'},{clipPath:'inset(0)'}],350,380,glide);
  appear(find('.pair > h2'),245,550);
}
// A small traveling copy leaves both endpoint labels readable. It contains
// only the original artwork, and disappears as it reaches the desk.
function packetToDesk(source,items) {
  const desk=find('.a5');
  const from=anchor(source,.5,.5),to=anchor('.a5',.5,.16);
  const size=Math.min(desk.clientWidth*(compact() ? .27:.45),scene.clientHeight*.37);
  const packet=document.createElement('div');
  packet.className='transient delivery';
  packet.setAttribute('aria-hidden','true');
  packet.style.width=`${size}px`;
  packet.style.left=`${to.x-size/2}px`;
  packet.style.top=`${to.y-size*.54}px`;
  packet.innerHTML=items.map(id=>art(id,'','')).join('')+art(13,'','');
  scene.append(packet);
  const dx=compact()?-size*.88:from.x-to.x, dy=compact()?0:from.y-to.y;
  const lift=compact()?0:Math.min(size*.55,scene.clientHeight*.17);
  play(packet,[
    {opacity:0,translate:`${dx}px ${dy}px`,scale:.8},
    {opacity:1,translate:`${dx*.82}px ${dy*.81-lift*.76}px`,scale:1,offset:.21},
    {opacity:1,translate:`${dx*.34}px ${dy*.34-lift}px`,scale:1,offset:.53},
    {opacity:1,translate:'0 0',scale:1,offset:.78},
    {opacity:1,translate:'0 0',scale:1,offset:.9},
    {opacity:0,translate:'0 3px',scale:.96}
  ],860,180,glide);
  appear(find('.arrow'),240,compact()?820:395);
  play(desk,[{translate:'0 0'},{translate:'0 3px'},{translate:'0 0'}],220,760);
}
function deliverPair(old) {
  follow(find('.pair'),old.get('pair'),350,false);
  appear(find('.receiving > .station'),275,240);
  packetToDesk('.twins',[6,7]);
}

// 15–21 · One source branches into a brief and an eight-section plan.
function splitDocuments() {
  play(find('.fork'),[{clipPath:'inset(0 50% 96%)'},
    {clipPath:'inset(0 45% 60%)',offset:.21},
    {clipPath:'inset(0 0 58%)',offset:.73},
    {clipPath:'inset(0)'}],485,30,'linear');
  all('.twins .art').forEach((doc,i)=>{
    const sign=i?1:-1;
    doc.style.transformOrigin=i?'left center':'right center';
    play(doc,[
      {transform:`perspective(520px) rotateY(${-sign*81}deg)`,translate:`${-sign*30}% -24%`,opacity:0},
      {transform:`perspective(520px) rotateY(${sign*5}deg)`,translate:'0 0',opacity:1,offset:.8},
      {transform:'perspective(520px) rotateY(0deg)',translate:'0 0',opacity:1}
    ],590,390,glide);
  });
  all('.twins .station').forEach(station=>appear(station,300,315));
  appear(find('.tag'),285,785);
}
function openFolio() {
  const paper=find('.brief .a8');
  const cover=document.createElement('i');
  cover.className='transient cover';
  cover.setAttribute('aria-hidden','true');
  paper.append(cover);
  play(cover,[
    {opacity:1,transform:'perspective(650px) rotateY(0)'},
    {opacity:1,transform:'perspective(650px) rotateY(-99deg)',offset:.64},
    {opacity:0,transform:'perspective(650px) rotateY(-135deg)'}
  ],680,0,glide);
  wipe(find('.steps'),480,190,'bottom');
  highlight(find('.marked'),635);
}
function liftTabs(fan=false) {
  all('.active').forEach((tab,i)=>{
    const side=i?1:-1;
    play(tab,[
      {translate:fan?`${-side*36}% 10%`:'0 9%',rotate:'0deg',backgroundColor:'#d4f3e5',color:'#20242b'},
      {translate:fan?`${side*9}% -31%`:'0 -21%',rotate:`${fan?side*14:0}deg`,backgroundColor:'#20242b',color:'#fff',offset:.63},
      {translate:'0 -12%',rotate:'0deg',backgroundColor:'#20242b',color:'#fff'}
    ],fan?520:365,i*60,glide);
  });
}
function unfoldPlan() {
  play(find('.blueprint'),[
    {clipPath:'inset(0 46%)',transform:'perspective(800px) rotateX(14deg)'},
    {clipPath:'inset(0)',transform:'perspective(800px) rotateX(0deg)'}
  ],575,0,glide);
  play(find('.crease'),[{opacity:.75},{opacity:0}],730);
  appear(find('.page-label'),230,265);
  all('.active').forEach((tab,i)=>play(tab,[{translate:'0 8%'},{translate:'0 -12%'}],250,455+i*55));
  appear(find('.copy'),300,455);
}
function frameSafeguards() {
  liftTabs();
  const a=anchor('.copy section',0,0),b=anchor('.copy section:last-child',1,1);
  const x=a.x-7, y=a.y+2, w=b.x-a.x+14, h=b.y-a.y-4;
  const border=route(`M${x+9} ${y} h${w-18} q9 0 9 9 v${h-18} q0 9 -9 9 h${18-w} q-9 0 -9 -9 v${18-h} q0 -9 9 -9`,'transient perimeter');
  play(border,[{opacity:0},{opacity:1,offset:.12},{opacity:1,offset:.82},{opacity:0}],820,95,'linear');
  ink('.perimeter path',585,115);
}
function fanTabs() {
  liftTabs(true);
  all('.number').forEach((n,i)=>{
    play(n,[{translate:`0 ${i?-45:45}%`,opacity:.25},{translate:'0 0',opacity:1}],385,265,glide);
  });
}
function showOwnership() {
  liftTabs();
  ink('.ownership-line path',510,165);
  highlight(find('.copy section:last-child h2'),600,280);
}
function traceOwner() {
  // Keep all eight headings legible and move the eye along a single line.
  play(find('.outline'),[{scale:1.055,opacity:.55},{scale:1,opacity:1}],390);
  ink('.governance-line path',460,295);
  highlight(find('.marked'),710,380);
}

// 22–24 · Keep every choice neutral and every approval boundary explicit.
function returnToLead() {
  packetToDesk('.packet > div:first-child',[8,9]);
  appear(find('.choices'),290,725);
}
function buildStages() {
  all('.stages .station').forEach((station,i)=>{
    const step=station.querySelectorAll('.built')[i];
    play(step,[{scale:'1 0.04',opacity:.2},{scale:'1 1',opacity:1}],290,i*380,glide);
  });
  all('.stages .trace').forEach((arrow,i)=>wipe(arrow,210,240+i*380));
}
function returnToTray() {
  const stack=find('.intake .mail-stack');
  const a=anchor('.intake'), b=anchor('.mail-stack');
  play(stack,[
    {translate:compact()?'0 10px':`${a.x-b.x}px ${a.y-b.y}px`,scale:compact()?1.1:1.33},
    {translate:'0 0',scale:1}
  ],565,70,glide);
  appear(find('.intake .sheet-art h2'),250,425);
  wipe(find('.intake .copy'),465,395,'bottom');
  highlight($('lesson').querySelector('.closing-mark'),815,420);
}


function show(to, initial=false) {
  if(to<0 || to>=slides.length || (!initial && to===index)) return;
  stopMotion();
  const forward = to>index;
  const old = forward && to===index+1 && !reduced ? bounds() : new Map();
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
  $('stage').dataset.slide=index+1;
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
  drawBindings();
  if((forward || initial) && !reduced && scene.animate) slide.motion(old);
  $('announcement').textContent=`${position}. ${chapter.name}. ${$('headline').textContent} ${$('lesson').firstElementChild.textContent}`;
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
window.addEventListener('resize',()=>{
  stopMotion();
  drawBindings();
});
show(0,true);
// Warm the remaining original artwork after the opening tray has loaded.
window.addEventListener('load',()=>{
  for(const src of illustrations.slice(3)) {
    const image = new Image();
    image.fetchPriority='low';
    image.src=src;
  }
},{once:true});

