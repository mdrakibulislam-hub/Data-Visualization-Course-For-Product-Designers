import type { CourseModule } from "../catalog";

/** Original teaching cases; reading locators refer to the supplied PDF pages. */
export const componentsModules = [
  {
    "title": "Set the foundations",
    "description": "Give visual choices meaning and map their dependencies.",
    "lessons": [
      {
        "id": "ds-color-roles",
        "title": "Give color a clear job",
        "minutes": 10,
        "description": "Choose roles and tested combinations before expanding a palette.",
        "sections": [
          {
            "title": "Begin with meaning",
            "body": "For Common Ground, identify page surfaces, ordinary text, secondary text, links, primary actions, destructive actions, and feedback. These are roles: jobs a color serves. Choosing a role first helps you ask whether a blue means navigation, action, or decoration instead of spreading a favorite swatch everywhere."
          },
          {
            "title": "Judge pairs in their context",
            "body": "A text color is readable against a background, not in isolation. Check normal, hover, focus, selected, disabled, and error states that apply. WCAG 2.2 AA generally requires 4.5:1 for normal text and 3:1 for large text, with defined exceptions. Large text means at least 18 point, or 14 point bold, not simply whatever your team calls a heading."
          },
          {
            "title": "Use more than color",
            "body": "A failed email field needs a clear message connected to the field, not only a red outline. A cancellation action needs wording and appropriate emphasis, not only a red fill. These additional cues help when color is hard to distinguish and make the intended meaning more explicit for everyone."
          },
          {
            "title": "Design themes as complete sets",
            "body": "A dark appearance needs its own role mappings and tested combinations. Inverting every value can break hierarchy, contrast, and feedback meaning. Start with a few representative screens and their states. Record which pairs are approved and what has been checked; the palette alone cannot guarantee accessible usage."
          }
        ],
        "takeaway": "Color roles describe meaning; tested combinations establish whether that meaning remains perceivable.",
        "practice": "Allow 15 minutes. In Foundations, define six color roles and two text/background pairs. Include an error cue that survives without color. Record any contrast checks still to do.",
        "questions": [
          {
            "prompt": "A field error is shown only with a red border. What is the best improvement?",
            "options": [
              "Make every field red.",
              "Add clear error text associated with the field and preserve a visible cue.",
              "Use a more saturated red without other changes."
            ],
            "answer": 1,
            "explanation": "Text identifies the problem and supports people who cannot distinguish the color. The implementation must also expose the association to assistive technology."
          },
          {
            "prompt": "A palette passes a contrast check on white. Can the team assume every dark-theme component passes?",
            "options": [
              "No; test the actual foreground/background pairs and relevant states in that theme.",
              "Yes; a color keeps the same contrast on every background.",
              "Yes, if the theme uses fewer colors."
            ],
            "answer": 0,
            "explanation": "Contrast is a relationship between rendered colors. Different surfaces, states, and transparency can change it."
          }
        ],
        "flashcard": {
          "front": "Why define color roles before assigning values?",
          "back": "Roles preserve purpose across components and themes. Values must then be checked in the combinations people actually see."
        },
        "reading": [
          {
            "source": "ds-kholmatova",
            "locator": "Chapter 9, PDF pp. 213–233"
          },
          {
            "source": "ds-handbook",
            "locator": "Chapter 2, PDF pp. 40–50"
          },
          {
            "source": "ds-wcag",
            "locator": "Criteria 1.4.1 and 1.4.3"
          }
        ]
      },
      {
        "id": "ds-type-space",
        "title": "Make type and spacing work together",
        "minutes": 10,
        "description": "Build a readable hierarchy and a flexible rhythm.",
        "sections": [
          {
            "title": "Start with real information",
            "body": "Use a workshop title, date, price, description, and booking status. Decide what a person needs to read first and what they may need to inspect precisely. Define a small set of text roles such as page title, section title, body, label, and supporting text. Size alone does not carry hierarchy: weight, placement, and spacing contribute."
          },
          {
            "title": "Choose a scale you can explain",
            "body": "A spacing scale is a reusable set of gaps and padding choices. Four- or eight-based steps can be convenient, but neither is a universal law. Choose values that support your typography, controls, content density, and platforms. Explain relationships: related label and field stay close; separate groups need more space."
          },
          {
            "title": "Let content resize",
            "body": "A fixed-height card may look tidy with a short title and clip a longer one. Let text wrap and containers grow where the task allows. Test enlarged text and zoom, longer translations, and error messages. A token for a fixed height does not make that height appropriate for every content condition."
          },
          {
            "title": "Use density intentionally",
            "body": "A management table may need more compact spacing than a workshop detail page. Define a supported density choice if there is a real task need. Keep label clarity, operability, and relationships intact. Randomly shrinking each control creates drift; density should be a coherent decision with checks, not a shortcut to fit more content."
          }
        ],
        "takeaway": "Type and spacing form relationships that must survive real content, zoom, and density needs.",
        "practice": "Allow 15 minutes. Add five text roles and a small spacing scale to Foundations. Sketch the long pottery title with an inline error at a narrow width. Explain one grouping relationship.",
        "questions": [
          {
            "prompt": "Every card has a fixed height and a long workshop title is clipped. What is the best first response?",
            "options": [
              "Shorten all future workshop names by policy.",
              "Reduce all text until it fits.",
              "Allow appropriate wrapping and growth, then test the surrounding layout."
            ],
            "answer": 2,
            "explanation": "The system should handle realistic content. Shrinking or restricting all content can harm readability and hide rather than solve the layout constraint."
          },
          {
            "prompt": "An audit finds two legitimate density needs. What should the system do?",
            "options": [
              "Consider supported density rules and test them with real tasks.",
              "Make every page equally spacious regardless of use.",
              "Let each designer shrink any gap independently."
            ],
            "answer": 0,
            "explanation": "Supported density can preserve relationships while addressing task differences. Uniformity and arbitrary exceptions both avoid the underlying design decision."
          }
        ],
        "flashcard": {
          "front": "What should guide a spacing scale?",
          "back": "Content, typography, grouping, operability, and platform needs. A numeric base is a convenience, not proof of a good layout."
        },
        "reading": [
          {
            "source": "ds-handbook",
            "locator": "Chapter 2, PDF pp. 50–60"
          },
          {
            "source": "ds-kholmatova",
            "locator": "Chapter 10, PDF pp. 267–273"
          },
          {
            "source": "ds-wcag",
            "locator": "Criteria 1.4.4 and 1.4.10"
          }
        ]
      },
      {
        "id": "ds-icons-motion-voice",
        "title": "Make icons, motion, and words support the task",
        "minutes": 10,
        "description": "Use expression to clarify meaning without making it the only cue.",
        "sections": [
          {
            "title": "Give an icon a purpose",
            "body": "A calendar icon may reinforce a date label, but an unfamiliar symbol alone can make a person guess. Decide whether an icon is decorative or carries meaning. Decorative icons should not create duplicate announcements; meaningful icon-only controls need accessible names. Describe the expected meaning and test it in context."
          },
          {
            "title": "Use motion to explain change",
            "body": "Motion can connect an action with a result or help someone follow a panel transition. It can also distract, delay work, or cause discomfort. Define when motion is useful, how completion remains understandable without it, and how reduced-motion preferences are respected. Never make an essential booking state available only during an animation."
          },
          {
            "title": "Keep voice stable and tone appropriate",
            "body": "Voice is the recognizable way the service speaks. Tone adapts to the situation. Common Ground can be welcoming when introducing a workshop and direct when a reservation fails. “We could not reserve your place. Your details are still here. Try again” supports recovery better than a playful message with no next step."
          },
          {
            "title": "Document a relationship, not a decoration list",
            "body": "Show one success and one failure example with the words, icon treatment, and motion rule together. Explain what remains visible, what is announced, and what happens when motion is reduced. The choices should reinforce the same state; a celebratory animation next to a pending message sends conflicting signals."
          }
        ],
        "takeaway": "Icons, motion, and writing should reinforce a clear state and leave essential information available.",
        "practice": "Allow 10 minutes. Add an icon rule, a reduced-motion rule, and a failed-booking message to Foundations. Explain which information remains without the icon or animation.",
        "questions": [
          {
            "prompt": "A brief animation is the only indication that a reservation succeeded. What should change?",
            "options": [
              "Make the animation longer.",
              "Keep a clear confirmation state available without relying on animation.",
              "Remove all confirmation because motion is optional."
            ],
            "answer": 1,
            "explanation": "Persistent confirmation lets people inspect the result and supports those who miss or reduce animation. Motion can supplement the message."
          },
          {
            "prompt": "A friendly brand uses “Oopsie!” when a paid booking fails, with no explanation. Which revision helps?",
            "options": [
              "Add more cheerful icons.",
              "Keep the copy because brand consistency outranks task recovery.",
              "Explain the current state, what happened to the details, and a next step in suitable language."
            ],
            "answer": 2,
            "explanation": "Tone must fit the stakes. Recovery information is necessary; friendly expression can remain without hiding the problem."
          }
        ],
        "flashcard": {
          "front": "How do voice and tone differ?",
          "back": "Voice is the service’s recognizable way of speaking; tone adapts that voice to the person’s situation and the task’s consequences."
        },
        "reading": [
          {
            "source": "ds-kholmatova",
            "locator": "Chapter 9, PDF pp. 233–243"
          },
          {
            "source": "ds-handbook",
            "locator": "Chapter 2, PDF pp. 60–70; chapter 5, PDF pp. 178–185"
          }
        ]
      },
      {
        "id": "ds-token-dependencies",
        "title": "Understand tokens as named decisions",
        "minutes": 10,
        "description": "Trace a visual value from its purpose to the place it is used.",
        "sections": [
          {
            "title": "A name makes a decision reusable",
            "body": "A design token is a named value or reference used to share a design decision. Think of a labeled ingredient: action.primary.background tells you why it exists, while a raw blue tells you only a value. Tokens can carry colors, spacing, typography, and other decisions. A token is useful when its meaning and usage are clear."
          },
          {
            "title": "Separate value from purpose",
            "body": "A palette token such as blue.600 stores a value. A semantic token such as action.primary.background refers to the value chosen for a purpose. A component token such as button.primary.background can refer to the semantic role when component-level control is needed. These layers are a useful option, not a rule that every tiny system needs three layers."
          },
          {
            "title": "Follow the dependency",
            "body": "In a light theme, action.primary.background may reference one blue; in a dark theme, another. The button keeps the same purpose while the mapping changes. A changed palette value can affect many roles, so inspect references before editing. Avoid circular references and missing targets. Naming and dependency visibility matter as much as the file format."
          },
          {
            "title": "Connect tools deliberately",
            "body": "Design-tool variables and code tokens can represent related decisions, but they do not synchronize themselves. Assign ownership, export or transformation rules, review, and a check for drift. DTCG specifications offer a shared token format; verify support in the tools you use. This modern workflow extends the books rather than quoting a recipe from them."
          }
        ],
        "takeaway": "Tokens share named decisions; their dependency map reveals the impact of a change.",
        "practice": "Allow 15 minutes. Finish Foundations with a five-token map from palette to semantic roles and consumers. Add a dark-mode mapping and trace what changes when one source value changes. Stretch: add a second brand.",
        "questions": [
          {
            "prompt": "Which name best preserves an action background’s purpose when the brand changes?",
            "options": [
              "The blue we liked last Tuesday.",
              "action.primary.background.",
              "Top-left rectangle fill."
            ],
            "answer": 1,
            "explanation": "The semantic name expresses the role. Its value can change by theme without making the purpose misleading."
          },
          {
            "prompt": "A shared palette value is used by text, links, and button backgrounds. What should happen before changing it?",
            "options": [
              "Change it and assume every role improves.",
              "Duplicate the whole palette for each screen.",
              "Trace its consumers and check the affected pairs, states, and themes."
            ],
            "answer": 2,
            "explanation": "A shared dependency increases reach. Different consumers may have different contrast and meaning requirements, so the change needs impact review."
          }
        ],
        "flashcard": {
          "front": "What does a semantic token add beyond a raw value?",
          "back": "A stable name for purpose, with mappings that can vary by context or theme and dependencies that can be reviewed."
        },
        "reading": [
          {
            "source": "ds-kholmatova",
            "locator": "Chapter 9, PDF pp. 213–233; purpose and visual roles"
          },
          {
            "source": "ds-tokens",
            "locator": "Format specification: design tokens, types, and aliases; contemporary extension"
          }
        ]
      }
    ]
  },
  {
    "title": "Specify reusable components",
    "description": "Define what is shared, what varies, and who owns behavior.",
    "lessons": [
      {
        "id": "ds-component-boundaries",
        "title": "Give each component a clear responsibility",
        "minutes": 10,
        "description": "Write a contract that keeps reuse understandable.",
        "sections": [
          {
            "title": "A contract is a shared promise",
            "body": "A component contract describes the job a part does, the inputs it accepts, its visible and accessible behavior, and the responsibilities it leaves to its consumer. You do not need to code to discuss this. For a Button, start with its action, label, intent, states, and activation behavior."
          },
          {
            "title": "Separate control from business rule",
            "body": "The Reserve button presents an action. The booking application decides whether a place is available, sends the request, and reports its result. If the Button itself decides that a reservation succeeded, it becomes hard to use for another task and hard to test independently. The boundary should make sense to both designer and engineer."
          },
          {
            "title": "Include the unglamorous details",
            "body": "Specify focus visibility, keyboard activation appropriate to the platform, accessible name, content limits, loading behavior, and disabled behavior where relevant. Say what happens if a label wraps. Record how errors reach the person and which layer owns them. A default-state screenshot is only one example of the contract."
          },
          {
            "title": "Check the boundary with two uses",
            "body": "Try Reserve and a harmless Save preference action. What is shared? What is different? If the same part can support both without hidden booking rules, its boundary may be useful. If a domain requirement is genuinely specific, compose a named booking pattern around the base control instead of forcing that rule into every button."
          }
        ],
        "takeaway": "A reusable contract makes both the component’s promise and the consumer’s responsibility explicit.",
        "practice": "Allow 15 minutes. In Components, draft a Button contract: purpose, inputs, behavior, accessibility, content, and non-goals. Identify the product-owned request and result logic.",
        "questions": [
          {
            "prompt": "Who should decide whether a reservation request succeeded?",
            "options": [
              "The product request logic, which passes the resulting state to the UI.",
              "The base Button based on how long it has been pressed.",
              "The design library based on its selected variant."
            ],
            "answer": 0,
            "explanation": "Success depends on application data and request results. The shared control presents state; it should not invent business outcomes."
          },
          {
            "prompt": "A reusable Button specification includes only a default image. What is missing?",
            "options": [
              "A decorative background scene.",
              "The contract for interaction, states, names, content, and consumer responsibilities.",
              "A screenshot of every page in the product."
            ],
            "answer": 1,
            "explanation": "A component needs behavior and boundaries to be usable across contexts. Whole-product screenshots cannot replace its contract."
          }
        ],
        "flashcard": {
          "front": "What belongs in a component contract?",
          "back": "Purpose, inputs, supported states and behavior, accessibility and content requirements, boundaries, and consumer responsibilities."
        },
        "reading": [
          {
            "source": "ds-handbook",
            "locator": "Chapter 3, PDF pp. 78–96"
          },
          {
            "source": "ds-kholmatova",
            "locator": "Chapter 8, PDF pp. 198–212"
          }
        ]
      },
      {
        "id": "ds-variants-api",
        "title": "Choose variants without creating a maze",
        "minutes": 10,
        "description": "Expose meaningful choices and prevent combinations that make no sense.",
        "sections": [
          {
            "title": "A variant should answer a need",
            "body": "A variant is a supported choice within a component, such as intent, size, or emphasis. Start with actual uses from the inventory. If every screen gets its own variant, the system may be preserving duplicates under a new label. If no variation is allowed, consumers may have to misuse a rigid part."
          },
          {
            "title": "Keep different axes separate",
            "body": "Intent explains the kind of action, such as ordinary or destructive. Emphasis explains visual prominence. Size supports a context or density need. Loading describes a state. Mixing these into names such as BigRedDangerLoading makes combinations hard to reason about. Separate meaningful dimensions while constraining combinations that should never occur."
          },
          {
            "title": "Design the choices people must make",
            "body": "An API is the interface a developer uses to configure a component. Several true/false inputs such as isPrimary, isSecondary, and isDanger can allow contradictory settings. A clear intent or emphasis choice may be easier to use. Designers can help engineers name these choices and show supported combinations without prescribing a particular framework."
          },
          {
            "title": "Make the common path simple",
            "body": "Offer a sensible default and explain when alternatives fit. Show at least one invalid combination and why it is blocked. When a new request appears, ask whether it adds a stable need or hides a local workaround. More configuration is useful only when it makes the consumer’s decision clearer."
          }
        ],
        "takeaway": "Expose meaningful choices, give them clear names, and make invalid combinations difficult to create.",
        "practice": "Allow 10 minutes. Add two configuration axes to Components with supported values and a default. Describe one invalid combination and one request that should remain local. Stretch: propose an API that prevents it.",
        "questions": [
          {
            "prompt": "A Button accepts both isPrimary and isSecondary as independent flags. What is the concern?",
            "options": [
              "The names are too short.",
              "It cannot contain text.",
              "Consumers can request contradictory states unless the contract resolves them."
            ],
            "answer": 2,
            "explanation": "Independent flags can create invalid combinations. A single choice or an explicit constraint can make the contract clearer."
          },
          {
            "prompt": "A team requests a variant for a one-time marketing layout. What should happen first?",
            "options": [
              "Add it to the public API immediately.",
              "Check whether it represents a recurring need or a local composition.",
              "Refuse all variation on principle."
            ],
            "answer": 1,
            "explanation": "A supported variant creates a maintenance obligation. Investigate the requirement and existing options before broadening the contract."
          }
        ],
        "flashcard": {
          "front": "How do intent, emphasis, and state differ?",
          "back": "Intent describes what kind of action it is; emphasis describes prominence; state describes its current condition. Model them without allowing contradictory combinations."
        },
        "reading": [
          {
            "source": "ds-kholmatova",
            "locator": "Chapter 8, PDF pp. 198–212"
          },
          {
            "source": "ds-handbook",
            "locator": "Chapter 3, PDF pp. 86–90"
          }
        ]
      },
      {
        "id": "ds-states-recovery",
        "title": "Design the states between start and finish",
        "minutes": 10,
        "description": "Keep pending, failed, and successful outcomes honest and recoverable.",
        "sections": [
          {
            "title": "Draw time as well as screens",
            "body": "A reservation is not complete when the person presses Reserve. The request may be pending, fail, or succeed. Sketch these states and the events that move between them. A state model is simply a clear record of these conditions and transitions; it helps the team notice gaps before polishing the default screen."
          },
          {
            "title": "Say what is known",
            "body": "During pending, acknowledge the request without promising a place. After a confirmed response, show confirmation. After a failure, explain what is known and what the person can do. If the outcome is unknown, say so and help check it before encouraging a duplicate booking. Avoid presenting uncertainty as a definite failure or success."
          },
          {
            "title": "Preserve work and support recovery",
            "body": "For the supplied case, keep entered values after failure and associate field errors with their fields. Explain retry behavior with the engineer. Preventing duplicate activation in the interface may help, but request handling must also address duplicates where needed. Visual loading alone does not guarantee safe booking logic."
          },
          {
            "title": "Review disabled and loading choices",
            "body": "A disabled control can be hard to discover and may not explain what is missing. When suitable, allow an attempted submit to reveal helpful validation, or explain requirements beforehand. If an action becomes temporarily unavailable, specify how focus, feedback, and recovery work. Choose behavior for the task rather than disabling everything by habit."
          }
        ],
        "takeaway": "Every important transition needs an honest state, an understandable next step, and responsibility for recovery.",
        "practice": "Allow 15 minutes. In Components, map idle → pending → confirmed or failed. Add unknown outcome if relevant. Describe value preservation, focus, duplicate-request responsibility, and retry.",
        "questions": [
          {
            "prompt": "The server has not answered, but the UI shows “Your place is confirmed.” What is wrong?",
            "options": [
              "The message claims an outcome the system does not yet know.",
              "Confirmation should always be an icon.",
              "The button should be larger."
            ],
            "answer": 0,
            "explanation": "Pending is not success. Misstating the result can make someone rely on a booking that does not exist."
          },
          {
            "prompt": "A request times out and may have completed remotely. Which response fits?",
            "options": [
              "Immediately say it failed and invite repeated submissions.",
              "State the uncertainty and offer a way to check before creating another request.",
              "Clear all details and return to the home screen."
            ],
            "answer": 1,
            "explanation": "A timeout does not always establish the remote outcome. A check path reduces the risk of duplicate bookings while being honest about what is known."
          }
        ],
        "flashcard": {
          "front": "Why is pending a separate state from success?",
          "back": "An action has started, but its result is not yet known. The interface should acknowledge progress without promising an unconfirmed outcome."
        },
        "reading": [
          {
            "source": "ds-handbook",
            "locator": "Chapter 3, PDF pp. 86–100; chapter 6, PDF pp. 196–203"
          },
          {
            "source": "ds-kholmatova",
            "locator": "Chapter 8, PDF pp. 205–212"
          }
        ]
      },
      {
        "id": "ds-compose-patterns",
        "title": "Compose parts into a useful flow",
        "minutes": 10,
        "description": "Check relationships that no isolated component can guarantee.",
        "sections": [
          {
            "title": "The flow adds new responsibilities",
            "body": "A tested field and button can still form a confusing booking page. Labels may be unclear, actions may compete, and errors may appear far from the problem. Composition means arranging parts to support a task, including order, information hierarchy, state, and movement between steps."
          },
          {
            "title": "Specify a form pattern",
            "body": "For Common Ground, show workshop details, required email, the Reserve action, pending feedback, and a result. Say which values are required and why. Keep labels stable and make correction understandable. The pattern should show how the parts work together while leaving availability and reservation logic with the product."
          },
          {
            "title": "Test with a second use",
            "body": "Now try the email field in Manage bookings. The underlying field may be shared while instructions, validation timing, and the surrounding pattern differ. Compare actual needs. If one screen asks for an emergency phone contact, do not rename it Email merely to reuse the same field pattern."
          },
          {
            "title": "Set a boundary for templates",
            "body": "A template can give teams a starting arrangement for a recurring page. It should explain which regions and relationships matter and which can change. A template becomes brittle when teams must hide or misuse sections to fit a different task. Support a composition that serves the purpose, with an exception route for legitimate needs."
          }
        ],
        "takeaway": "Component quality supports a flow; composition still needs its own task and integration checks.",
        "practice": "Allow 15 minutes. Finish Components with a Text field contract and a booking flow using both contracts. Show failure recovery and one reuse on Manage bookings.",
        "questions": [
          {
            "prompt": "Every component passes its tests, but people cannot identify the next action in the assembled page. What needs review?",
            "options": [
              "Only the component count.",
              "Only the token file.",
              "The page hierarchy, wording, and task composition."
            ],
            "answer": 2,
            "explanation": "The relationship among parts can create a problem even when each part works in isolation. Review the assembled task."
          },
          {
            "prompt": "A second form needs a phone number rather than email. What is a sensible reuse decision?",
            "options": [
              "Reuse suitable field mechanics while keeping input purpose, labels, and validation accurate.",
              "Force it into the email pattern to avoid another name.",
              "Copy every implementation detail regardless of behavior."
            ],
            "answer": 0,
            "explanation": "Sharing lower-level mechanics can be useful, but content and validation must reflect the actual information requested."
          }
        ],
        "flashcard": {
          "front": "What can composition reveal that isolated component checks miss?",
          "back": "Hierarchy, task order, relationships, wording, transitions, and recovery across multiple parts and screens."
        },
        "reading": [
          {
            "source": "ds-kholmatova",
            "locator": "Chapters 3 and 10, PDF pp. 64–82 and 257–273"
          },
          {
            "source": "ds-handbook",
            "locator": "Chapter 4, PDF pp. 122–136"
          }
        ]
      }
    ]
  }
] satisfies readonly CourseModule[];
