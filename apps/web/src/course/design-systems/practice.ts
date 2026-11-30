import type { CourseModule } from "../catalog";

/** Original teaching cases; reading locators refer to the supplied PDF pages. */
export const practiceModules = [
  {
    "title": "Operate the system",
    "description": "Make ownership, contributions, adoption, and learning sustainable.",
    "lessons": [
      {
        "id": "ds-ownership-governance",
        "title": "Choose ownership that fits the team",
        "minutes": 10,
        "description": "Make decisions and maintenance responsibilities visible.",
        "sections": [
          {
            "title": "Governance is everyday decision-making",
            "body": "Governance describes who can propose, decide, review, release, and support changes. It can be lightweight. Common Ground needs to know who decides a shared field change, who checks the wording, and who helps consumers adopt it. A diagram of a committee is less useful than an answer to a real request."
          },
          {
            "title": "Compare models by their tradeoffs",
            "body": "A single maintainer can move quickly but become a bottleneck. A central team can provide dedicated care but drift from product needs. A distributed or federated model involves product teams but needs explicit time and coordination. Hybrids can work. These are choices on a continuum, not a ladder where every organization should reach one final model."
          },
          {
            "title": "Assign responsibilities with capacity",
            "body": "For Common Ground, the designer and engineer jointly maintain the pilot contracts. The content reviewer checks guidance at agreed points; the product lead protects scope and time. Say who can approve a release and who substitutes when someone is absent. Giving responsibility without capacity makes support unreliable."
          },
          {
            "title": "Separate non-negotiable needs from flexibility",
            "body": "Make access requirements and critical behavior explicit. Allow local exploration where the evidence is incomplete and the risk is bounded. Provide an exception route with a reason, owner, review date, and learning question. Strictness should support the product and team rather than become a badge of maturity."
          }
        ],
        "takeaway": "Governance works when people know how a real decision gets made and who can maintain its result.",
        "practice": "Allow 10 minutes. In Operations, assign proposal, design, code, content/access review, release, and support responsibilities for the small case team. Add a backup and an exception route.",
        "questions": [
          {
            "prompt": "A three-person team copies a large enterprise committee structure. What should they review?",
            "options": [
              "Whether the responsibilities and response times fit their actual capacity.",
              "Whether every role has an impressive title.",
              "Whether the committee can approve all future needs now."
            ],
            "answer": 0,
            "explanation": "Ownership needs to fit available people and tasks. A structure copied without capacity can delay decisions without improving their quality."
          },
          {
            "prompt": "A central team lacks context for a new product need. What is a useful response?",
            "options": [
              "Reject the request because central ownership is final.",
              "Involve the product team in evidence and review while preserving a clear decision owner.",
              "Remove all shared standards."
            ],
            "answer": 1,
            "explanation": "Product involvement supplies context; a clear owner keeps the decision and follow-through accountable. Collaboration and ownership can coexist."
          }
        ],
        "flashcard": {
          "front": "What questions should governance answer?",
          "back": "Who proposes, decides, reviews, releases, supports, and revisits a change, with enough capacity and a route for exceptions."
        },
        "reading": [
          {
            "source": "ds-handbook",
            "locator": "Chapter 2, PDF pp. 26–34"
          },
          {
            "source": "ds-kholmatova",
            "locator": "Chapter 6, PDF pp. 135–166"
          }
        ]
      },
      {
        "id": "ds-contribution-route",
        "title": "Make contribution easier than a workaround",
        "minutes": 10,
        "description": "Give a product need a clear route from proposal to supported pattern.",
        "sections": [
          {
            "title": "Start with the problem",
            "body": "A contribution request should explain the task, affected people, current workaround, examples, and why existing parts do not fit. “Please add a new card” names a solution before the team has understood the need. Ask what information, actions, and states that card must support."
          },
          {
            "title": "Use a small visible workflow",
            "body": "A useful route is propose → discuss fit → prototype → review → pilot → document → release. Assign an owner and a next response point. The route can be a short checklist in a shared document. Keep proposed, experimental, supported, and deprecated statuses distinct so consumers understand the promise attached to each."
          },
          {
            "title": "Review the shared impact",
            "body": "Check purpose, existing overlap, accessibility, content, configuration, tests, documentation, and migration. Invite the relevant disciplines without requiring every person to attend every decision. A contribution is not complete when the design looks finished; the supported result needs maintenance and a way for consumers to use it."
          },
          {
            "title": "Keep a decision record",
            "body": "Record what was accepted, deferred, or rejected and why. A local solution may be appropriate when the need is specific or uncertain. Give it an owner and a revisit trigger. If reviewers repeatedly take too long, improve the process; forcing compliance without support can encourage hidden copies and detached components."
          }
        ],
        "takeaway": "A contribution process should help people solve a need and understand the next step, even when the answer is local or deferred.",
        "practice": "Allow 15 minutes. Add a one-page contribution route to Operations. Run a request for a workshop availability chooser through it, including evidence needed, reviewer, status, and next response.",
        "questions": [
          {
            "prompt": "A team requests a new card without explaining the task. What should a maintainer ask first?",
            "options": [
              "Which shadow looks most premium?",
              "Can it be delivered tomorrow?",
              "What need, content, behavior, and gap in existing patterns require it?"
            ],
            "answer": 2,
            "explanation": "Understanding the gap helps determine whether to reuse, extend, compose, or create a local pattern. Appearance alone cannot justify a new supported part."
          },
          {
            "prompt": "A proposal has no owner or expected next response. What is the likely problem?",
            "options": [
              "The contributor cannot tell how the work will move forward.",
              "The component is automatically reusable.",
              "The proposal no longer needs evidence."
            ],
            "answer": 0,
            "explanation": "A visible next step and accountable owner make participation practical. Without them, a documented process can still become a dead end."
          }
        ],
        "flashcard": {
          "front": "What should a contribution include beyond a new design?",
          "back": "A need and fit rationale, reviewed behavior and access, documentation, testing, ownership, release status, and any migration work."
        },
        "reading": [
          {
            "source": "ds-kholmatova",
            "locator": "Chapters 5–7, PDF pp. 108–184"
          },
          {
            "source": "ds-handbook",
            "locator": "Chapter 4, PDF pp. 130–143"
          }
        ]
      },
      {
        "id": "ds-supported-adoption",
        "title": "Help teams adopt the system",
        "minutes": 10,
        "description": "Remove practical barriers and learn from the first use.",
        "sections": [
          {
            "title": "Treat adoption as a task",
            "body": "A team may agree with the system and still struggle to install a package, find a pattern, or migrate a screen. Ask what prevents its next useful use. Adoption work includes onboarding, examples, compatible releases, support, and time for integration. Announcing a library is the beginning of that work."
          },
          {
            "title": "Start with a willing pilot partner",
            "body": "For Common Ground, pair with the Browse owner on the booking flow. Agree on the selected parts, responsibilities, support contact, success checks, and rollback conditions. Watch the first use. The Manage view provides a second context to reveal assumptions hidden in the original implementation."
          },
          {
            "title": "Reduce the switching cost",
            "body": "Give consumers a small migration guide, a working example, and a way to ask questions. Do not insist on replacing every old screen at once unless the risks and constraints justify that strategy. An incremental rollout can deliver useful learning earlier while the team continues to support existing work."
          },
          {
            "title": "Learn from resistance",
            "body": "A team may avoid a part because it is hard to find, incomplete, incompatible, or a poor fit. Some resistance can also reflect unfamiliarity. Investigate rather than treating all non-use as a training problem. Repeated exceptions may point to a missing pattern or an overly rigid contract."
          }
        ],
        "takeaway": "Adoption grows through a useful first task, lower switching costs, and responsive support.",
        "practice": "Allow 15 minutes. In Operations, plan a pilot onboarding session, one working example, support, and a staged rollout. Include what would pause or reverse the rollout.",
        "questions": [
          {
            "prompt": "Teams agree the library is useful but cannot install its current package. What should the system team prioritize?",
            "options": [
              "Another launch announcement.",
              "Resolving the installation barrier with a supported example and help.",
              "A rule that all teams must use it immediately."
            ],
            "answer": 1,
            "explanation": "The barrier is practical integration. Communication cannot replace a working path into the product."
          },
          {
            "prompt": "A team does not adopt a component. What should happen before calling it noncompliance?",
            "options": [
              "Investigate task fit, missing behavior, findability, compatibility, and migration cost.",
              "Count the team as fully adopted anyway.",
              "Assume their designers dislike consistency."
            ],
            "answer": 0,
            "explanation": "Non-use can reveal a system problem. Understanding the reason gives the team a better response than attributing it to attitude."
          }
        ],
        "flashcard": {
          "front": "What makes an adoption plan actionable?",
          "back": "A bounded first use, owner, working example, migration steps, support route, checks, and conditions for pausing or rolling back."
        },
        "reading": [
          {
            "source": "ds-handbook",
            "locator": "Chapter 4, PDF pp. 122–143"
          },
          {
            "source": "ds-kholmatova",
            "locator": "Chapter 7, PDF pp. 167–184"
          }
        ]
      },
      {
        "id": "ds-measure-value",
        "title": "Measure whether the system helps",
        "minutes": 10,
        "description": "Connect use and effort with outcomes while avoiding inflated claims.",
        "sections": [
          {
            "title": "Choose a decision the measure supports",
            "body": "Ask what you need to decide: whether to improve onboarding, fix an unstable field, or expand a pilot. A count of components does not answer all of these. Choose a small set of signals tied to your current question and record how each will be collected."
          },
          {
            "title": "Define adoption with a denominator",
            "body": "“Eight screens use the field” is incomplete without knowing how many eligible screens exist and what counts as using the supported version. Separate availability, use, version currency, and correct use. Include exceptions and exclusions. A denominator makes the claim interpretable rather than impressive-looking."
          },
          {
            "title": "Balance speed with quality and support",
            "body": "Possible signals include time to complete a comparable assembly task, help requests, documentation findability, defects, and the quality of the product flow. Track maintenance effort too. Faster delivery with more recovery failures is not an uncomplicated improvement. Ask whether the system is moving effort elsewhere."
          },
          {
            "title": "Be careful with causal claims",
            "body": "A faster second task may reflect familiarity, different scope, or better tooling as well as the system. Record baseline conditions and limitations; compare like tasks where feasible. Fictional course examples do not supply real productivity evidence. Use the first data to choose a next check, not to promise an unsupported return on investment."
          }
        ],
        "takeaway": "Measure a defined decision with meaningful denominators, balanced signals, and honest limits.",
        "practice": "Allow 15 minutes. Finish Operations with three measures: definition, denominator where relevant, baseline, collection method, owner, and decision threshold. Leave uncollected results blank. Stretch: plan distributed ownership without losing review accountability.",
        "questions": [
          {
            "prompt": "A report says “90% adoption” without defining eligible work. What is missing?",
            "options": [
              "A larger percentage font.",
              "A new logo.",
              "A definition of use, eligible denominator, version scope, and exclusions."
            ],
            "answer": 2,
            "explanation": "Without these details, the percentage cannot tell a reader how much relevant work actually uses the supported system."
          },
          {
            "prompt": "A second task is faster after introducing a library. Which conclusion is justified from that fact alone?",
            "options": [
              "The library caused all of the improvement.",
              "The task was faster under the recorded conditions; scope and learning effects need examination.",
              "The quality of the product must also have improved."
            ],
            "answer": 1,
            "explanation": "The timing is a result, but attributing the cause requires more evidence. Quality needs its own checks."
          }
        ],
        "flashcard": {
          "front": "Why balance adoption and speed with other measures?",
          "back": "Use and speed can rise while defects, support burden, or product difficulty also rise. A useful assessment considers the tradeoffs."
        },
        "reading": [
          {
            "source": "ds-kholmatova",
            "locator": "Chapter 7, PDF pp. 167–178"
          },
          {
            "source": "ds-handbook",
            "locator": "Chapter 4, PDF pp. 122–143; chapter 6, PDF pp. 208–213"
          }
        ]
      }
    ]
  },
  {
    "title": "Deliver and improve",
    "description": "Use evidence to explain a small system and its next step.",
    "lessons": [
      {
        "id": "ds-assemble-pilot",
        "title": "Assemble the pilot from your decisions",
        "minutes": 10,
        "description": "Connect the charter, foundations, contracts, and guidance in one realistic task.",
        "sections": [
          {
            "title": "Gather the work you already made",
            "body": "You now have a charter, an inventory, foundations, two contracts, inclusion checks, guidance, and an operating plan. The capstone connects those pieces. Use the browse → reserve → result flow. Work on paper, in a design tool, or in code; explain which behaviors are represented and which are implemented."
          },
          {
            "title": "Make a complete path visible",
            "body": "Show workshop details, required information, an action, pending, a failure with preserved input, retry, and confirmation after success. Include one Manage booking use to test your shared boundary. Use realistic content and clear labels. A polished success screen without a recoverable failure path is an incomplete demonstration of your contract."
          },
          {
            "title": "Trace each important choice",
            "body": "For one control, follow purpose → principle → pattern → component → token → rendered state. Not every decision needs every layer. The point is to show how a choice is justified and where a change would travel. If your layers disagree, revise them rather than hiding the conflict in the final presentation."
          },
          {
            "title": "Keep the scope credible",
            "body": "Do not create a huge component library to make the project look professional. Two well-explained contracts and one tested flow can show substantial judgment. Record what is intentionally outside the pilot and what new evidence would justify expanding it. This is a learning project, not a claim that an entire production system is finished."
          }
        ],
        "takeaway": "A useful pilot demonstrates connected decisions in a complete, bounded task.",
        "practice": "Allow 20 minutes. In Delivery, link or describe the flow and its states. Trace one decision through the artifacts and identify one inconsistency to fix. Mark simulated behavior clearly.",
        "questions": [
          {
            "prompt": "A capstone shows thirty default components and no task. What would most improve the evidence?",
            "options": [
              "Add thirty more components.",
              "Assemble a bounded flow with important states and explain its decisions.",
              "Remove all written rationale."
            ],
            "answer": 1,
            "explanation": "A real task exposes relationships, recovery, and contract fit. Component volume alone does not show that the system supports a product need."
          },
          {
            "prompt": "The design prototype simulates success after a click. How should it be described?",
            "options": [
              "As production proof that bookings are safely stored.",
              "As a validated backend implementation.",
              "As a simulation of intended feedback, with implementation and request checks still needed."
            ],
            "answer": 2,
            "explanation": "A prototype can communicate intent without implementing real persistence or request logic. State its fidelity and limits."
          }
        ],
        "flashcard": {
          "front": "What should a small pilot demonstrate?",
          "back": "A complete task with important states, clear reuse boundaries, connected decisions, and honest limits about scope and implementation."
        },
        "reading": [
          {
            "source": "ds-handbook",
            "locator": "Chapter 4, PDF pp. 122–130"
          },
          {
            "source": "ds-kholmatova",
            "locator": "Chapters 8 and 10, PDF pp. 185–212 and 244–261"
          }
        ]
      },
      {
        "id": "ds-evaluate-pilot",
        "title": "Evaluate, revise, and explain the evidence",
        "minutes": 10,
        "description": "Check both the booking flow and the experience of using the system.",
        "sections": [
          {
            "title": "Evaluate both sides of the system",
            "body": "One question concerns the person booking: can they understand the state and recover? Another concerns the consumer: can a designer find and apply the field guidance? Choose one question on each side. A system is more useful when its parts support the product and its guidance supports the team."
          },
          {
            "title": "Use an honest evidence route",
            "body": "With the guided case, inspect the supplied facts and run your own walkthrough or contract checks where possible. Label these as fictional facts or inspection results. If you involve real people, use appropriate consent and task conditions, avoid private data, and report who participated and where assistance occurred. Do not rename a self-review as user testing."
          },
          {
            "title": "Connect a finding to a revision",
            "body": "Record condition, result, impact, decision, and recheck. For example, if a keyboard inspection finds focus hidden behind a sticky footer, document the affected step and revise the layout or scrolling behavior. Then repeat that path. If the check was only planned, keep the result unfilled rather than writing a plausible success story."
          },
          {
            "title": "Keep coverage visible",
            "body": "Say which inputs, appearances, content conditions, and states were checked. Record remaining risks and the next test. A limited check can still be valuable when its scope is clear. Broad claims based on narrow evidence make it harder for a future teammate to know what still needs attention."
          }
        ],
        "takeaway": "Evaluation is useful when the evidence is accurately labeled and leads to a revision and an appropriate recheck.",
        "practice": "Allow 20 minutes. Add two evaluation questions, methods, results or planned checks, one revision, and coverage limits to Delivery. Include a system-consumption task and a product task.",
        "questions": [
          {
            "prompt": "You inspect the guided case without participants. Which report is accurate?",
            "options": [
              "Users validated the design.",
              "The interface achieved a universal success rate.",
              "The walkthrough found or predicted specific issues under stated conditions; participant evidence is absent."
            ],
            "answer": 2,
            "explanation": "Inspection is a legitimate method with its own limits. It cannot establish results from participants who were not involved."
          },
          {
            "prompt": "A documentation task reveals that a colleague chooses an unsupported variant. What should be reviewed?",
            "options": [
              "The variant guidance, status, defaults, and findability, followed by a relevant recheck.",
              "Only the colleague’s ability to memorize names.",
              "Only the product’s booking API."
            ],
            "answer": 0,
            "explanation": "The task exposes a system-consumption problem. Review what guided the choice before assuming it is solely a user mistake."
          }
        ],
        "flashcard": {
          "front": "What distinguishes a useful evaluation record from a success story?",
          "back": "It names the question, method, conditions, evidence source, actual result, revision, recheck, and limits, including unperformed work."
        },
        "reading": [
          {
            "source": "ds-handbook",
            "locator": "Chapter 3, PDF pp. 96–104; chapter 4, PDF pp. 124–143"
          },
          {
            "source": "ds-kholmatova",
            "locator": "Chapter 10, PDF pp. 250–261"
          }
        ]
      },
      {
        "id": "ds-migration-plan",
        "title": "Plan the change after the pilot",
        "minutes": 10,
        "description": "Move from a useful experiment to a supported version without losing people.",
        "sections": [
          {
            "title": "List who and what will change",
            "body": "Inventory the pilot’s consumers, current versions, design references, and product paths. A rename may affect documentation, design properties, code inputs, tests, and training examples. Ask who owns each change. A migration plan is a practical route through those dependencies."
          },
          {
            "title": "Choose a manageable sequence",
            "body": "For Common Ground, update the pilot flow first, verify the affected states, then move the selected Manage use. Keep an explicit supported fallback while the change is checked. Define what would stop the rollout, who decides, and how to restore a supported state. Avoid inventing a rollback that cannot undo data already changed."
          },
          {
            "title": "Explain what stays local",
            "body": "A new domain need may remain a local pattern with a shared Button and field underneath it. State why it is local, who maintains it, and when to revisit. Removing every exception is not a useful migration goal if those differences reflect legitimate tasks. Make the boundary visible rather than hiding one-off behavior in a universal component."
          },
          {
            "title": "Plan maintenance before expansion",
            "body": "Choose a support route, review rhythm, and one or two next improvements from the evidence. Include time for documentation and defect fixes. More components can wait if adoption is blocked or the current contracts are unstable. A system grows sustainably when its supported surface matches the team’s ability to care for it."
          }
        ],
        "takeaway": "A migration plan names affected consumers, a staged path, verification, fallback, and maintenance capacity.",
        "practice": "Allow 15 minutes. Add a staged migration and 30-day maintenance plan to Delivery. Include owners, pause conditions, supported fallback, one local exception, and the next evidence-based improvement.",
        "questions": [
          {
            "prompt": "A team renames a shared input. Which migration note is most useful?",
            "options": [
              "“We improved consistency.”",
              "Old-to-new mapping, affected uses, behavior differences, verification, owner, and timing.",
              "A screenshot of the new logo."
            ],
            "answer": 1,
            "explanation": "Consumers need to know how their work changes and how to verify it. A broad announcement does not provide that route."
          },
          {
            "prompt": "A cancellation sends an irreversible notification. Can rollback undo everything?",
            "options": [
              "Yes, restoring old UI removes the notification from recipients.",
              "Yes, if a token is reverted.",
              "No; distinguish restoring software from undoing external effects and plan accordingly."
            ],
            "answer": 2,
            "explanation": "A software rollback may restore an implementation while leaving real-world effects in place. The recovery plan must reflect those limits."
          }
        ],
        "flashcard": {
          "front": "Why plan maintenance before expanding a system?",
          "back": "Every supported part creates ongoing responsibilities. Expansion without capacity can reduce trust and make existing consumers harder to support."
        },
        "reading": [
          {
            "source": "ds-handbook",
            "locator": "Chapter 3, PDF pp. 104–109; chapter 4, PDF pp. 144–163"
          },
          {
            "source": "ds-kholmatova",
            "locator": "Chapter 7, PDF pp. 175–184; chapter 10, PDF pp. 274–285"
          }
        ]
      },
      {
        "id": "ds-explain-transfer",
        "title": "Explain your system and transfer the judgment",
        "minutes": 10,
        "description": "Show your reasoning, review your evidence, and choose what to learn next.",
        "sections": [
          {
            "title": "Tell the decision story",
            "body": "Present the problem, context, scope, alternatives, choice, evidence, revision, and next step. Show the artifacts that support the story. An honest account of a small useful change is more informative than a broad claim to have solved consistency across an organization. Make it easy for a reviewer to see what you actually did."
          },
          {
            "title": "Use the rubric as a conversation",
            "body": "Review purpose and scope; pattern judgment; foundations and contracts; inclusion and evaluation; documentation and collaboration; sustainable change. Rate each 0 missing, 1 stated, 2 supported by an artifact, or 3 supported with reasoning and limits. These ratings guide self-review. Independent assessment needs a reviewer, and a checklist alone cannot certify professional competence."
          },
          {
            "title": "Try a new situation",
            "body": "A third team asks for one universal card covering workshop previews, receipts, and emergency notices. Inspect content, actions, urgency, state, access, and ownership. You may share text, spacing, or action parts while preserving distinct compositions. Explain what evidence would support a broader component. A lower component count is not automatically a better system."
          },
          {
            "title": "Keep a learning loop",
            "body": "Revisit an earlier flashcard without notes, explain a principle to a colleague, and apply it to a new decision. Advanced tooling and AI can generate useful drafts, but review contracts, dependencies, behavior, and evidence before adopting them. Choose one next skill from a real gap: implementation, accessibility evaluation, token pipelines, or operating at larger scale."
          }
        ],
        "takeaway": "Design-system expertise is the ability to explain and improve shared decisions under real constraints.",
        "practice": "Allow 20 minutes. Finish Delivery with a decision memo and the universal-card transfer response. Rate the six rubric dimensions, identify one weak artifact, revise it, and name your next learning goal.",
        "questions": [
          {
            "prompt": "What best demonstrates transferable design-system judgment?",
            "options": [
              "A reasoned reuse boundary on a new task, supported by requirements and limits.",
              "Reciting every component name.",
              "Choosing the smallest possible component count."
            ],
            "answer": 0,
            "explanation": "Transfer requires applying the reasoning beyond the teaching example. Naming and counts can support the work but do not replace requirement-based judgment."
          },
          {
            "prompt": "An AI tool generates an impressive component library. What should happen before supporting it?",
            "options": [
              "Publish immediately because the examples look polished.",
              "Review task fit, contracts, access, dependencies, implementation, and maintenance responsibilities.",
              "Assume generation removed the need for documentation."
            ],
            "answer": 1,
            "explanation": "Generation can produce a starting artifact. The team still owns the product decisions, verification, adoption, and ongoing support."
          }
        ],
        "flashcard": {
          "front": "What should a strong design-system case study make visible?",
          "back": "The problem, scope, alternatives, decisions, evidence, revisions, limits, ownership, and next learning step, supported by actual artifacts."
        },
        "reading": [
          {
            "source": "ds-kholmatova",
            "locator": "Chapter 6, PDF pp. 135–166; conclusion, PDF pp. 286–289"
          },
          {
            "source": "ds-handbook",
            "locator": "Chapters 5–6, PDF pp. 166–217; distinguish future proposals from proven practice"
          }
        ]
      }
    ]
  }
] satisfies readonly CourseModule[];
