'use strict';

// Verbatim lesson copy and illustration metadata from the AAOT 8 handoff, revision 2.
// Keep the content local so the presentation also works directly from disk.
const scenes = [
  {
    "title": "Reconnect with the business question",
    "headline": "What would justify testing this further?",
    "line": "Six synthetic source records. A human decision ahead.",
    "labels": [
      "Source batch",
      "One request to follow",
      "Human decision"
    ],
    "verbs": [
      "follow its evidence",
      "informs"
    ],
    "definitions": [
      "A scoped next decision names the activity, evidence and responsible human."
    ],
    "scope": "Six source records are supplied. Handling shown here is illustrative.",
    "script": "We have the rules, owners, and rollout questions. Now let's follow the evidence from one request to the business decision. This case supplies six synthetic records. We will use one anonymous envelope to follow the explanation while the rest of the batch stays visible. The question is what work can be prepared, what evidence supports it, and what a person still needs to decide.",
    "cue": "the first envelope has moved forward and the other five remain countable.",
    "handoff": "preview D001 only; do not open or simulate the actual ChatGPT intake yet.",
    "takeaway": "Useful work still leads to a human decision about the next justified activity."
  },
  {
    "title": "Follow the basis of a draft",
    "headline": "What supports this proposal?",
    "line": "A source-based proposal keeps its remaining check visible.",
    "labels": [
      "Request",
      "Source references",
      "Draft proposal"
    ],
    "verbs": [
      "supplies relevant facts",
      "constrains the proposal",
      "requires a human check"
    ],
    "definitions": [
      "Triage = deciding how a request is handled.",
      "Queue = a team inbox.",
      "Schema = the required output structure."
    ],
    "scope": "Illustrative evidence pattern. No ticket answer is preloaded.",
    "button": "Open the receipt",
    "receipt": "Decision receipt",
    "rows": [
      "Source fact",
      "Applicable rule",
      "Proposed handling",
      "Remaining human check"
    ],
    "support": "In the real demo: human_review_notes + run_handoff.md decision basis.",
    "hold": "HOLD: human check remains",
    "script": "Triage means deciding how a request should be handled. A queue is a team inbox. The schema is the required structure of the output. Here, the request provides facts and the source references constrain the proposal. Open the receipt and you can see the relationship we need: a source fact, an applicable rule, proposed handling, and the human check that remains. In the real demo, that basis belongs in the review notes and the handoff. The receipt is our visual explanation. It does not add another field to the actual output. The hold stays attached because useful drafting can still leave a required check unresolved.",
    "cue": "the four receipt rows and hold are visible.",
    "question": "Which part still needs a person?",
    "answer": "the explicit Remaining human check row; no claim that an audience answered correctly.",
    "handoff": "D002 human_review_notes; D005 Decision basis.",
    "takeaway": "A draft should carry a source-based explanation and its unresolved human check."
  },
  {
    "title": "Show two different reasons to pause",
    "headline": "What needs to happen before this can proceed?",
    "line": "Different conditions require different next actions.",
    "labels": [
      "Current candidate",
      "Recorded check",
      "Human next action"
    ],
    "verbs": [
      "requires repair and recheck",
      "travels into review with the hold"
    ],
    "definitions": [
      "Passed: the check ran and met its condition.",
      "Failed: the check ran and found a violation.",
      "Not checked: no executed result is available."
    ],
    "scope": "Illustrative conditions. These are not live-run results.",
    "button": "Compare the conditions",
    "failHeading": "Unresolved failed output check",
    "failText": "Keep the candidate. Withhold final handoff. Repair explicitly, then recheck.",
    "gapHeading": "Usable evidence with a correctly held business gap",
    "gapText": "Keep the gap visible. Prepare the review packet with its hold and required human action.",
    "boundary": "Every draft requires human review. safe_to_send is advisory.",
    "nuance": "Unavailable formal validation stays Not checked. It is not automatically a failed check.",
    "hold": "HOLD: unresolved action",
    "script": "There are two different reasons to pause. If an output check finds a violation, keep the candidate and withhold the final handoff. The correction must be explicit and then checked again. Now compare that with usable evidence that correctly records a business gap. The gap can travel into the review packet because the packet is meant to expose it, not pretend it disappeared. Passed means a check actually ran and met its condition. Failed means it ran and found a violation. Not checked means no executed result is available. Reading a structured file successfully is also different from checking all the fields and values required by the schema. Throughout both conditions, every draft still needs human review. The safe_to_send field is advisory.",
    "cue": "both conditions have been inspected or Show final state displays them side by side.",
    "question": "Does a missing check result mean the check passed?",
    "answer": "the explicit Not checked definition; do not turn this into a scored quiz.",
    "handoff": "D003 ledger and conditional D004 repair; D007 receiving review with limitations.",
    "takeaway": "An unresolved failed output check blocks the evidence handoff; a properly held business gap can remain visible in a usable review packet."
  },
  {
    "title": "Signature reveal: open the mailroom",
    "headline": "What the workflow records",
    "line": "The proposal and its evidence travel together.",
    "labels": [
      "Part 1 preparation",
      "triage_output.json",
      "run_handoff.md",
      "Same-run pair",
      "Receiving review",
      "AAOT 8 - QueuePilot"
    ],
    "verbs": [
      "records proposed handling",
      "records source basis and checks",
      "supply together",
      "checks the receiving evidence"
    ],
    "definitions": [
      "JSON = structured text with named fields and values.",
      "Same-run pair = the checked output and its matching handoff from one active Part 1 run."
    ],
    "scope": "Illustrative reveal. Actual identity and checks belong to the live run.",
    "button": "Reveal the workflow",
    "fields": [
      "intent",
      "priority",
      "suggested_queue",
      "risk_flags",
      "draft_reply",
      "safe_to_send",
      "human_review_notes"
    ],
    "ledger": [
      "Source references",
      "Checks",
      "Exceptions",
      "Repairs"
    ],
    "check": "Check identity, coverage, source basis and limitations.",
    "hold": "HOLD: human action remains",
    "pending": "Human review pending",
    "subset": "Selected fields shown; the actual schema stays unchanged.",
    "script": "Open the mailroom and the familiar objects line up with the real records. The draft label becomes the structured triage output. JSON is structured text with named fields and values. The individual receipts connect to the batch handoff, which carries source references, checks, exceptions and any explicit repairs. These are the two files that must travel together: triage_output.json and run_handoff.md. The hold stays attached. They enter a separate review context, AAOT 8 - QueuePilot, where the receiving evidence is checked again within its available scope. This visual movement does not prove the files match or that a check passed. Watch those identities and limits in the actual handoff.",
    "cue": "the technical final state has only Part 1, the paired files, and the receiving review. Hold for at least 8 seconds.",
    "handoff": "D005 output pair and D006-D007 receiving review. Do not show the two business documents before S005.",
    "takeaway": "The proposed triage output and its same-run handoff travel together to a separate receiving check, with unresolved holds intact.",
    "recognition": "Watch these two files in the live demo: the proposed work and its same-run evidence must arrive together, with their unresolved holds still visible."
  },
  {
    "title": "Show how evidence becomes a business proposal",
    "headline": "Same evidence. Two business documents.",
    "line": "Usable evidence supports a proposal. Holds and unknowns stay visible.",
    "request": "Review this support batch.",
    "labels": [
      "Current evidence pair",
      "Decision brief",
      "Implementation plan"
    ],
    "briefName": "queuepilot_decision_brief.md",
    "planName": "queuepilot_implementation_plan.md",
    "brief": [
      "Decision requested",
      "Batch at a glance",
      "Decision receipts",
      "Controls and blockers",
      "Next decision"
    ],
    "plan": [
      "Context",
      "Technology choice",
      "Cost considerations",
      "Security plan",
      "Change management & training",
      "Scaling strategy",
      "Governance & compliance",
      "KPIs"
    ],
    "verbs": [
      "supports the decision brief",
      "grounds the full proposal",
      "retains unresolved ownership"
    ],
    "definitions": [
      "KPI = key performance indicator: a defined measure of an outcome or risk."
    ],
    "scope": "Document structure preview. No current-run results are preloaded.",
    "hold": "Review responsibility unresolved",
    "limits": "Fair outcomes, staff impact, and benefits still need evidence.",
    "pending": "Human review pending",
    "script": "Once the receiving evidence is usable, a normal request, Review this support batch, prepares two complete business documents. The decision brief makes the immediate decision, evidence and blockers easy to inspect. The implementation plan connects that same evidence to the eight sections from the module. Watch one unresolved review responsibility move into Governance and compliance instead of disappearing. The plan also needs costs, security, training, scaling and measures. KPI means key performance indicator, a defined measure of an outcome or risk. Fair outcomes, staff impact and benefits still need their own evidence. Producing these documents does not establish those outcomes or approve expansion.",
    "cue": "both document filenames and all eight headings are visible, with the unresolved responsibility still attached.",
    "question": "Where should an unresolved review responsibility remain visible?",
    "answer": "Governance & compliance and Controls and blockers; these are source-derived document roles.",
    "handoff": "D008 complete documents; D009 natural follow-ups using the accepted evidence.",
    "takeaway": "The same evidence supports a concise decision brief and a complete implementation proposal while preserving unresolved business questions."
  },
  {
    "title": "Return the decision to a human",
    "headline": "What is the justified next step?",
    "line": "Record the evidence, owner and scope of the human decision.",
    "labels": [
      "Support Operations lead",
      "Decision brief",
      "Implementation plan"
    ],
    "choices": [
      "Hold",
      "Revise the proposal",
      "Authorize a named next evaluation"
    ],
    "verbs": [
      "inform the human decision",
      "requires scoped authority"
    ],
    "definitions": [
      "A scoped decision names the activity, evidence and responsible human."
    ],
    "scope": "Teaching options only. No approval is recorded here.",
    "manual": "Manual handling remains available.",
    "future": [
      "Crawl: shadow mode",
      "Walk: human-led use",
      "Run: only after separately approved gates"
    ],
    "gates": "Future stages require evidence and approval.",
    "next": "Next: fresh ChatGPT chat -> six source files -> Open the case.",
    "authority": "Confirm the authorized approver for any expansion.",
    "script": "The Support Operations lead decides what happens next and records the evidence, owner, and scope. Now we'll begin Part 1 in a fresh ChatGPT conversation. I'll upload the six source files and run \"Open the case.\" Watch the intake first: the sources and gaps are checked before any tickets are processed.",
    "cue": "the instructor leaves the visualizer for the real intake.",
    "handoff": "exact record in section 12.",
    "takeaway": "A human names the next activity, evidence, owner and approval scope; manual handling remains available.",
    "extraNote": "the lead coordinates this review decision; an expansion still needs the confirmed authorized approver and scope. The source does not appoint a named phase-promotion authority.",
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

const illustrations = {
  "1": [
    "A001_input_tray.png",
    "Empty tray representing the incoming synthetic requests."
  ],
  "2": [
    "A002_request_envelope.png",
    "Blank envelope representing one support request."
  ],
  "3": [
    "A003_reference_binder.png",
    "Blank reference binder representing supplied source guidance."
  ],
  "4": [
    "A004_preparation_desk.png",
    "Preparation workbench representing the first part of the described workflow."
  ],
  "5": [
    "A005_review_desk.png",
    "Review workbench representing the receiving workspace and human decision context."
  ],
  "6": [
    "A006_structured_record.png",
    "Blank structured-record sheet for editable proposal fields."
  ],
  "7": [
    "A007_handoff_ledger.png",
    "Blank ledger representing the same-run evidence handoff."
  ],
  "8": [
    "A008_decision_brief.png",
    "Blank folio representing the decision brief for human review."
  ],
  "9": [
    "A009_plan_blueprint.png",
    "Blank planning sheet with eight tabs representing the implementation-plan sections."
  ],
  "10": [
    "A010_desk_front_layer.png",
    "Separate workbench front panel for the workflow reveal."
  ],
  "11": [
    "A011_draft_label.png",
    "Blank label representing the required output structure and draft proposal."
  ],
  "12": [
    "A012_evidence_receipt.png",
    "Blank receipt for the source basis and remaining human check."
  ],
  "13": [
    "A013_hold_tag.png",
    "Blank tag representing an unresolved issue that remains attached to the evidence."
  ]
};

const $ = id => document.getElementById(id);
const pick = selector => $('scene').querySelector(selector);
const all = selector => [...$('scene').querySelectorAll(selector)];
const icons = {
  left: 'M20 12H4m7-7-7 7 7 7',
  right: 'M4 12h16m-7-7 7 7-7 7',
  play: 'M6 4v16l13-8Z',
  pause: 'M7 5v14M17 5v14',
  replay: 'M3 11a9 9 0 1 1 2.4 7M3 4v7h7',
  reset: 'M20 9A8.5 8.5 0 0 0 5 6L3 9m0-6v6h6m-5 6a8.5 8.5 0 0 0 15 3l2-3m0 6v-6h-6',
  end: 'M4 5v14l10-7Z M19 5v14',
  book: 'M12 6C9 4 6 4 2 4v15c4 0 7 0 10 2 3-2 6-2 10-2V4c-4 0-7 0-10 2v15',
  notes: 'M5 2.5h14v14L14 21.5H5Z M14 21v-5h5M8.5 8H15m-6.5 4H13',
  close: 'M5 5l14 14M19 5 5 19',
  info: 'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM12 11v5M12 7.5v.25',
  clock: 'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM12 6v6l4 2',
  compare: 'M3 8h18l-5-5m5 13H3l5 5',
  open: 'M6 3h12v18l-3-2-3 2-3-2-3 2Z M9.5 8h5m-5 5h5',
  reveal: 'M2 12s3-7 10-7 10 7 10 7-3 7-10 7S2 12 2 12ZM15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z',
  blocked: 'M3 12h14m-2-9v18m6-18v18',
  pending: 'M12 4v9m0 5v.5',
  arrow: 'M2 12h19m-6-6 6 6-6 6'
};
function icon(key) {
  return `<svg class="icon i-${key}" aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round" fill="${key==='play'?'currentColor':'none'}" stroke-width="${key==='pause'?3.5:2}"><path d="${icons[key]}"/></svg>`;
}
for (const b of document.querySelectorAll('[data-icon]')) {
  b.insertAdjacentHTML(b.id === 'next' ? 'beforeend' : 'afterbegin', icon(b.dataset.icon));
}
function art(id, role, label, decorative = true) {
  const [file, alt] = illustrations[id];
  return `<span class="art ${role}" data-art="${id}" data-label="${label}"><img draggable="false" src="${file}" alt="${decorative ? '' : alt}"></span>`;
}
const failed = new Set();
function replaceImage(image) {
  const wrap = image.parentElement;
  if (!wrap?.dataset.art || !image.isConnected) return;
  const name = illustrations[wrap.dataset.art][0];
  if (!failed.has(name)) console.warn('Missing illustration:', name);
  failed.add(name);
  wrap.classList.add('missing');
  wrap.textContent = wrap.dataset.label;
}
document.addEventListener('error', e => replaceImage(e.target), true);

function tag(text) {
  return `<span class="hold">${art(13,'tag','Hold')}<strong>${text}</strong></span>`;
}
function teach(key,text) {
  return `<button id="interact" class="teach">${icon(key)}<span>${text}</span></button>`;
}
function pathArrow(label,extra='') {
  return `<div class="connector ${extra}"><span>${label}</span>
    <svg viewBox="0 0 160 36" preserveAspectRatio="none" aria-hidden="true">
      <path class="stroke" pathLength="1" d="M4 28 Q77 -6 154 26"/><path class="tip" d="M145 13 155 26 140 30"/>
    </svg></div>`;
}
function list(items, type = 'ul') {
  return `<${type}>${items.map(text=>`<li>${text}</li>`).join('')}</${type}>`;
}
function definitions(s) {
  return `<div class="definitions">${s.definitions.map(text=>`<p>${text}</p>`).join('')}</div>`;
}

// One teaching surface per scene. Its content is still available without any motion.
function workflow(s) {
  const [prep, file, ledger, pair, review, project] = s.labels;
  const [proposes, records, together, checks] = s.verbs;
  return `<div class="flow">
    <div class="origin">
      <div class="hold-origin"></div>
      <div class="bench">
        <div class="underlay" aria-hidden="true">
          <svg viewBox="0 0 220 95"><path d="M5 47H65Q85 47 85 30T105 11H205m-11-9 12 9-12 9M65 47Q85 47 85 64T105 83H205m-11-9 12 9-12 9"/></svg>
        </div>
        ${art(4,'prep-desk',prep)}${art(10,'fascia',prep)}
        <div class="originals">
          <div class="draft-origin">${art(11,'draft',scenes[1].labels[2])}<b>${scenes[1].labels[2]}</b></div>
          <div class="slips">${art(12,'slip back-slip',scenes[1].receipt)}${art(12,'slip',scenes[1].receipt)}</div>
        </div>
      </div>
      <h2>${prep}</h2>
    </div>
    <div class="assembly">
      <div class="pair">
        <h2 class="brace">${pair}</h2>
        <div class="file-grid">
          <section>
            ${art(6,'record',file)}
            <div class="file-copy"><h3>${file}</h3><p>${proposes}</p>${list(s.fields)}</div>
          </section>
          <section>
            ${art(7,'handoff',ledger)}
            <div class="file-copy"><h3>${ledger}</h3><p>${records}</p>${list(s.ledger)}</div>
          </section>
        </div>
        ${tag(s.hold)}
      </div>
      <p class="subset">${s.subset}</p>
      <div class="reveal-slot">${teach('reveal',s.button)}</div>
    </div>
    <div class="receiver">
      ${pathArrow(together,'delivery')}
      <div class="destination">
        ${art(5,'receiving-desk',review)}
        <h2>${review}</h2><strong>${project}</strong>
      </div>
      <div class="check-text"><b>${checks}</b><p>${s.check}</p></div>
    </div>
  </div>
  <div class="workflow-notes"><p class="recognition">${s.recognition}</p>${definitions(s)}</div>`;
}

function documents(s) {
  const [source,brief,plan] = s.labels;
  const files = scenes[3].labels;
  return `<div class="spread">
    <div class="received">
      <div class="small-tag-start"></div>
      <div class="request">${s.request}</div>
      <div class="small-pair">${art(6,'',files[1])}${art(7,'',files[2])}${art(5,'mini-desk',scenes[3].labels[4])}</div>
      <h2>${source}</h2><div class="filenames">${files[1]}<br>${files[2]}</div>
    </div>
    <section class="brief document">
      <p class="relation">${icon('arrow')}${s.verbs[0]}</p>
      <div class="doc-heading">${art(8,'brief-art',brief)}<h2>${brief}</h2></div>
      <h3>${s.briefName}</h3>
      ${list(s.brief)}
    </section>
    <section class="plan document">
      <p class="relation">${icon('arrow')}${s.verbs[1]}</p>
      <div class="doc-heading">${art(9,'plan-art',plan)}<h2>${plan}</h2></div>
      <h3>${s.planName}</h3>
      ${list(s.plan,'ol')}
    </section>
    <div class="ownership"><div class="tag-start"></div><span class="ownership-path">${s.verbs[2]}</span>${tag(s.hold)}</div>
  </div>
  <div class="doc-notes"><strong>${s.limits}</strong>${definitions(s)}</div>`;
}

function opening(s) {
  const [source,follow,decision] = s.labels;
  return `<div class="opening">
    <div class="tray-group station">
      <div class="pile">
        ${art(1,'tray',source)}
        ${Array.from({length:5},(_,i)=>art(2,`mail m${i+1}`,source)).join('')}
        <div class="start-point"></div>
        <div class="tray-lip" aria-hidden="true"></div>
      </div>
      <h2>${source}</h2>
    </div>
    ${pathArrow(s.verbs[0],'first-path')}
    <div class="focus-request station">
      <div class="spot">
        <div class="featured">
          ${art(2,'mail',follow)}
          <svg class="emphasis" viewBox="0 0 68 73" aria-hidden="true"><path d="M4 36 14 9M18 44 46 19M25 59 57 53"/></svg>
        </div>
      </div>
      <h2>${follow}</h2>
    </div>
    ${pathArrow(s.verbs[1],'future-path')}
    <div class="future station">
      <div class="decision-symbol" aria-hidden="true">
        <svg viewBox="0 0 180 180">
          <circle cx="90" cy="90" r="84" fill="none" stroke-dasharray="6 9" stroke-width="2.5"/>
          <path d="M60 69C60 31 122 27 122 66C122 91 95 91 95 108H79C79 78 105 82 105 66C105 48 76 50 76 69Z"/>
          <circle cx="87" cy="131" r="10"/>
        </svg>
      </div>
      <h2>${decision}</h2>
    </div>
  </div>`;
}

function evidence(s) {
  const [request,references,draft] = s.labels;
  return `<div class="evidence">
    <div class="station">${art(2,'request-img',request)}<h2>${request}</h2></div>
    ${pathArrow(s.verbs[0])}
    <div class="station">${art(3,'binder',references)}<h2>${references}</h2></div>
    ${pathArrow(s.verbs[1])}
    <div class="proposal">
      <div class="draft-station">
        <div class="draft-title">${art(11,'draft',draft)}<h2>${draft}</h2></div>
        ${art(4,'writing-desk',draft)}
        <div class="attached"><small>${s.verbs[2]}</small>${tag(s.hold)}</div>
      </div>
      ${teach('open',s.button)}
    </div>
    <section id="receipt" hidden>
      <div class="receipt-stub">${art(12,'receipt-art',s.receipt)}</div>
      <div class="receipt-info"><h2>${s.receipt}</h2><p>${s.support}</p></div>
      ${list(s.rows,'ol')}
    </section>
  </div>${definitions(s)}`;
}

function comparison(s) {
  const [candidate,check,action] = s.labels;
  const statuses = s.definitions.map((d,i)=>{
    const split = d.indexOf(':')+1;
    return `<p><b>${d.slice(0,split)}</b>${d.slice(split)}</p>`;
  }).join('');
  return `<div class="comparison">
    <div class="anchors">
      <div class="station">${art(11,'candidate',candidate)}<h2>${candidate}</h2></div>
      <div class="station">${art(7,'ledger',check)}<h2>${check}</h2></div>
      ${tag(s.hold)}
    </div>
    <div class="conditions">
      <h2>${action}</h2>
      <div class="cases">
        ${[s.failHeading,s.gapHeading].map((title,i)=>`<section class="case ${i?'gap':'fail'}">
          <h3>${title}</h3>
          <p>${i?s.gapText:s.failText}</p>
          <strong>${icon(i?'arrow':'blocked')}${s.verbs[i]}</strong>
        </section>`).join('')}
      </div>
      ${teach('compare',s.button)}
    </div>
  </div>
  <div class="status-guide">${statuses}</div>
  <div class="boundaries"><strong>${s.boundary}</strong><p>${s.nuance}</p></div>`;
}

function closing(s) {
  const [lead,brief,plan] = s.labels;
  return `<div class="closing">
    <div class="decision-docs">
      <div class="station">${art(8,'brief-art',brief)}<h2>${brief}</h2></div>
      <div class="station">${art(9,'plan-art',plan)}<h2>${plan}</h2></div>
      ${tag(scenes[4].hold)}
    </div>
    ${pathArrow(s.verbs[0])}
    <div class="decision-lead">
      <h2>${lead}</h2>${art(5,'lead-desk',lead)}
    </div>
  </div>
  <div class="choices">${s.choices.map(item=>`<strong>${item}</strong>`).join('')}</div>
  <div class="choice-info"><span>${s.manual}</span><span>${icon('arrow')}${s.verbs[1]}</span></div>
  <div class="future-stages"><div>${s.future.map(item=>`<span>${item}</span>`).join('')}</div>
  <p>${s.gates} ${s.authority}</p></div>
  ${definitions(s)}
  <strong class="live-cue">${s.next}</strong>`;
}
// Only the current scene owns a frame callback. Stored scenes hold logical states,
// so going back never resumes an abandoned movement or loses a presenter choice.
const views = [opening, evidence, comparison, workflow, documents, closing];
const motionSetting = matchMedia('(prefers-reduced-motion: reduce)');
const stacked = matchMedia('(max-width:960px)');
const fresh = () => [
  {followedEnvelope:false}, {receiptOpen:false, intro:false},
  {conditionView:'failed_output_check',intro:false}, {revealStep:0},
  {documentsVisible:false,activePlanConnection:null}, {evidenceConnectionVisible:false}
];
const state = {
  sceneIndex:0, playback:'idle', reducedMotion:motionSetting.matches,
  sceneState:fresh(), sceneEpoch:0, notesOpen:false, termsOpen:false
};
const current = () => state.sceneState[state.sceneIndex];
const here = () => scenes[state.sceneIndex];
const say = text => { $('announcement').textContent=text; };
const sceneCount = () => `Scene ${state.sceneIndex+1} of 6`;
let sequence = null;
function controls() {
  const index = state.sceneIndex;
  $('previous').disabled=index===0;
  $('next').disabled=index===5;
  $('play').disabled=state.playback==='playing';
  $('pause').disabled=state.playback!=='playing';
  $('motion').setAttribute('aria-checked',String(state.reducedMotion));
  const action = $('interact');
  if (!action) return;
  action.disabled=!!sequence || (index===3 && current().revealStep===3);
  if(index===1) {
    const open=current().receiptOpen;
    action.querySelector('span').textContent=open?'Close the receipt':here().button;
    action.setAttribute('aria-expanded',String(open));
    action.setAttribute('aria-controls','receipt');
  }
}
function stop() {
  state.sceneEpoch++;
  if(sequence) cancelAnimationFrame(sequence.handle);
  sequence=null;
  state.playback='idle';
}
function advanceFrame(time) {
  const seq=sequence;
  if(!seq || seq.epoch!==state.sceneEpoch || state.playback!=='playing') return;
  const elapsed=Math.max(0,time-seq.start);
  seq.elapsed=elapsed;
  seq.draw(elapsed);
  if (elapsed>=seq.duration) {
    sequence=null;
    seq.complete();
    state.playback='complete';
    settle();
    controls();
    return;
  }
  seq.handle=requestAnimationFrame(advanceFrame);
}
function run(duration,draw,complete) {
  if(sequence) return;
  const fromKeyboard=document.activeElement.matches('#play:focus-visible, #interact:focus-visible');
  state.playback='playing';
  sequence={start:performance.now(),elapsed:0,epoch:state.sceneEpoch,duration,draw,complete};
  draw(0);
  controls();
  if(fromKeyboard) $('pause').focus({preventScroll:true});
  sequence.handle=requestAnimationFrame(advanceFrame);
}
function pause() {
  if(!sequence || state.playback!=='playing') return;
  cancelAnimationFrame(sequence.handle);
  state.playback='paused';
  controls();
  if(document.activeElement===document.body) $('play').focus({preventScroll:true});
}
function resume() {
  state.playback='playing';
  sequence.start=performance.now()-sequence.elapsed;
  sequence.handle=requestAnimationFrame(advanceFrame);
  controls();
}
function mount() {
  const s=here(),i=state.sceneIndex;
  $('stage').dataset.scene=i+1;
  const focus=['testing this further?','this proposal?','this can proceed?','records','Two business documents.','next step?'][i];
  $('headline').innerHTML=s.headline.replace(focus,`<span>${focus}</span>`);
  $('subtitle').textContent=s.line;
  $('position').textContent=sceneCount();
  $('position').setAttribute('aria-label',sceneCount()+'. '+s.title);
  $('segments').innerHTML=scenes.map((_,n)=>`<span class="${n<i?'prior':n===i?'current':''}"></span>`).join('');
  $('notice').innerHTML=icon('info')+s.scope;
  $('pending').hidden=i===0;
  $('pending').innerHTML=i?icon('clock')+scenes[3].pending:'';
  $('scene').innerHTML=views[i](s);
  $('scene').setAttribute('aria-label',s.title);
  $('scene').setAttribute('role','group');
  for(const image of all('img')) {
    if(failed.has(image.getAttribute('src'))) replaceImage(image);
  }
  settle();
  controls();
  say(sceneCount()+'. '+s.title+'. '+s.headline);
}
function go(direction) {
  const to=state.sceneIndex+direction;
  if(to<0||to>=scenes.length) return;
  stop();
  state.sceneIndex=to;
  mount();
  const focus = (direction>0 && to!==5)||to===0?'next':'previous';
  $(focus).focus({preventScroll:true});
  window.scrollTo(0,0);
}
function replay(reset=false) {
  stop();
  if(reset) {
    if($('panel').open) $('panel').close();
    state.sceneIndex=0;
    state.sceneState=fresh();
  } else state.sceneState[state.sceneIndex]=fresh()[state.sceneIndex];
  mount();
  window.scrollTo(0,0);
}
function finalState() {
  stop();
  const s=current();
  switch(state.sceneIndex) {
    case 0:s.followedEnvelope=true;break;
    case 1:s.receiptOpen=true;s.intro=true;break;
    case 2:s.conditionView='both';s.intro=true;break;
    case 3:s.revealStep=3;break;
    case 4:s.documentsVisible=true;s.activePlanConnection=null;break;
    case 5:s.evidenceConnectionVisible=true;break;
  }
  state.playback='complete';
  settle();
  controls();
  say(here().takeaway);
  if(stacked.matches) $('stage').scrollIntoView({block:'start'});
}
function setMotion(on) {
  stop();
  state.reducedMotion=on;
  settle();
  controls();
}
function panel(kind) {
  const s=here(), terms=kind==='terms';
  state.termsOpen=terms;
  state.notesOpen=!terms;
  $('panel-title').textContent=terms?'Terms':'Presenter notes';
  const item=(title,copy)=>`<section><h3>${title}</h3><p>${copy}</p></section>`;
  $('panel-content').innerHTML=terms ?
    glossary.map(([term,meaning,cue,limit])=>`<section><h3>${term}</h3><p>${meaning}</p>
      <p class="soft">${cue}</p><p>${limit}</p></section>`).join('') :
    `<section><p class="soft">${sceneCount()}</p><h3>${s.title}</h3>
      <p class="script">${s.script}</p><p>${s.takeaway}</p>
      ${s.extraNote?`<p>${s.extraNote}</p>`:''}</section>
      ${item('Advance cue',s.cue)}
      ${s.question?item(s.question,s.answer):''}
      ${state.sceneIndex===0?item('Scoped next decision',s.definitions[0]):''}
      ${item('Live-demo handoff',s.handoff)}
      ${s.intake?s.intake.map((text,i)=>item(['Opening surface','First presenter action','Watch for','Fallback if unavailable'][i],text)).join(''):''}`;
  $('panel').showModal();
  $('panel').scrollTop=0;
}
$('panel').addEventListener('close',()=>{
  const back=state.notesOpen?'notes':'terms';
  state.termsOpen=state.notesOpen=false;
  $(back).focus({preventScroll:true});
});
$('panel').addEventListener('click',event=>{
  if(event.target===$('panel') && event.clientX<$('panel').getBoundingClientRect().left) $('panel').close();
});
$('close').onclick=()=>$('panel').close();
$('notes').onclick=()=>panel('notes');
$('terms').onclick=()=>panel('terms');
$('reset').onclick=()=>replay(true);
$('motion').onclick=()=>setMotion(!state.reducedMotion);
motionSetting.addEventListener('change',e=>setMotion(e.matches));
$('previous').onclick=()=>go(-1);
$('next').onclick=()=>go(1);
$('play').onclick=()=>play();
$('pause').onclick=pause;
$('replay').onclick=()=>replay();
$('final').onclick=finalState;
$('scene').addEventListener('click',e=>{if(e.target.closest('#interact:enabled'))interact();});
document.addEventListener('keydown',event=>{
  if($('panel').open||event.defaultPrevented||event.altKey||event.metaKey||event.ctrlKey||event.shiftKey||
     event.target.closest('input, textarea, select, [contenteditable]')||!window.getSelection().isCollapsed) return;
  if(event.key==='ArrowLeft'||event.key==='ArrowRight') {
    event.preventDefault();
    if(!event.repeat) go(event.key==='ArrowLeft'?-1:1);
  } else if(event.code==='Space' && !event.target.closest('button')) {
    event.preventDefault();
    if(!event.repeat) state.playback==='playing'?pause():play();
  }
});
// The same drawing functions paint live beats and the equivalently labeled stills.
function beat(t,start,duration) {
  const x=(t-start)/duration;
  if(x<=0||x>=1) return x<=0?0:1;
  // Solve the time coordinate of cubic-bezier(.22,.61,.36,1).
  const curve=(u,a,b)=>3*u*(1-u)*((1-u)*a+u*b)+u*u*u;
  let lo=0,hi=1;
  for(let i=0;i<11;i++) {
    const mid=(lo+hi)/2;
    if(curve(mid,.22,.36)<x)lo=mid;
    else hi=mid;
  }
  return curve((lo+hi)/2,.61,1);
}
function fade(node,amount) {
  node.style.opacity=amount;
  node.style.visibility=amount===0?'hidden':'visible';
}
function travel(node,anchor,fraction,scale=true) {
  node.style.transform='';
  if(!fraction) return;
  const box=node.getBoundingClientRect(),ref=anchor.getBoundingClientRect();
  const x=(ref.left+ref.width/2-box.left-box.width/2)*fraction;
  const y=(ref.top+ref.height/2-box.top-box.height/2)*fraction;
  const ratio=scale&&box.width ? Math.min(1.2,ref.width/box.width):1;
  node.style.transform=`translate(${x}px,${y}px) scale(${1+(ratio-1)*fraction})`;
}
function trace(node,progress) {
  node.style.setProperty('--trace',progress);
}
function drawOpening(at,emphasis=1) {
  const featured=pick('.featured');
  travel(featured,pick('.start-point'),1-at);
  fade(pick('.emphasis'),emphasis);
  pick('.spot').style.setProperty('--spot',at);
  featured.classList.toggle('selected',at===0);
  pick('.focus-request').style.zIndex=at>.01?'5':'2';
}
function drawReceipt(open,t=1100) {
  const receipt=$('receipt');
  receipt.hidden=!open;
  if(!open) return;
  receipt.style.clipPath=t>=1100?'':`inset(0 0 ${100*(1-beat(t,0,900))}% 0)`;
  all('#receipt li').forEach((el,i)=>fade(el,beat(t,380+i*180,180)));
}
function drawCase(view,amount=1) {
  pick('.fail').hidden=view==='held_business_gap';
  pick('.gap').hidden=view==='failed_output_check';
  pick('.cases').style.opacity=amount;
}
function drawWorkflow(t) {
  // B007–B012. Keep the tag outside both fading images. A010 masks A004
  // only at the starting desk, with the complete plate fading during lift.
  const flow=pick('.flow');
  const done=t>=5200;
  flow.dataset.phase=done?'complete':t>=2450?'paired':t>0?'moving':'ready';
  const lift=beat(t,0,800),record=beat(t,1200,500),ledger=beat(t,1700,750);
  flow.style.setProperty('--lift',lift);
  const together=beat(t,2450,900),arrow=beat(t,4150,700),settling=beat(t,4850,350);
  const fascia=pick('.fascia'),draft=pick('.draft-origin'),slips=pick('.slips');
  const first=pick('.record'),second=pick('.handoff'),hold=pick('.hold');
  fade(pick('.prep-desk'),1-lift);
  fade(fascia,1-beat(t,200,600));
  fascia.style.transform=`translateY(${-lift*Math.min(flow.clientHeight,500)*.18}px)`;
  fade(pick('.underlay'),lift*(1-.8*record*(1-together)));
  fade(draft,1-record);
  fade(slips,1-ledger);
  pick('.back-slip').style.transform=`translateX(${ledger*8}%) rotate(${-12*(1-ledger)}deg)`;
  fade(first,record);
  fade(second,ledger);
  travel(first,draft,1-together,false);
  travel(second,slips,1-together,false);
  travel(hold,pick('.hold-origin'),1-together,false);
  fade(pick('.brace'),together);
  all('.file-copy').forEach(el=>fade(el,beat(t,2700,650)));
  fade(pick('.delivery'),arrow);
  trace(pick('.delivery'),arrow);
  fade(pick('.destination .art'),.42+.58*arrow);
  fade(pick('.check-text'),arrow);
  fade(pick('.subset'),settling);
  fade(pick('.workflow-notes'),settling);
}
function drawDocuments(t) {
  pick('.spread').dataset.blank=t===0;
  const shown=beat(t,0,900);
  const links=all('.relation');
  const tagMovement=beat(t,4400,650);
  const rows=all('.plan li');
  const order=[0,3,6,7];
  const active=t<900||t>=4400?-1:order[Math.floor((t-900)/950)];
  current().activePlanConnection=active===undefined||active<0?null:here().plan[active];
  rows.forEach((el,i)=>el.classList.toggle('active',i===active));
  links.forEach((el,i)=>{
    const progress=beat(t,i*450,450);
    fade(el,progress);
    el.querySelector('svg').style.translate=`${(progress-1)*16}px`;
  });
  all('.document h3,.document ul,.document ol').forEach((el,i)=>fade(el,beat(t,i<2?465:625,275)));
  pick('.spread').style.setProperty('--blank',1-shown);
  fade(pick('.ownership-path'),tagMovement);
  // In a vertical layout the tag would travel across all eight labels.
  // Use a matched replacement there and keep the ownership line connected.
  const hold=pick('.ownership .hold');
  const offset=stacked.matches?Number(tagMovement<.5):1-tagMovement;
  travel(hold,pick(stacked.matches?'.small-tag-start':'.tag-start'),offset,false);
  fade(hold,stacked.matches?Math.abs(2*tagMovement-1):1);
  pick('.plan li:nth-child(7)').classList.toggle('retained',tagMovement===1);
}
function settle() {
  const s=current();
  const reduced=state.reducedMotion;
  switch(state.sceneIndex) {
    case 0:drawOpening(+s.followedEnvelope);break;
    case 1:
      all('.connector').forEach(el=>trace(el,1));
      drawReceipt(s.receiptOpen);break;
    case 2:drawCase(s.conditionView);break;
    case 3:drawWorkflow([0,0,3350,5200][s.revealStep]);break;
    case 4:drawDocuments(s.documentsVisible||reduced?5050:0);break;
    case 5:trace(pick('.connector'),s.evidenceConnectionVisible||reduced?1:0);break;
  }
}
function play() {
  if(sequence) {
    if(state.playback==='paused') resume();
    return;
  }
  const s=current(),i=state.sceneIndex;
  if(i===3) {
    if(s.revealStep<3) $('interact').focus();
    else $('replay').focus();
    return;
  }
  if(stacked.matches && i!==0) $('stage').scrollIntoView({block:'start'});
  if(state.reducedMotion) {
    if(i===1||i===2) {s.intro=true;settle();$('interact').focus();}
    else finalState();
    return;
  }
  switch(i) {
    case 0:
      run(900,t=>drawOpening(beat(t,250,650),beat(t,0,250)),()=>{
        s.followedEnvelope=true;say(here().line);
      });
      break;
    case 1:
      run(700,t=>all('.connector').forEach(el=>trace(el,beat(t,0,700))),()=>{s.intro=true;});
      break;
    case 2:
      run(400,t=>{pick('.cases').style.opacity=.48+beat(t,0,400)*.52;},()=>{s.intro=true;});
      break;
    case 4:
      run(5050,drawDocuments,()=>{s.documentsVisible=true;say(here().limits);});
      break;
    case 5:
      run(650,t=>trace(pick('.connector'),beat(t,0,650)),()=>{s.evidenceConnectionVisible=true;});
  }
}
function interact() {
  if(sequence) return;
  const s=current(),d=here();
  if(state.sceneIndex===1) {
    const open=!s.receiptOpen;
    const finish=()=>{s.receiptOpen=open;say(open?'Receipt open':'Receipt closed');};
    if(open&&!state.reducedMotion) {
      run(1100,t=>drawReceipt(true,t),finish);
      return;
    }
    finish();
  } else if(state.sceneIndex===2) {
    const last=s.conditionView;
    const next=last==='failed_output_check'?'held_business_gap':'failed_output_check';
    const finish=()=>{s.conditionView=next;say(next==='failed_output_check'?d.failHeading:d.gapHeading);};
    if(!state.reducedMotion) {
      run(250,t=>drawCase(t<125?last:next,t<125?1-beat(t,0,125):beat(t,125,125)),finish);
      return;
    }
    finish();
  } else if(state.sceneIndex===3 && s.revealStep<3) {
    if(!state.reducedMotion) {
      run(5200,t=>{
        if(t>=3350) s.revealStep=2;
        else if(t>=1200) s.revealStep=1;
        drawWorkflow(t);
      },()=>{s.revealStep=3;say(d.recognition);});
      return;
    }
    s.revealStep=s.revealStep<2?2:3;
    say(s.revealStep===2?d.labels.slice(1,4).join('. '):d.recognition);
  }
  settle();
  controls();
}
new ResizeObserver(()=>{
  if(sequence) sequence.draw(sequence.elapsed);
  else settle();
}).observe($('scene'));
mount();
// The first-entry beat stops at the first scene. Replay and reset remain manual.
window.addEventListener('load',()=>{
  if(!state.sceneEpoch && state.playback==='idle' && !$('panel').open) play();
},{once:true});
