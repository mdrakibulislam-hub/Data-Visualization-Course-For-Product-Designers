import type { CourseModule } from "../catalog";

/** Original teaching cases; reading locators refer to the supplied PDF pages. */
export const deliveryModules = [
  {
    "title": "Make the flow inclusive",
    "description": "Check how the assembled experience works across conditions.",
    "lessons": [
      {
        "id": "ds-keyboard-focus",
        "title": "Specify keyboard and focus behavior",
        "minutes": 10,
        "description": "Make the interaction understandable without relying on a pointer.",
        "sections": [
          {
            "title": "Follow the whole task",
            "body": "Try reaching a workshop, entering details, reserving, correcting an error, and reading confirmation using a keyboard. Can you tell where focus is? Does the order follow the task? Can you leave every control? A keyboard pass can reveal barriers hidden in a default-state image."
          },
          {
            "title": "Prefer familiar foundations",
            "body": "On the web, native buttons and form fields provide useful semantics and behavior. A custom element styled to look like a button does not gain those automatically. Custom widgets need an appropriate interaction pattern, roles, names, states, and implementation. The ARIA Authoring Practices Guide is a reference for those decisions, not a substitute for testing."
          },
          {
            "title": "Plan focus during change",
            "body": "When a dialog opens, people need a sensible starting point, a way to move inside it, and a clear way to close it. On close, focus usually returns to the invoking control or another logical place if that control no longer exists. A non-modal update often needs an announcement rather than an unexpected focus jump."
          },
          {
            "title": "Document responsibility",
            "body": "The shared control may own visible focus styling and activation behavior. The product flow owns where focus goes after a route change or submission result. Test those boundaries together. Keep focus visible and avoid obscuring it behind sticky UI. A single keyboard walkthrough is evidence of that check, not proof of complete accessibility."
          }
        ],
        "takeaway": "Focus and keyboard behavior belong in the contract and must also work across the assembled task.",
        "practice": "Allow 15 minutes. In Inclusion, document a keyboard path, expected focus at each important change, and one check you could perform. Label unperformed checks as planned.",
        "questions": [
          {
            "prompt": "A custom rectangle responds to mouse clicks but has no keyboard behavior. What is the best starting point?",
            "options": [
              "Add a more visible shadow.",
              "Use a suitable native button, or implement the full required semantics and interaction.",
              "Write “click here” inside it."
            ],
            "answer": 1,
            "explanation": "Visual appearance does not provide keyboard or assistive-technology behavior. A native control often supplies a dependable foundation."
          },
          {
            "prompt": "An inline booking status updates while the person is entering details. What should guide focus behavior?",
            "options": [
              "Move focus on every message so nothing is missed.",
              "Never expose the update to assistive technology.",
              "Choose an appropriate announcement and avoid unnecessary disruption to the current task."
            ],
            "answer": 2,
            "explanation": "Status communication and focus movement have different effects. A non-modal update often needs an announcement while the person keeps their place."
          }
        ],
        "flashcard": {
          "front": "Which focus responsibilities often belong to the product flow?",
          "back": "Logical movement after navigation, dialogs, submission, and recovery, coordinated with each component’s focus and keyboard contract."
        },
        "reading": [
          {
            "source": "ds-handbook",
            "locator": "Chapter 3, PDF pp. 91–100"
          },
          {
            "source": "ds-apg",
            "locator": "Developing a keyboard interface; relevant dialog and button patterns"
          },
          {
            "source": "ds-wcag",
            "locator": "Criteria 2.1.1, 2.4.7, and 2.4.11"
          }
        ]
      },
      {
        "id": "ds-perceivable-feedback",
        "title": "Make status and errors understandable",
        "minutes": 10,
        "description": "Combine clear language, visible cues, and programmatic relationships.",
        "sections": [
          {
            "title": "Say what needs attention",
            "body": "“Invalid input” leaves the person guessing. “Enter an email address in the form name@example.com” points to a correction when the format is the issue. A useful error names the problem without blaming the person and describes the next step. Do not claim a format error when the service itself is unavailable."
          },
          {
            "title": "Connect the message to its target",
            "body": "A nearby error message helps sighted readers, but the implementation also needs a relationship a screen reader can discover. For web fields, labels, descriptions, invalid state, and error references need deliberate implementation. If there is an error summary, make its links take people to the relevant field and preserve their entered values."
          },
          {
            "title": "Check more than text contrast",
            "body": "WCAG 2.2 includes criteria for use of color and non-text contrast as well as text. Some visual information identifying controls and states needs a 3:1 contrast relationship against adjacent colors, with defined exceptions. Inspect actual borders, focus treatments, and state indicators in context instead of assuming every outline has the same requirement."
          },
          {
            "title": "Separate requirements from shortcuts",
            "body": "An automated tool can identify some failures. It cannot tell you whether a recovery instruction is truthful or whether a person understands the consequence of cancelling. Use exact criteria when claiming a specific check, and describe the rest of the review honestly. A passing tool run is a useful result with a limited scope."
          }
        ],
        "takeaway": "Helpful feedback identifies the problem, reaches the right place, and explains an honest next step.",
        "practice": "Allow 10 minutes. Add a field error, a service failure, and a confirmation to Inclusion. Describe visible and programmatic cues, contrast pairs, and how each message reaches the person.",
        "questions": [
          {
            "prompt": "The service is unavailable, but the form says “Enter a valid email.” What should change?",
            "options": [
              "Use a more alarming color for the email field.",
              "Identify the service problem and preserve the entered data.",
              "Keep the message because every failure needs a field error."
            ],
            "answer": 1,
            "explanation": "The person cannot fix a service outage by changing a valid email. Feedback should reflect the cause the system actually knows."
          },
          {
            "prompt": "An automated accessibility check passes. Which report is accurate?",
            "options": [
              "The whole product is fully accessible.",
              "No further review is useful.",
              "The automated checks passed; manual and task-based checks still need their own results."
            ],
            "answer": 2,
            "explanation": "Automation covers only part of the requirements and user experience. State the checked scope and unresolved work rather than extending the result to everything."
          }
        ],
        "flashcard": {
          "front": "What should a useful error message communicate?",
          "back": "The actual problem, the relevant field or action, and an actionable next step, with accessible relationships and preserved work where appropriate."
        },
        "reading": [
          {
            "source": "ds-handbook",
            "locator": "Chapter 3, PDF pp. 91–100"
          },
          {
            "source": "ds-wcag",
            "locator": "Criteria 1.4.1, 1.4.3, 1.4.11, and 3.3.1–3.3.3"
          }
        ]
      },
      {
        "id": "ds-content-stress",
        "title": "Test real content and different conditions",
        "minutes": 10,
        "description": "Make flexibility part of the system rather than an emergency patch.",
        "sections": [
          {
            "title": "Use content that strains the layout",
            "body": "Try the long pottery title, an email address that wraps, no available sessions, several error messages, and a translated label longer than the original. These are deliberate test inputs. Passing with short placeholders tells you little about what the component can support in practice."
          },
          {
            "title": "Treat responsive behavior as a rule",
            "body": "A responsive interface adapts to available space. Document what wraps, stacks, grows, scrolls, or changes arrangement and why. Preserve task information and a logical reading order. WCAG reflow generally checks content at a width equivalent to 320 CSS pixels, with exceptions for content requiring two-dimensional layout. It does not mean every interface element must fit in one unchanging row."
          },
          {
            "title": "Account for language and direction",
            "body": "Longer translations, date and number formats, and right-to-left reading can change relationships. Avoid building meaning into left or right placement alone. Ask which labels are user-facing and translatable, and which names are internal. Record locale assumptions and involve appropriate language expertise for production decisions."
          },
          {
            "title": "Look at touch and motion too",
            "body": "Small targets and crowded neighbors can make an action harder to operate. WCAG 2.2 AA target-size requirements use 24 by 24 CSS pixels or a qualifying spacing/exception condition; meeting that floor does not guarantee comfortable use. Prefer task-appropriate targets and test them. Also verify the reduced-motion and no-animation paths defined earlier."
          }
        ],
        "takeaway": "A reusable part needs an explicit response to content, space, language, and input changes.",
        "practice": "Allow 15 minutes. Add a matrix covering long content, narrow width, enlarged text, a second locale or direction, and reduced motion. Record expected behavior and the result or “not checked” for each.",
        "questions": [
          {
            "prompt": "A long translated label breaks the layout. Which fix supports reuse?",
            "options": [
              "Specify wrapping or a suitable adaptive layout, then test realistic labels.",
              "Require every language to use the English character count.",
              "Hide the label whenever it becomes long."
            ],
            "answer": 0,
            "explanation": "The contract should handle realistic language needs. Restricting or hiding meaning is not a dependable response to translation."
          },
          {
            "prompt": "A control meets a minimum target-size criterion. What can the team conclude?",
            "options": [
              "Every person will operate it comfortably.",
              "That specific criterion may be met under its conditions; task comfort and other requirements still need checks.",
              "Its neighboring controls cannot cause problems."
            ],
            "answer": 1,
            "explanation": "A criterion has a defined scope and exceptions. Meeting it is valuable, but it does not establish the quality of the whole interaction."
          }
        ],
        "flashcard": {
          "front": "What belongs in a content stress test?",
          "back": "Realistic long, empty, error, localized, and enlarged content, tested through the component’s documented responsive and interaction behavior."
        },
        "reading": [
          {
            "source": "ds-kholmatova",
            "locator": "Chapter 3, PDF pp. 75–82; chapter 10, PDF pp. 257–273"
          },
          {
            "source": "ds-wcag",
            "locator": "Criteria 1.4.4, 1.4.10, and 2.5.8"
          }
        ]
      },
      {
        "id": "ds-quality-evidence",
        "title": "Build a useful quality check",
        "minutes": 10,
        "description": "Combine focused tests and describe what their evidence can support.",
        "sections": [
          {
            "title": "Choose the question first",
            "body": "“Does it work?” is too broad. Ask whether pressing Reserve produces the expected pending state, whether keyboard users can correct an email error, or whether another team can find the documented pattern. Different questions need different checks. Pick the smallest useful check that addresses the uncertainty."
          },
          {
            "title": "Use several kinds of evidence",
            "body": "A unit check can test a component rule. An integration check can test parts working together. A visual comparison can reveal an unexpected appearance change. Accessibility tools and manual reviews can expose different barriers. A usability session can show how someone attempts a task. None of these should be reported as all the others."
          },
          {
            "title": "Record a finding clearly",
            "body": "Write the condition, what happened, the expected behavior, impact, and next action. For example: in the supplied fictional failure case, entered details disappear after a failed request; expected behavior is to preserve them for correction or retry. This is a case fact supporting a design exercise, not evidence that you ran a session."
          },
          {
            "title": "Revise and recheck the affected path",
            "body": "Prioritize by consequence and recurrence, fix the cause, and repeat the relevant check. Include a nearby use that may share the dependency. Keep unperformed checks visible. Evidence gains value when it changes a decision, not when it is used to decorate a completion report."
          }
        ],
        "takeaway": "Use checks that answer explicit questions and report their scope, findings, and remaining uncertainty.",
        "practice": "Allow 15 minutes. Finish Inclusion with three checks, one finding, a revision, and a recheck plan. If you ran no checks, write expected results as predictions rather than observations.",
        "questions": [
          {
            "prompt": "A visual snapshot stays identical. What does that establish?",
            "options": [
              "No user can encounter an error.",
              "The booking API is correct.",
              "That snapshot comparison found no visual difference under its recorded conditions."
            ],
            "answer": 2,
            "explanation": "A visual comparison has a bounded scope. It does not prove behavior, data integrity, or usability."
          },
          {
            "prompt": "You inspect your own prototype and predict that a message will confuse users. How should you record it?",
            "options": [
              "As an inspection concern to investigate, with rationale and limits.",
              "As a finding from five users.",
              "As statistically proven harm."
            ],
            "answer": 0,
            "explanation": "The inspection can be useful without inventing participants or certainty. Label the source of the evidence and plan an appropriate next check."
          }
        ],
        "flashcard": {
          "front": "What makes a quality report useful?",
          "back": "A clear question, method and conditions, observed or supplied result, impact, revision, recheck, and honest limits."
        },
        "reading": [
          {
            "source": "ds-handbook",
            "locator": "Chapter 3, PDF pp. 96–104"
          },
          {
            "source": "ds-kholmatova",
            "locator": "Chapter 10, PDF pp. 244–261"
          }
        ]
      }
    ]
  },
  {
    "title": "Connect design, code, and guidance",
    "description": "Make the system findable, usable, and safe to change.",
    "lessons": [
      {
        "id": "ds-design-library",
        "title": "Build a design library people can use",
        "minutes": 10,
        "description": "Organize authoring choices around the decisions consumers make.",
        "sections": [
          {
            "title": "Start from the contract",
            "body": "Use your component purpose, states, and configuration to build a design-tool part. In Figma or a similar tool, reusable components, properties, and variables can reduce repeated work. The useful question is whether another designer can choose and configure the right part, not how large or elaborate the file looks."
          },
          {
            "title": "Expose the choices that matter",
            "body": "Give variants and properties names that match the contract. Use sensible defaults and explain supported combinations. Include realistic content and key states. Do not create every mathematical combination if some combinations are meaningless. A design file should help people make valid choices rather than make them decode a matrix."
          },
          {
            "title": "Separate exploration from support",
            "body": "Keep experiments clearly distinct from supported parts. Describe status, ownership, and where to report a gap. A designer may detach an instance because the library cannot represent a valid need. Investigate that need before treating the detachment as careless behavior. A local experiment can become a contribution when it proves useful."
          },
          {
            "title": "Check consumption, not just authoring",
            "body": "Ask a colleague to build the booking form from your guidance without your narration. Watch where they hesitate. Can they find the field, choose an error state, and understand which behavior still needs engineering? A design component demonstrates intent; it does not implement a working form by itself."
          }
        ],
        "takeaway": "A design library succeeds when another person can find and configure a supported part for a real task.",
        "practice": "Allow 15 minutes. In Guidance, describe your library structure, component choices, and status labels. Use paper if needed. Plan or run one find-and-compose task and label the evidence.",
        "questions": [
          {
            "prompt": "A Figma component shows an error state. What can the team assume?",
            "options": [
              "The state is represented in design; production behavior and semantics still need implementation and checking.",
              "Screen readers in the shipped product will automatically announce it.",
              "The booking service will preserve data."
            ],
            "answer": 0,
            "explanation": "A design representation communicates intended behavior. It cannot establish the behavior of a separate production implementation."
          },
          {
            "prompt": "Designers frequently detach a component for one valid task. What should the maintainer do first?",
            "options": [
              "Ban all local work immediately.",
              "Investigate the missing requirement and decide whether the contract should change.",
              "Add every detached version as a new public component."
            ],
            "answer": 1,
            "explanation": "Repeated workarounds can reveal a genuine gap. Investigate before expanding the library or blaming consumers."
          }
        ],
        "flashcard": {
          "front": "How can you test a design library’s usability?",
          "back": "Observe another designer finding and configuring a part for a real task, then inspect misunderstandings and missing support."
        },
        "reading": [
          {
            "source": "ds-kholmatova",
            "locator": "Chapter 10, PDF pp. 244–285"
          },
          {
            "source": "ds-handbook",
            "locator": "Chapter 4, PDF pp. 137–143"
          }
        ]
      },
      {
        "id": "ds-engineering-handoff",
        "title": "Discuss the implementation contract",
        "minutes": 10,
        "description": "Give engineers enough behavior and context to make dependable choices.",
        "sections": [
          {
            "title": "Talk through a concrete use",
            "body": "Take the Reserve action and walk from idle to pending, failure, retry, and confirmation. Identify what the component renders and what the product supplies. An API is a set of inputs and outputs other code relies on. Designers can review the meaning and usability of that interface even when they do not write its implementation."
          },
          {
            "title": "Specify behavior alongside appearance",
            "body": "Include accessible name, keyboard behavior, focus treatment, event expectations, content growth, and states. Mark which details are requirements and which are examples. An engineer may propose a more robust implementation than the prototype uses. Agree on the user-visible outcome before arguing about a tool-specific structure."
          },
          {
            "title": "Keep dependencies visible",
            "body": "A shared package lets consumers depend on a maintained implementation rather than copying it. It still needs supported versions, compatible dependencies, and a delivery process. A monorepo is one way to organize code, not proof that every app receives a safe update automatically. Ask how a change travels to the shipped product."
          },
          {
            "title": "Include performance and platform questions",
            "body": "A small component can still add a large dependency or load an unnecessary asset. Ask what gets shipped and when, with engineering support. Web and native platforms may need different implementations and conventions while preserving intent. Do not force identical mechanics when platform behavior or accessibility needs differ."
          }
        ],
        "takeaway": "Good handoff is a shared agreement about behavior, boundaries, delivery, and verification.",
        "practice": "Allow 15 minutes. Add a plain-language API and responsibility split to Guidance. Trace design → implementation → release → product, naming the owner and check at each step.",
        "questions": [
          {
            "prompt": "A specification says “show loading” but gives no behavior. What should the team clarify?",
            "options": [
              "Only the spinner color.",
              "Whether the design file has a neat cover.",
              "Activation, feedback, focus, unavailable actions, and how results enter the component."
            ],
            "answer": 2,
            "explanation": "Loading affects interaction and communication as well as appearance. Those responsibilities need an explicit contract."
          },
          {
            "prompt": "Two platforms have different standard picker behavior. What should be shared?",
            "options": [
              "The user intent and important guarantees, while evaluating appropriate platform implementations.",
              "The exact web markup on both platforms.",
              "Every pointer gesture regardless of platform support."
            ],
            "answer": 0,
            "explanation": "Consistency can preserve meaning without forcing identical implementation. Platform conventions and access needs remain relevant."
          }
        ],
        "flashcard": {
          "front": "What should a designer ask about a shared package?",
          "back": "How consumers choose a version, receive changes, verify integration, and handle dependencies, platform needs, and performance."
        },
        "reading": [
          {
            "source": "ds-handbook",
            "locator": "Chapter 3, PDF pp. 78–90 and 104–114; chapter 6, PDF pp. 196–203"
          }
        ]
      },
      {
        "id": "ds-usage-documentation",
        "title": "Write guidance that answers a real question",
        "minutes": 10,
        "description": "Help colleagues choose, use, and request a change to a part.",
        "sections": [
          {
            "title": "Begin with the consumer’s task",
            "body": "Someone asks, “How do I show an email error without losing the booking details?” A page that only lists property names does not answer that question. Start with purpose, when to use the part, and when another pattern fits. Then show a realistic example with the relevant state and content."
          },
          {
            "title": "Make the decision visible",
            "body": "For your Text field, explain the label, required information, description, error, and correction path. Show a useful example and a misuse with the reason it fails. Include the design reference and implementation reference, with supported status or version. Keep examples consistent with the actual contract."
          },
          {
            "title": "Make it findable and maintainable",
            "body": "Organize by terms consumers use and provide useful aliases. Identify an owner, a way to ask for help, and a review trigger when the contract changes. Documentation near the code can reduce drift, but it is not automatically accurate. A living example still needs content and behavior checks."
          },
          {
            "title": "Test the page as an interface",
            "body": "Give a colleague a task and ask them to use only the page. Note where they search, misinterpret, or need help. Start lightweight and improve the missing guidance. More text can make a page harder to use if the main decision is buried beneath implementation details."
          }
        ],
        "takeaway": "Useful documentation helps someone make and carry out a decision, then find support when the case does not fit.",
        "practice": "Allow 20 minutes. Finish Guidance with a Text field usage page: purpose, use/avoid, example, contract, access/content notes, status, owner, and contribution route. Add one misuse and its reason.",
        "questions": [
          {
            "prompt": "A component page lists twenty properties but nobody knows when to use it. What is missing?",
            "options": [
              "A larger properties table.",
              "Purpose, selection guidance, and realistic examples.",
              "Another decorative preview theme."
            ],
            "answer": 1,
            "explanation": "Reference details are useful after selection. Consumers also need to know which problem the component solves and when another pattern is appropriate."
          },
          {
            "prompt": "The documentation renders a live component. Is the guidance guaranteed to stay accurate?",
            "options": [
              "Yes, because live rendering proves every sentence.",
              "Yes, if the page is public.",
              "No; usage rules, examples, ownership, and behavior claims still need review when changes occur."
            ],
            "answer": 2,
            "explanation": "Live examples reduce one kind of drift. They do not automatically update the meaning or accuracy of the surrounding instructions."
          }
        ],
        "flashcard": {
          "front": "What is the first job of component documentation?",
          "back": "Help a consumer decide whether the part fits their task, then show how to use it correctly and get support."
        },
        "reading": [
          {
            "source": "ds-kholmatova",
            "locator": "Chapter 10, PDF pp. 250–273"
          },
          {
            "source": "ds-handbook",
            "locator": "Chapter 4, PDF pp. 137–143 and 156–163"
          }
        ]
      },
      {
        "id": "ds-versioned-change",
        "title": "Release changes people can understand",
        "minutes": 10,
        "description": "Connect version numbers with compatibility, migration, and support.",
        "sections": [
          {
            "title": "An update changes someone else’s work",
            "body": "Suppose the Button input loading is renamed status. Existing consumers may stop working unless they change. That is a compatibility issue: a previously supported use no longer behaves as promised. A release needs to say who is affected and what to do, not just announce a cleaner API."
          },
          {
            "title": "Use version numbers as a signal",
            "body": "Semantic Versioning uses major, minor, and patch versions for a declared public API. In a stable API, incompatible changes require a major version; compatible additions use minor; compatible bug fixes use patch. Before 1.0, the specification treats the API as unstable. Agree on your policy and review behavior, accessibility, and visual impact instead of assuming the label settles every risk."
          },
          {
            "title": "Provide a migration path",
            "body": "Explain old input → new input, changed defaults, affected states, design-library updates, required product checks, owner, and timing. A deprecation marks a supported thing as intended for future removal. Give consumers a clear replacement and enough support before removal. Keeping two versions indefinitely without a plan can multiply maintenance."
          },
          {
            "title": "Coordinate rather than promise magic",
            "body": "A token or component update reaches a product through its actual adoption path. Teams may pin versions or need release coordination. Publish clear notes and test the pilot. For urgent defects, agree on an accelerated supported route. Versioning gives a vocabulary for change; it does not perform migration or verification."
          }
        ],
        "takeaway": "A safe release makes impact, compatibility, migration, and responsibility clear to adopters.",
        "practice": "Allow 15 minutes. Add a release note to Guidance for loading → status: compatibility, mapping, changed behavior, owner, timeline, and a verification step. State your versioning assumption.",
        "questions": [
          {
            "prompt": "A stable public input is removed without a compatible fallback. Under Semantic Versioning, what is normally needed?",
            "options": [
              "A patch version because the code is smaller.",
              "A major version and a clear migration plan.",
              "No release note if design looks unchanged."
            ],
            "answer": 1,
            "explanation": "Removing a supported public input is incompatible. A major version signals that change, while migration guidance tells consumers how to respond."
          },
          {
            "prompt": "A release is marked patch but changes focus behavior in a way that disrupts a product task. What should adopters do?",
            "options": [
              "Assume the label proves no review is needed.",
              "Ignore the behavior because it is not visual.",
              "Review the actual impact, report the issue, and verify the relevant task."
            ],
            "answer": 2,
            "explanation": "Labels communicate intent but cannot replace impact assessment. Behavior and accessibility changes can matter even when the stated compatibility policy was not followed."
          }
        ],
        "flashcard": {
          "front": "How do deprecation and removal differ?",
          "back": "Deprecation announces that a supported feature should be replaced before future removal. Removal actually ends support and can break existing consumers."
        },
        "reading": [
          {
            "source": "ds-handbook",
            "locator": "Chapter 3, PDF pp. 104–109; chapter 4, PDF pp. 144–153"
          },
          {
            "source": "ds-semver",
            "locator": "Rules 1–8 and deprecation guidance"
          }
        ]
      }
    ]
  }
] satisfies readonly CourseModule[];
