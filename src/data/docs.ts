import type { DocSection } from "@/types/docs";

export const docs: DocSection[] = [
  {
    "title": "Overview",
    "icon": "overview",
    "pages": [
      {
        "slug": "",
        "title": "Introduction",
        "description": "The unified home of a confidential finance ecosystem.",
        "blocks": [
          {
            "type": "heading",
            "text": "The Cipher House"
          },
          {
            "type": "paragraph",
            "text": "The Cipher House is the unified home of a confidential financial ecosystem. It brings three focused applications together under one roof so anyone can discover, understand, and enter private onchain finance from a single place."
          },
          {
            "type": "paragraph",
            "text": "This documentation explains what the ecosystem is, why it exists, how the applications work, and how you can begin using them with confidence."
          },
          {
            "type": "cards",
            "items": [
              {
                "title": "Cipher Market",
                "text": "A confidential onchain marketplace for trading and discovery."
              },
              {
                "title": "Blind Auction",
                "text": "Sealed bid auctions where bids stay private until reveal."
              },
              {
                "title": "Cipher Lend",
                "text": "Private lending and borrowing with verifiable positions."
              }
            ]
          },
          {
            "type": "callout",
            "tone": "info",
            "text": "Start with the Getting Started section. It walks you through onboarding and ecosystem navigation in a few short steps.",
            "title": "New here?"
          }
        ]
      },
      {
        "slug": "what-is-the-cipher-house",
        "title": "What is The Cipher House",
        "description": "An ecosystem hub and the front door to a family of confidential applications.",
        "blocks": [
          {
            "type": "heading",
            "text": "What is The Cipher House"
          },
          {
            "type": "paragraph",
            "text": "The Cipher House is an ecosystem hub. It is the front door to a family of applications that share one philosophy: privacy that is verifiable rather than promised."
          },
          {
            "type": "paragraph",
            "text": "Instead of asking people to find and trust three separate products, The Cipher House presents them as one coherent experience with a shared identity, a shared design language, and a shared set of principles."
          },
          {
            "type": "heading",
            "text": "What it is"
          },
          {
            "type": "list",
            "ordered": false,
            "items": [
              "A single place to discover every application in the ecosystem.",
              "A consistent gateway that explains each product in plain language.",
              "A trusted reference for how privacy and verification work across the stack."
            ]
          },
          {
            "type": "heading",
            "text": "What it is not"
          },
          {
            "type": "list",
            "ordered": false,
            "items": [
              "It is not a custodian of your funds.",
              "It is not a separate blockchain or token requirement.",
              "It is not a replacement for the individual applications. It is the home that connects them."
            ]
          }
        ]
      },
      {
        "slug": "vision",
        "title": "Vision",
        "description": "Proving that privacy and verifiability can live together.",
        "blocks": [
          {
            "type": "heading",
            "text": "Vision"
          },
          {
            "type": "paragraph",
            "text": "Most financial activity onchain is fully public. Every order, bid, and position can be observed and copied. This transparency is powerful for auditing, but it also exposes users to front running, copy trading, and loss of strategic privacy."
          },
          {
            "type": "paragraph",
            "text": "The Cipher House exists to prove that privacy and verifiability can live together. Our vision is a financial environment where sensitive information stays confidential while correctness remains provable for everyone."
          },
          {
            "type": "cards",
            "items": [
              {
                "title": "Confidential by default",
                "text": "Sensitive data stays private unless the protocol intends to reveal it."
              },
              {
                "title": "Verifiable always",
                "text": "Every outcome can be checked onchain without trusting an operator."
              },
              {
                "title": "Unified experience",
                "text": "One ecosystem, one identity, one consistent way to move between apps."
              }
            ]
          }
        ]
      },
      {
        "slug": "ecosystem-overview",
        "title": "Ecosystem Overview",
        "description": "Three applications covering trading, auctions, and credit.",
        "blocks": [
          {
            "type": "heading",
            "text": "Ecosystem Overview"
          },
          {
            "type": "paragraph",
            "text": "The ecosystem is organised around three applications that cover the most common needs in onchain finance: trading, price discovery through auctions, and credit."
          },
          {
            "type": "cards",
            "items": [
              {
                "title": "Cipher Market",
                "text": "Confidential trading and asset discovery."
              },
              {
                "title": "Blind Auction",
                "text": "Sealed bid auctions for fair price discovery."
              },
              {
                "title": "Cipher Lend",
                "text": "Private lending and borrowing of assets."
              }
            ]
          },
          {
            "type": "heading",
            "text": "How the pieces fit together"
          },
          {
            "type": "paragraph",
            "text": "Each application is independent and fully usable on its own. Together they form a complete confidential finance stack. A user can trade on Cipher Market, win assets through Blind Auction, and put those assets to work in Cipher Lend without ever leaving the ecosystem."
          },
          {
            "type": "steps",
            "items": [
              {
                "title": "Discover",
                "text": "Arrive at The Cipher House and explore the available applications."
              },
              {
                "title": "Choose",
                "text": "Select the application that matches your goal for the session."
              },
              {
                "title": "Enter",
                "text": "Launch the application in a focused environment built for that task."
              },
              {
                "title": "Return",
                "text": "Come back to the hub at any time to move into another application."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "title": "Getting Started",
    "icon": "rocket",
    "pages": [
      {
        "slug": "getting-started",
        "title": "Getting Started",
        "description": "Onboard into the ecosystem in a few minutes.",
        "blocks": [
          {
            "type": "heading",
            "text": "Getting Started"
          },
          {
            "type": "paragraph",
            "text": "Getting started with The Cipher House takes only a few minutes. You do not need to create an account with the hub itself. The hub is an open gateway, and each application guides you through its own setup when you launch it."
          },
          {
            "type": "steps",
            "items": [
              {
                "title": "Open The Cipher House",
                "text": "Visit the ecosystem home and read the short description of each application."
              },
              {
                "title": "Connect a wallet",
                "text": "When you launch an application, connect a compatible wallet to begin. Your keys always stay in your control."
              },
              {
                "title": "Choose an application",
                "text": "Pick Cipher Market, Blind Auction, or Cipher Lend based on what you want to do."
              },
              {
                "title": "Begin your first action",
                "text": "Follow the guided flow inside the application to complete your first trade, bid, or deposit."
              }
            ]
          },
          {
            "type": "callout",
            "tone": "success",
            "text": "The Cipher House never holds your funds. You interact with each application directly through your own wallet.",
            "title": "You stay in control"
          },
          {
            "type": "heading",
            "text": "What you need"
          },
          {
            "type": "list",
            "ordered": false,
            "items": [
              "A modern web browser.",
              "A compatible self custody wallet.",
              "A small amount of network funds to cover transaction costs."
            ]
          }
        ]
      },
      {
        "slug": "ecosystem-navigation",
        "title": "Ecosystem Navigation",
        "description": "Move calmly between the hub, the docs, and the applications.",
        "blocks": [
          {
            "type": "heading",
            "text": "Ecosystem Navigation"
          },
          {
            "type": "paragraph",
            "text": "Navigation across The Cipher House is designed to feel calm and predictable. Wherever you are, you can always return to the hub and move into another application."
          },
          {
            "type": "cards",
            "items": [
              {
                "title": "The hub",
                "text": "The landing experience that introduces every application and links you into each one."
              },
              {
                "title": "The docs",
                "text": "This documentation, where every concept and flow is explained in depth."
              },
              {
                "title": "The applications",
                "text": "The three products, each opening in its own focused space."
              }
            ]
          },
          {
            "type": "heading",
            "text": "Moving between applications"
          },
          {
            "type": "paragraph",
            "text": "From the hub you can launch any application in a single action. From this documentation you can read about an application and then open it directly. The journey is always two steps at most."
          }
        ]
      }
    ]
  },
  {
    "title": "Applications",
    "icon": "layers",
    "pages": [
      {
        "slug": "cipher-market",
        "title": "Cipher Market",
        "description": "A confidential onchain marketplace for trading and discovery.",
        "blocks": [
          {
            "type": "heading",
            "text": "Cipher Market"
          },
          {
            "type": "paragraph",
            "text": "Cipher Market is a confidential onchain marketplace. It lets people trade and discover assets while keeping order flow private, so strategies cannot be observed or copied before they settle."
          },
          {
            "type": "heading",
            "text": "Purpose"
          },
          {
            "type": "paragraph",
            "text": "Public order books reveal intentions. Cipher Market keeps your orders confidential until settlement, which protects you from front running and information leakage while still proving that every trade settled correctly."
          },
          {
            "type": "heading",
            "text": "How users interact"
          },
          {
            "type": "steps",
            "items": [
              {
                "title": "Launch Cipher Market",
                "text": "Open the application from the hub or from this page."
              },
              {
                "title": "Connect your wallet",
                "text": "Authorise a session with your self custody wallet."
              },
              {
                "title": "Place an order",
                "text": "Submit a confidential order. The details stay private until the protocol settles it."
              },
              {
                "title": "Settle and verify",
                "text": "Receive your assets and verify the settlement onchain."
              }
            ]
          },
          {
            "type": "heading",
            "text": "Key ideas"
          },
          {
            "type": "list",
            "ordered": false,
            "items": [
              "Private order flow that resists front running.",
              "Verifiable settlement that anyone can check.",
              "A familiar trading experience with confidentiality built in."
            ]
          },
          {
            "type": "callout",
            "tone": "info",
            "text": "Cipher Market is live. You can open it directly from the ecosystem home.",
            "title": "Try it"
          }
        ]
      },
      {
        "slug": "blind-auction",
        "title": "Blind Auction",
        "description": "Sealed bid auctions where bids stay private until reveal.",
        "blocks": [
          {
            "type": "heading",
            "text": "Blind Auction"
          },
          {
            "type": "paragraph",
            "text": "Blind Auction runs sealed bid auctions. Every bid stays hidden until the reveal phase, which means no participant can react to another bid and no one can front run the outcome."
          },
          {
            "type": "heading",
            "text": "Purpose"
          },
          {
            "type": "paragraph",
            "text": "Open auctions let people see and react to each other, which distorts fair price discovery. Blind Auction keeps bids confidential during the bidding phase so the result reflects true willingness to pay."
          },
          {
            "type": "heading",
            "text": "How an auction works"
          },
          {
            "type": "steps",
            "items": [
              {
                "title": "Commit",
                "text": "During the bidding phase, each participant submits a sealed bid. Bids remain private."
              },
              {
                "title": "Reveal",
                "text": "When bidding closes, bids are revealed according to the protocol rules."
              },
              {
                "title": "Settle",
                "text": "The winning bid is determined and settled onchain for everyone to verify."
              }
            ]
          },
          {
            "type": "heading",
            "text": "Why it matters"
          },
          {
            "type": "list",
            "ordered": false,
            "items": [
              "No front running, because bids are hidden while they matter most.",
              "Fair discovery, because no bid can influence another.",
              "Verifiable results, because the outcome is proven onchain."
            ]
          }
        ]
      },
      {
        "slug": "cipher-lend",
        "title": "Cipher Lend",
        "description": "Private lending and borrowing with verifiable positions.",
        "blocks": [
          {
            "type": "heading",
            "text": "Cipher Lend"
          },
          {
            "type": "paragraph",
            "text": "Cipher Lend is a private lending and borrowing application. Users can supply assets to earn yield or borrow against collateral while keeping their individual positions confidential."
          },
          {
            "type": "heading",
            "text": "Purpose"
          },
          {
            "type": "paragraph",
            "text": "Public lending positions expose users to targeted liquidation pressure and strategy copying. Cipher Lend keeps positions private while keeping the health of the system transparent and provable."
          },
          {
            "type": "heading",
            "text": "How users interact"
          },
          {
            "type": "steps",
            "items": [
              {
                "title": "Supply",
                "text": "Deposit assets into a market to begin earning yield."
              },
              {
                "title": "Borrow",
                "text": "Lock collateral and borrow against it within safe limits."
              },
              {
                "title": "Manage",
                "text": "Monitor and adjust your position privately at any time."
              },
              {
                "title": "Repay",
                "text": "Repay borrowed assets and withdraw your collateral."
              }
            ]
          },
          {
            "type": "heading",
            "text": "Key ideas"
          },
          {
            "type": "list",
            "ordered": false,
            "items": [
              "Confidential positions that protect borrowers and suppliers.",
              "Transparent system health that anyone can verify.",
              "Onchain proofs that keep the protocol honest."
            ]
          }
        ]
      }
    ]
  },
  {
    "title": "Platform",
    "icon": "shield",
    "pages": [
      {
        "slug": "architecture",
        "title": "Architecture",
        "description": "A high level view of the ecosystem layers.",
        "blocks": [
          {
            "type": "heading",
            "text": "Architecture at a High Level"
          },
          {
            "type": "paragraph",
            "text": "The Cipher House is intentionally light. The hub is a presentation and navigation layer. The real logic lives inside each application and on the blockchain. This separation keeps the ecosystem simple, scalable, and easy to reason about."
          },
          {
            "type": "cards",
            "items": [
              {
                "title": "Presentation layer",
                "text": "The hub and this documentation. They explain the ecosystem and route users into applications."
              },
              {
                "title": "Application layer",
                "text": "Cipher Market, Blind Auction, and Cipher Lend. Each owns its own interface and logic."
              },
              {
                "title": "Protocol layer",
                "text": "The onchain contracts and confidential computation that enforce correctness and privacy."
              }
            ]
          },
          {
            "type": "heading",
            "text": "Design principles"
          },
          {
            "type": "list",
            "ordered": false,
            "items": [
              "Keep the hub stateless so it stays fast and reliable.",
              "Let each application evolve independently.",
              "Push trust to the protocol layer where outcomes are provable."
            ]
          },
          {
            "type": "callout",
            "tone": "info",
            "text": "Because the hub holds no funds and no private state, the ecosystem inherits its security from the applications and the protocols beneath them.",
            "title": "Why this matters"
          }
        ]
      },
      {
        "slug": "security",
        "title": "Security",
        "description": "Minimise trust and maximise verification.",
        "blocks": [
          {
            "type": "heading",
            "text": "Security"
          },
          {
            "type": "paragraph",
            "text": "Security in The Cipher House is built on a simple idea: minimise trust and maximise verification. The hub never takes custody of assets, and every meaningful action is settled onchain where it can be checked."
          },
          {
            "type": "heading",
            "text": "Our approach"
          },
          {
            "type": "cards",
            "items": [
              {
                "title": "Self custody",
                "text": "You always hold your own keys. The hub cannot move your funds."
              },
              {
                "title": "Onchain settlement",
                "text": "Outcomes are recorded onchain so they can be independently verified."
              },
              {
                "title": "Least privilege",
                "text": "Each layer is given only the access it needs and nothing more."
              }
            ]
          },
          {
            "type": "heading",
            "text": "What you can do"
          },
          {
            "type": "list",
            "ordered": false,
            "items": [
              "Always confirm you are on the official ecosystem address before connecting a wallet.",
              "Review each transaction in your wallet before approving it.",
              "Keep your recovery phrase private and offline."
            ]
          }
        ]
      },
      {
        "slug": "privacy",
        "title": "Privacy",
        "description": "Confidentiality treated as a feature of correctness.",
        "blocks": [
          {
            "type": "heading",
            "text": "Privacy"
          },
          {
            "type": "paragraph",
            "text": "Privacy is the reason The Cipher House exists. The ecosystem treats confidentiality as a feature of correctness, not as an obstacle to it."
          },
          {
            "type": "heading",
            "text": "Our philosophy"
          },
          {
            "type": "paragraph",
            "text": "Information that does not need to be public should stay private. Orders, bids, and positions are kept confidential while they are sensitive, and revealed only when the protocol requires it. At every stage, correctness remains provable."
          },
          {
            "type": "cards",
            "items": [
              {
                "title": "Confidential inputs",
                "text": "Sensitive details stay private during the moments they could be exploited."
              },
              {
                "title": "Selective reveal",
                "text": "Information becomes visible only when the protocol intends it to."
              },
              {
                "title": "Provable outcomes",
                "text": "Even with privacy, every result can be verified onchain."
              }
            ]
          },
          {
            "type": "callout",
            "tone": "success",
            "text": "Confidentiality never comes at the cost of trust. You can keep your strategy private and still prove that every outcome is correct.",
            "title": "Privacy with proof"
          }
        ]
      }
    ]
  },
  {
    "title": "Resources",
    "icon": "book",
    "pages": [
      {
        "slug": "roadmap",
        "title": "Roadmap",
        "description": "How the ecosystem grows in clear phases.",
        "blocks": [
          {
            "type": "heading",
            "text": "Roadmap"
          },
          {
            "type": "paragraph",
            "text": "The Cipher House grows in clear phases. Each phase deepens the ecosystem while keeping the experience calm and coherent."
          },
          {
            "type": "steps",
            "items": [
              {
                "title": "Phase one: Unify",
                "text": "Bring the three applications together under one ecosystem home with shared identity and documentation."
              },
              {
                "title": "Phase two: Connect",
                "text": "Create smoother handoffs between applications so assets and context flow naturally across the stack."
              },
              {
                "title": "Phase three: Expand",
                "text": "Introduce new confidential applications and deepen the capabilities of existing ones."
              },
              {
                "title": "Phase four: Open",
                "text": "Invite builders to extend the ecosystem with new privacy preserving products."
              }
            ]
          },
          {
            "type": "callout",
            "tone": "info",
            "text": "The roadmap evolves with the ecosystem. Dates are intentionally omitted so the focus stays on direction rather than deadlines.",
            "title": "Living document"
          }
        ]
      },
      {
        "slug": "faq",
        "title": "FAQ",
        "description": "Answers to common questions about the ecosystem.",
        "blocks": [
          {
            "type": "heading",
            "text": "Frequently Asked Questions"
          },
          {
            "type": "faq",
            "items": [
              {
                "q": "What is The Cipher House?",
                "a": "It is the unified home of a confidential finance ecosystem that connects Cipher Market, Blind Auction, and Cipher Lend."
              },
              {
                "q": "Does the hub hold my funds?",
                "a": "No. The hub never takes custody. You interact with each application directly through your own wallet."
              },
              {
                "q": "Do I need an account?",
                "a": "You do not need an account with the hub. Each application guides you through its own setup when you launch it."
              },
              {
                "q": "Why does privacy matter here?",
                "a": "Public financial activity exposes users to front running and strategy copying. Confidentiality protects users while keeping outcomes provable."
              },
              {
                "q": "Are the applications live?",
                "a": "Yes. All three applications are live and can be launched from the ecosystem home."
              },
              {
                "q": "Is the ecosystem verifiable?",
                "a": "Yes. Every meaningful outcome settles onchain so anyone can verify it independently."
              }
            ]
          }
        ]
      },
      {
        "slug": "contact",
        "title": "Contact",
        "description": "Reach the team for questions, feedback, and collaboration.",
        "blocks": [
          {
            "type": "heading",
            "text": "Contact"
          },
          {
            "type": "paragraph",
            "text": "We welcome questions, feedback, and collaboration. Reach out through any of the channels below and a member of the team will respond."
          },
          {
            "type": "cards",
            "items": [
              {
                "title": "Community",
                "text": "Join the conversation and ask questions in our community spaces."
              },
              {
                "title": "Updates",
                "text": "Follow our social channels for announcements and ecosystem news."
              },
              {
                "title": "Builders",
                "text": "If you want to build with us, reach out to explore collaboration."
              }
            ]
          },
          {
            "type": "callout",
            "tone": "info",
            "text": "Links to our official channels are available in the footer of the ecosystem home.",
            "title": "Stay connected"
          }
        ]
      }
    ]
  }
];
