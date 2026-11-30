import type { CourseModule } from "../catalog";

/** Original teaching cases; reading locators refer to the supplied PDF pages. */
export const foundationsModules = [
  {
    "title": "Understand the system",
    "description": "Choose a useful shared problem before making a library.",
    "lessons": [
      {
        "id": "ds-system-purpose",
        "title": "See the system behind the screens",
        "minutes": 10,
        "description": "Separate a useful design system from a collection of reusable UI.",
        "sections": [
          {
            "title": "Start with two everyday actions",
            "body": "Imagine reserving a community workshop and cancelling that reservation later. Both screens use a blue rectangle. That resemblance does not tell us whether the actions should have the same label, emphasis, or safeguards. A design system helps a team make and share those decisions, along with the parts used to build the interface."
          },
          {
            "title": "Connect parts with practices",
            "body": "A component is a reusable interface part, such as a button or text field. A pattern describes a recurring solution to a problem, such as correcting a failed form submission. Shared practices explain who can change these things, how changes are checked, and how others learn about them. Parts become useful when people can find, understand, and maintain them."
          },
          {
            "title": "Know what each artifact can do",
            "body": "A style guide explains visual and writing choices. A design-tool library helps people compose designs. A code library provides implementations. Documentation connects these artifacts with guidance. Teams use these names differently, so agree on your own meanings. A polished library can still belong to a struggling system if nobody maintains it or trusts its guidance."
          },
          {
            "title": "Build a small system through this course",
            "body": "Our fictional service, Common Ground, lets people book community workshops. You will improve a small booking flow rather than redesign the whole service. Read two lessons at a time, answer the questions, and add one small output to your project each module. Use the study plan for the eight-week rhythm. No coding or paid design tool is required."
          }
        ],
        "takeaway": "A system connects reusable parts, shared decisions, and the practices that keep them useful.",
        "practice": "Allow 10 minutes outside the lesson. In your Charter note, name one repeated decision in Common Ground or your own product. List the artifact that captures it and who would maintain it.",
        "questions": [
          {
            "prompt": "A team has a beautiful button library, but nobody knows which version is supported. What is the most useful next step?",
            "options": [
              "Add another button shape.",
              "Clarify ownership, supported versions, and how teams get updates.",
              "Ask each team to maintain a private copy."
            ],
            "answer": 1,
            "explanation": "The missing piece is a shared maintenance practice. More shapes do not explain support, and private copies can drift without a coordination plan."
          },
          {
            "prompt": "Two screens use identical cards, but one confirms a payment and the other previews an event. What should you inspect before merging their patterns?",
            "options": [
              "Only their corner radius.",
              "Whether both fit the same screenshot dimensions.",
              "Their purpose, information, actions, and states."
            ],
            "answer": 2,
            "explanation": "Visual similarity is a starting clue. Purpose and behavior tell you whether a shared structure fits, or whether only smaller parts should be reused."
          }
        ],
        "flashcard": {
          "front": "What makes a library part of a working design system?",
          "back": "Shared purpose, usage guidance, ownership, and a process for maintaining the parts, alongside the library itself."
        },
        "reading": [
          {
            "source": "ds-kholmatova",
            "locator": "Chapter 1, PDF pp. 19–46"
          },
          {
            "source": "ds-handbook",
            "locator": "Chapter 1, PDF pp. 4–23"
          }
        ]
      },
      {
        "id": "ds-system-users",
        "title": "Meet the people using your system",
        "minutes": 10,
        "description": "Understand both the product audience and the teams building for them.",
        "sections": [
          {
            "title": "There are two connected audiences",
            "body": "A person booking pottery needs a clear, dependable flow. A designer building that flow needs to find the right pattern. An engineer needs to know its behavior and supported API. Content and accessibility reviewers need enough context to judge it. The system serves these colleagues so they can serve the people using the product."
          },
          {
            "title": "Watch one real task",
            "body": "Instead of asking whether colleagues want a design system, ask them to show the last time they built a form. Where did they look? What did they copy? Which decisions caused uncertainty? Follow the task from choosing a design part to checking the implementation. Friction often sits between tools and responsibilities."
          },
          {
            "title": "Turn complaints into needs",
            "body": "“The library is confusing” is worth investigating. A more usable finding is: a new designer cannot tell whether Email field or Contact field is current. A response might be one documented name, status, and example. Do not assume a new documentation site solves a problem caused by unclear ownership or incompatible implementations."
          },
          {
            "title": "Work within the case constraints",
            "body": "Common Ground has one designer, one engineer, a product lead, and a short content review. Its two product areas are Browse and Manage bookings. These are fictional facts, not research findings. Plan conversations and responsibilities for this small team. If using your own product, separate what colleagues actually showed you from what you predict they need."
          }
        ],
        "takeaway": "Research the work of system users while keeping the product audience in view.",
        "practice": "Allow 10 minutes. Add two system-user tasks and one unanswered question to Charter. For the guided case, label these as predictions; for your product, record what you actually observed.",
        "questions": [
          {
            "prompt": "An engineer keeps copying an old field because they cannot find the supported one. Which investigation fits?",
            "options": [
              "Watch how they search, choose, and integrate a field.",
              "Ask them to remember every component name.",
              "Count the colors in the design file."
            ],
            "answer": 0,
            "explanation": "Following the actual workflow can expose findability, trust, or integration barriers. Memorization and palette counts do not explain why the old field is chosen."
          },
          {
            "prompt": "A system team reduces assembly time, but the booking flow still loses entered data on failure. What does this show?",
            "options": [
              "Faster assembly proves the system is successful.",
              "Team efficiency and product usability need separate checks.",
              "Reusable fields should never handle error states."
            ],
            "answer": 1,
            "explanation": "System users and product users have connected but distinct needs. Efficiency is useful, but it does not establish that the assembled flow supports recovery."
          }
        ],
        "flashcard": {
          "front": "Who are the users of a design system?",
          "back": "The colleagues who choose, build, review, and maintain product UI. Their work must ultimately support the people using that product."
        },
        "reading": [
          {
            "source": "ds-handbook",
            "locator": "Chapter 2, PDF pp. 25–38"
          },
          {
            "source": "ds-kholmatova",
            "locator": "Chapter 7, PDF pp. 167–184"
          }
        ]
      },
      {
        "id": "ds-useful-principles",
        "title": "Write principles that help you choose",
        "minutes": 10,
        "description": "Turn broad values into a practical way to resolve a tradeoff.",
        "sections": [
          {
            "title": "A principle needs a decision",
            "body": "“Be consistent” sounds helpful until two reasonable choices conflict. Common Ground might choose “Show the booking state before offering the next action.” During a slow reservation request, this points toward honest pending feedback before a confirmation message. It gives a reviewer something concrete to question."
          },
          {
            "title": "Explain the reason and the tradeoff",
            "body": "Write the principle, who it helps, one example, and a boundary. Showing state helps people avoid acting on a booking that has not succeeded. It may take more space than a bare spinner. It does not mean every background task needs a large banner. A principle should guide judgment rather than remove it."
          },
          {
            "title": "Try it on different screens",
            "body": "Apply the same principle to Reserve and Cancel booking. Both need honest feedback about what happened. Cancellation may also need a consequence explanation or confirmation, depending on reversibility and risk. Shared intent does not require identical screens. If a principle cannot distinguish any choices, make it more specific."
          },
          {
            "title": "Keep the set small enough to use",
            "body": "Choose a few principles from actual product needs and team tensions. Ask a designer, engineer, and content reviewer to apply them to one disputed example. Discuss differences and revise the wording. Principles can evolve as the product changes; document a useful example rather than presenting them as timeless slogans."
          }
        ],
        "takeaway": "A useful principle explains a choice, its reason, and where the advice stops.",
        "practice": "Allow 10 minutes. Add two principles to Charter. For each, write a decision it changes, a reason, and a situation where it needs qualification.",
        "questions": [
          {
            "prompt": "Which principle gives Common Ground the clearest guidance?",
            "options": [
              "Make the service delightful.",
              "Always use the same layout.",
              "Show whether a reservation is pending or confirmed before suggesting the next step."
            ],
            "answer": 2,
            "explanation": "The third statement connects a specific need to a decision. Delight is broad; identical layouts can hide important differences in task and state."
          },
          {
            "prompt": "A principle favors short messages, but a cancellation has an important consequence. What should the team do?",
            "options": [
              "Explain the consequence clearly and record why the extra detail is needed.",
              "Remove the consequence to keep every message short.",
              "Stop using principles altogether."
            ],
            "answer": 0,
            "explanation": "Principles help resolve tradeoffs. Brevity should support understanding; it should not remove information needed for a consequential decision."
          }
        ],
        "flashcard": {
          "front": "How can you test whether a principle is useful?",
          "back": "Apply it to competing design choices. It should guide a reasoned choice and leave room to explain exceptions."
        },
        "reading": [
          {
            "source": "ds-kholmatova",
            "locator": "Chapter 2, PDF pp. 47–63"
          },
          {
            "source": "ds-handbook",
            "locator": "Chapter 5, PDF pp. 166–181"
          }
        ]
      },
      {
        "id": "ds-scope-pilot",
        "title": "Choose a small, worthwhile pilot",
        "minutes": 10,
        "description": "Bound the work so the team can build, use, and learn from it.",
        "sections": [
          {
            "title": "Pick a real slice of work",
            "body": "A pilot is a limited first use of the system in a product task. For Common Ground, choose browse a workshop, enter booking details, submit, and understand the result. Use a booking-management screen to check whether a proposed shared part also works elsewhere. This creates a real reason to decide what belongs in the system."
          },
          {
            "title": "Choose for learning and feasibility",
            "body": "Look for recurring parts, meaningful user value, a team willing to try the work, and manageable technical constraints. An obscure screen may be easy but teach little. A complete checkout replacement may matter but exceed your capacity. Record why your chosen slice offers a useful balance."
          },
          {
            "title": "Consider adopting before building",
            "body": "An existing system may already provide dependable controls and guidance. Compare fit for your tasks, accessibility support, platform, brand, licensing, customization, and maintenance. You can adopt foundations and add a few domain patterns. Building everything yourself creates responsibilities that continue after the first release."
          },
          {
            "title": "Write an explicit boundary",
            "body": "For this course, aim for two component contracts and one flow, supported by a small set of foundations. The number is a teaching limit, not an industry rule. State what is outside the pilot, who can decide changes, and what would count as useful learning. A pilot is permission to learn within a boundary, not proof of broad readiness."
          }
        ],
        "takeaway": "Choose a pilot that matters, fits the available team, and can reveal the next decision.",
        "practice": "Allow 15 minutes. Finish Charter with the pilot flow, two candidate shared parts, non-goals, owner, and one success measure. Experienced route: compare adopting, extending, and building before choosing.",
        "questions": [
          {
            "prompt": "Which pilot best fits the supplied four-week, small-team case?",
            "options": [
              "Replace every screen and build a full multi-brand platform.",
              "Improve one booking flow with two shared parts and a transfer check.",
              "Create only a gallery of imagined components."
            ],
            "answer": 1,
            "explanation": "A bounded real flow can expose integration and use problems within the available capacity. A full replacement exceeds scope; a gallery misses product use."
          },
          {
            "prompt": "An existing library meets most needs. What is the best next move?",
            "options": [
              "Reject it because it was not made by your team.",
              "Assume it guarantees accessibility in your product.",
              "Evaluate fit and maintenance, then pilot adoption or extension."
            ],
            "answer": 2,
            "explanation": "Reuse can reduce work, but the team still needs to understand fit, obligations, and integration. Existing components do not remove product-level checks."
          }
        ],
        "flashcard": {
          "front": "What makes a useful design-system pilot?",
          "back": "A bounded real task with shared needs, willing collaborators, feasible delivery, and explicit learning or success criteria."
        },
        "reading": [
          {
            "source": "ds-handbook",
            "locator": "Chapter 4, PDF pp. 122–136"
          },
          {
            "source": "ds-kholmatova",
            "locator": "Chapter 7, PDF pp. 167–184"
          }
        ]
      }
    ]
  },
  {
    "title": "Audit and find patterns",
    "description": "Look for shared purpose, meaningful differences, and clear names.",
    "lessons": [
      {
        "id": "ds-purpose-inventory",
        "title": "Make an inventory with a purpose",
        "minutes": 10,
        "description": "Record enough context to judge reuse instead of collecting screenshots alone.",
        "sections": [
          {
            "title": "Give the inventory a question",
            "body": "An interface inventory is a structured record of what already exists. Start with a question: where do booking forms ask for the same information, and where do their behaviors disagree? This focuses the work. A complete screenshot wall can be useful, but a bounded question helps a small team act sooner."
          },
          {
            "title": "Capture context with appearance",
            "body": "For each example record its location, purpose, label, states, content needs, implementation if known, and owner. Add a screenshot or sketch if useful. Include loading, empty, error, and success states relevant to the task. A screenshot of an untouched field cannot reveal whether a failed submit loses entered values."
          },
          {
            "title": "Separate facts from judgments",
            "body": "“Browse says Email; Manage says Contact” is a supplied case fact. “People will misunderstand Contact” is a prediction until investigated. “Use Email in both contexts” is a proposal that needs a requirement check: does Contact mean email in both? Keeping these categories distinct prevents an audit from turning guesses into evidence."
          },
          {
            "title": "End with a decision queue",
            "body": "Mark items keep, merge, investigate, or keep separate, with reasons. Prioritize by user harm, recurrence, and effort rather than by the number of visual differences. Revisit the inventory after the pilot. It is a working tool for decisions, not a permanent record that becomes accurate merely because it is detailed."
          }
        ],
        "takeaway": "An inventory becomes useful when each example includes its task, behavior, and a decision to investigate.",
        "practice": "Allow 15 minutes. In Inventory, create six records from the case or your product. Include purpose, state, wording, owner, and evidence label. Identify one question the screenshots cannot answer.",
        "questions": [
          {
            "prompt": "What is missing from a wall of screenshots of default text fields?",
            "options": [
              "More decorative frames.",
              "A more colorful category legend.",
              "The task context and behavior in important states."
            ],
            "answer": 2,
            "explanation": "The screenshots can reveal visual differences but do not explain requirements, failure behavior, or why each field exists."
          },
          {
            "prompt": "You record that a form loses values after failure. Which item should have priority over a minor radius mismatch?",
            "options": [
              "Preserving values and supporting recovery.",
              "Standardizing the screenshot size.",
              "Renaming every layer before reviewing behavior."
            ],
            "answer": 0,
            "explanation": "Lost work can block or burden a real task. Visual consistency matters, but severity and consequences should guide priority."
          }
        ],
        "flashcard": {
          "front": "Which context should travel with an inventory screenshot?",
          "back": "Purpose, location, content, state, behavior, ownership, and an evidence label so the team can judge what should change."
        },
        "reading": [
          {
            "source": "ds-kholmatova",
            "locator": "Chapters 3 and 8, PDF pp. 71–74 and 185–201"
          },
          {
            "source": "ds-handbook",
            "locator": "Chapter 2, PDF pp. 35–40"
          }
        ]
      },
      {
        "id": "ds-functional-patterns",
        "title": "Group patterns by what they help people do",
        "minutes": 10,
        "description": "Use behavior to decide which things belong together.",
        "sections": [
          {
            "title": "Begin with a verb",
            "body": "Functional patterns support actions and outcomes: choose a workshop, enter contact details, review a request, recover from failure. Group examples by these jobs before grouping by rectangles and colors. Different-looking controls may serve the same job; similar-looking controls may carry very different consequences."
          },
          {
            "title": "Separate a part from a solution",
            "body": "A Button is a reusable control. A cancellation pattern can include explanatory text, a consequence summary, actions, feedback, and recovery. Reusing the Button does not mean cancellation and reservation become the same pattern. This distinction keeps a basic control flexible without stripping meaning from the larger interaction."
          },
          {
            "title": "Use the case to test a merger",
            "body": "Reserve starts a new request. Cancel booking changes an existing booking. Both might use the same activation behavior, sizing rules, and focus treatment. Their emphasis, intent, wording, and confirmation policy can differ. Preserve those distinctions even if the shared implementation is small."
          },
          {
            "title": "Allow a specific pattern to stay specific",
            "body": "A workshop availability chooser may need domain rules that a general date field does not. Start with a clear local name and explain its boundary. Broaden the abstraction when more needs justify it. A universal component with many exceptions can cost more to understand and maintain than two well-defined parts."
          }
        ],
        "takeaway": "Share the behavior that fits, and preserve differences that matter to the task.",
        "practice": "Allow 10 minutes. In Inventory, propose one merger and one separation. State the shared behavior and the requirement that prevents further merging.",
        "questions": [
          {
            "prompt": "Reserve and Cancel booking use the same shape. Which decision is most defensible?",
            "options": [
              "Give them identical consequences because the shapes match.",
              "Consider a shared Button while specifying different intent and product behavior.",
              "Duplicate all button code to guarantee task clarity."
            ],
            "answer": 1,
            "explanation": "A common control can support consistent activation and focus. The product pattern must still distinguish the action and its consequences; full duplication is not automatically necessary."
          },
          {
            "prompt": "A component needs twelve unrelated exceptions to serve three domains. What should you inspect?",
            "options": [
              "Whether every exception can be hidden in a smaller font.",
              "Whether all teams can be forced into the first domain.",
              "Whether smaller shared parts and specific compositions give clearer boundaries."
            ],
            "answer": 2,
            "explanation": "The exceptions may signal an abstraction that is too broad. Inspect actual requirements before splitting or expanding it."
          }
        ],
        "flashcard": {
          "front": "Why group an inventory by behavior?",
          "back": "Behavior connects parts to needs, revealing useful reuse and important differences that visual grouping alone can miss."
        },
        "reading": [
          {
            "source": "ds-kholmatova",
            "locator": "Chapters 3 and 8, PDF pp. 64–82 and 185–212"
          }
        ]
      },
      {
        "id": "ds-perceptual-patterns",
        "title": "Find the meaning behind visual choices",
        "minutes": 10,
        "description": "Connect color, density, type, and motion with a coherent product feel.",
        "sections": [
          {
            "title": "A functional tool still feels like something",
            "body": "A booking service can feel calm and dependable or crowded and uncertain. Perceptual patterns are repeated choices that shape that impression: hierarchy, spacing, color, typography, imagery, and motion. The effect comes from relationships among them, not from a single attractive swatch."
          },
          {
            "title": "Audit roles as well as values",
            "body": "Record where a color appears, what it means, what it sits beside, and the intended effect. In Common Ground, blue appears on Reserve and Cancel booking. The problem is not simply that blue repeats. The question is whether emphasis and wording communicate the actions and their consequences consistently."
          },
          {
            "title": "Choose a useful visual direction",
            "body": "For this case, try “clear, welcoming, dependable.” Translate each word into observable choices: readable details, understandable actions, and stable feedback. Compare a workshop detail and a failure state. If the failure message sounds playful while someone is unsure about a booking, revise the tone even if the brand is friendly."
          },
          {
            "title": "Keep meaning as you simplify",
            "body": "Removing near-identical values can reduce maintenance. Yet a small palette can still confuse people if one role changes meaning across screens. Conversely, more than one shade can serve a legitimate hierarchy or theme need. Document the roles and test combinations before deciding how many values the system needs."
          }
        ],
        "takeaway": "Visual consistency depends on coherent meaning and relationships, as well as repeated values.",
        "practice": "Allow 10 minutes. Add three visual or writing roles to Inventory, including context, intended feel, and a possible conflict. Explain one simplification that preserves meaning.",
        "questions": [
          {
            "prompt": "A team reduces twenty blues to three, but blue still means a link on one screen and an unrelated warning on another. What remains?",
            "options": [
              "A conflict in meaning and usage.",
              "A guarantee that the design language is coherent.",
              "A reason to remove all color from the product."
            ],
            "answer": 0,
            "explanation": "Fewer values can simplify maintenance, but consistent roles and understandable cues still need decisions and testing."
          },
          {
            "prompt": "Which is the strongest evidence that a calm brand direction is usable?",
            "options": [
              "A mood board alone.",
              "A realistic flow showing readable hierarchy, clear feedback, and suitable tone.",
              "A rule that every message must sound cheerful."
            ],
            "answer": 1,
            "explanation": "A realistic flow exposes how choices work together during a task. A mood board explores direction but cannot establish behavior or clarity."
          }
        ],
        "flashcard": {
          "front": "What is a perceptual pattern?",
          "back": "A repeated choice in color, type, spacing, motion, imagery, or language that shapes how a product is perceived."
        },
        "reading": [
          {
            "source": "ds-kholmatova",
            "locator": "Chapters 4 and 9, PDF pp. 83–107 and 213–243"
          },
          {
            "source": "ds-handbook",
            "locator": "Chapter 5, PDF pp. 178–185"
          }
        ]
      },
      {
        "id": "ds-shared-names",
        "title": "Choose names that help people find and use things",
        "minutes": 10,
        "description": "Make the vocabulary useful across design, code, and content.",
        "sections": [
          {
            "title": "Names carry an instruction",
            "body": "“Blue box” describes appearance. “Booking summary” describes purpose. If the color changes, the second name still helps a colleague choose the right part. A name can also set a boundary: Workshop availability chooser signals a more specific job than Select."
          },
          {
            "title": "Compare vocabulary across disciplines",
            "body": "List the design name, code name, documentation name, and product wording for one pattern. Exact spelling may differ by tool, but the relationship should be clear. If a designer says Contact field and an engineer says EmailInput, discuss whether they mean the same requirement rather than silently keeping both names."
          },
          {
            "title": "Try a small naming conversation",
            "body": "Show two examples and ask a designer, engineer, and content reviewer what they would search for. Agree on a primary name, a short definition, and a useful alias if needed. Capture examples and non-examples. Shared understanding grows through these discussions; renaming layers in isolation is only a small part of the work."
          },
          {
            "title": "Keep a route from old names",
            "body": "When a name changes, explain why, map the old name to the new one, and preserve findability during migration. Avoid changing public names merely for elegance when the benefit is small. A glossary is useful when it connects to actual choices and is maintained alongside the library."
          }
        ],
        "takeaway": "A good name describes purpose, fits shared vocabulary, and makes the boundary easier to understand.",
        "practice": "Allow 10 minutes. Finish Inventory with three agreed names, definitions, and old-name mappings. Experienced route: resolve a case where two teams use one name for different behaviors.",
        "questions": [
          {
            "prompt": "A part is called LargeGreenBox, but it summarizes a reservation in several themes. Which name is more useful?",
            "options": [
              "Booking summary.",
              "Green box version two.",
              "The component near the bottom."
            ],
            "answer": 0,
            "explanation": "Purpose remains useful across themes and placements. A visual name can become misleading when those details change."
          },
          {
            "prompt": "The design and code names differ. What should the team do first?",
            "options": [
              "Rename code immediately without checking usage.",
              "Ignore the difference because tools are separate.",
              "Check whether the names refer to the same purpose and contract, then document the mapping."
            ],
            "answer": 2,
            "explanation": "Different naming conventions can coexist if the mapping is clear. A requirement mismatch needs discussion before a rename or merger."
          }
        ],
        "flashcard": {
          "front": "What should accompany a shared pattern name?",
          "back": "A purpose, boundary, example, useful search aliases, and a clear mapping between design, code, and documentation."
        },
        "reading": [
          {
            "source": "ds-kholmatova",
            "locator": "Chapter 5, PDF pp. 108–134; chapter 8, PDF pp. 202–205"
          }
        ]
      }
    ]
  }
] satisfies readonly CourseModule[];
