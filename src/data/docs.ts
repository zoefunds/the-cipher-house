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
            "text": "Cipher Market is a confidential onchain marketplace for trading and discovering assets. It gives traders the experience of a modern exchange while keeping their order flow private, so intentions cannot be observed, copied, or front run before a trade settles."
          },
          {
            "type": "paragraph",
            "text": "On most public markets, every order is broadcast openly. Anyone can watch the order book, anticipate large trades, and position against them. Cipher Market removes that disadvantage by keeping order details confidential during the window when they are most sensitive, then settling onchain so the result is fully verifiable."
          },
          {
            "type": "heading",
            "text": "What Cipher Market does"
          },
          {
            "type": "paragraph",
            "text": "Cipher Market lets you place orders, discover prices, and complete trades without exposing your strategy. It protects the information that matters during execution while still proving, after the fact, that every trade was matched and settled correctly."
          },
          {
            "type": "cards",
            "items": [
              {
                "title": "Confidential orders",
                "text": "Order size, price, and direction stay private during execution, so they cannot be exploited by observers."
              },
              {
                "title": "Private discovery",
                "text": "Explore markets and assess liquidity without revealing your own interest to the rest of the market."
              },
              {
                "title": "Fair execution",
                "text": "Because orders are hidden while they matter, no one can front run or sandwich your trade."
              },
              {
                "title": "Verifiable settlement",
                "text": "Every completed trade is settled onchain and can be independently checked by anyone."
              }
            ]
          },
          {
            "type": "heading",
            "text": "Core concepts"
          },
          {
            "type": "cards",
            "items": [
              {
                "title": "Order",
                "text": "Your instruction to buy or sell an asset at a chosen price or better. On Cipher Market the order is kept confidential until settlement."
              },
              {
                "title": "Order flow",
                "text": "The stream of orders moving through the market. Keeping it private prevents observers from trading ahead of you."
              },
              {
                "title": "Confidentiality window",
                "text": "The period during which your order details remain hidden. This is the window where public exposure would otherwise hurt you."
              },
              {
                "title": "Settlement",
                "text": "The moment your trade is finalised and recorded onchain, where the outcome becomes verifiable."
              }
            ]
          },
          {
            "type": "heading",
            "text": "How it works"
          },
          {
            "type": "paragraph",
            "text": "A trade on Cipher Market moves through a clear lifecycle. You stay in control of your wallet at every step, and the protocol handles confidentiality and settlement for you."
          },
          {
            "type": "steps",
            "items": [
              {
                "title": "Connect your wallet",
                "text": "Open Cipher Market and authorise a session with your self custody wallet. Your keys never leave your control."
              },
              {
                "title": "Explore the market",
                "text": "Review available assets and assess conditions. Your browsing does not reveal your intentions to other participants."
              },
              {
                "title": "Create a confidential order",
                "text": "Choose what you want to trade, the amount, and your price. These details are submitted privately rather than broadcast to a public book."
              },
              {
                "title": "Private matching",
                "text": "The protocol matches compatible orders without exposing the underlying details to the wider market."
              },
              {
                "title": "Settlement onchain",
                "text": "When a match completes, the trade settles onchain and the assets move directly between wallets."
              },
              {
                "title": "Verify the result",
                "text": "You and anyone else can confirm onchain that the trade settled correctly, even though the order was private."
              }
            ]
          },
          {
            "type": "heading",
            "text": "A typical trading session"
          },
          {
            "type": "paragraph",
            "text": "Imagine you want to acquire a sizable position without moving the market against yourself. On a public exchange, your large order would be visible and others would buy ahead of you, pushing the price up. On Cipher Market, you submit the order confidentially. The market cannot see your size or intent, so you are not front run. Once the trade settles, the record is onchain and provable, giving you both privacy during execution and transparency after it."
          },
          {
            "type": "heading",
            "text": "Who it is for"
          },
          {
            "type": "cards",
            "items": [
              {
                "title": "Active traders",
                "text": "People who trade frequently and do not want their strategies copied or anticipated."
              },
              {
                "title": "Desks and funds",
                "text": "Teams moving larger size that need to avoid market impact and information leakage."
              },
              {
                "title": "Privacy minded users",
                "text": "Anyone who believes their financial activity should not be a public broadcast."
              }
            ]
          },
          {
            "type": "heading",
            "text": "Privacy model"
          },
          {
            "type": "paragraph",
            "text": "Cipher Market keeps sensitive order information confidential during execution and reveals only what is necessary for settlement. The goal is to protect you exactly when exposure would be harmful, without sacrificing the ability to verify outcomes."
          },
          {
            "type": "list",
            "ordered": false,
            "items": [
              "Stays private: your order size, price, and direction during the confidentiality window.",
              "Becomes settled: the completed trade is recorded onchain so it can be verified.",
              "Always provable: anyone can confirm that settlement followed the rules, even without seeing the original order."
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
              "Protection from front running, because your order is hidden while it is most vulnerable.",
              "No strategy leakage, because observers cannot reconstruct your intentions from a public book.",
              "Confidence in outcomes, because settlement is verifiable onchain."
            ]
          },
          {
            "type": "callout",
            "tone": "info",
            "text": "Cipher Market is live. You can open it directly from the ecosystem home or from the launch button in the navigation.",
            "title": "Try Cipher Market"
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
            "text": "Blind Auction is an application for running sealed bid auctions onchain. Every bid is kept private during the bidding phase and revealed only when bidding closes, which means no participant can see or react to another bid while it still matters."
          },
          {
            "type": "paragraph",
            "text": "In a normal open auction, bidders watch each other and adjust in real time. This turns the auction into a reaction game rather than an honest expression of value. Blind Auction removes that dynamic by keeping all bids confidential until the reveal, so the outcome reflects what each participant truly intended to pay."
          },
          {
            "type": "heading",
            "text": "What Blind Auction does"
          },
          {
            "type": "paragraph",
            "text": "Blind Auction lets a seller offer an asset and lets bidders compete fairly without revealing their bids to one another. It guarantees that bids stay sealed during the sensitive phase, then settles the result onchain so everyone can verify the winner and the price."
          },
          {
            "type": "cards",
            "items": [
              {
                "title": "Sealed bids",
                "text": "Bids are committed privately and remain hidden from everyone, including other bidders, during the bidding phase."
              },
              {
                "title": "Fair price discovery",
                "text": "Because no one can see competing bids, each participant bids their true value rather than reacting to others."
              },
              {
                "title": "No front running",
                "text": "Hidden bids cannot be observed and beaten at the last moment, which removes sniping and manipulation."
              },
              {
                "title": "Verifiable outcome",
                "text": "The winning bid and final price are settled onchain and can be checked by anyone."
              }
            ]
          },
          {
            "type": "heading",
            "text": "Core concepts"
          },
          {
            "type": "cards",
            "items": [
              {
                "title": "Sealed bid",
                "text": "A bid that is committed in a way that hides its value until the reveal phase."
              },
              {
                "title": "Commit phase",
                "text": "The period during which bidders submit their sealed bids. Values stay private."
              },
              {
                "title": "Reveal phase",
                "text": "The period after bidding closes during which bids are opened according to the protocol rules."
              },
              {
                "title": "Settlement",
                "text": "The final step where the winning bid is determined and recorded onchain."
              }
            ]
          },
          {
            "type": "heading",
            "text": "How an auction works"
          },
          {
            "type": "paragraph",
            "text": "An auction on Blind Auction moves through distinct phases. Each phase has a clear purpose, and confidentiality is preserved exactly when it is needed."
          },
          {
            "type": "steps",
            "items": [
              {
                "title": "Auction is created",
                "text": "A seller defines the asset and the auction rules, including how long bidding stays open."
              },
              {
                "title": "Commit phase",
                "text": "During bidding, each participant submits a sealed bid. The value is hidden from everyone, so no one can react to it."
              },
              {
                "title": "Bidding closes",
                "text": "When the commit phase ends, no further bids are accepted, locking in everyone's intent."
              },
              {
                "title": "Reveal phase",
                "text": "Bids are revealed according to the protocol rules so the outcome can be determined."
              },
              {
                "title": "Settlement onchain",
                "text": "The highest valid bid wins and the result settles onchain for everyone to verify."
              }
            ]
          },
          {
            "type": "heading",
            "text": "Bidding as a participant"
          },
          {
            "type": "paragraph",
            "text": "As a bidder, you decide the maximum you are willing to pay and submit it as a sealed bid. You do not need to watch the auction or react to others, because no one can see your bid and you cannot see theirs. When the auction settles, you either win at the determined price or your bid simply did not prevail. There is no advantage to waiting or sniping."
          },
          {
            "type": "heading",
            "text": "Offering an asset as a seller"
          },
          {
            "type": "paragraph",
            "text": "As a seller, you create an auction, set the rules, and let the protocol handle the rest. Because bids are sealed and the outcome is provable, you receive a fair result that reflects genuine demand rather than gamesmanship."
          },
          {
            "type": "heading",
            "text": "Privacy model"
          },
          {
            "type": "list",
            "ordered": false,
            "items": [
              "Stays private: every bid value during the commit phase.",
              "Becomes visible: bids are opened in the reveal phase so the winner can be determined.",
              "Always provable: the winning bid and price are verifiable onchain."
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
              "Honest bids, because participants express true value instead of reacting to others.",
              "No sniping, because bids are hidden while they are most sensitive.",
              "Trustworthy results, because the outcome is settled and verifiable onchain."
            ]
          },
          {
            "type": "callout",
            "tone": "info",
            "text": "Blind Auction is live. You can open it directly from the ecosystem home or from the launch button in the navigation.",
            "title": "Try Blind Auction"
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
            "text": "Cipher Lend is a private lending and borrowing application. Suppliers deposit assets to earn yield, and borrowers lock collateral to borrow against it, all while keeping their individual positions confidential."
          },
          {
            "type": "paragraph",
            "text": "Public lending markets expose every position. Large borrowers can be targeted, liquidation levels can be tracked, and strategies can be copied. Cipher Lend keeps your position private while keeping the overall health of the system transparent and provable, so users are protected without weakening trust in the protocol."
          },
          {
            "type": "heading",
            "text": "What Cipher Lend does"
          },
          {
            "type": "paragraph",
            "text": "Cipher Lend connects people who want to earn yield on idle assets with people who want to borrow. It manages collateral, interest, and risk according to clear rules, and it keeps each participant's position confidential while proving that the system as a whole remains solvent."
          },
          {
            "type": "cards",
            "items": [
              {
                "title": "Supply to earn",
                "text": "Deposit assets into a market and earn yield from borrowers who pay interest."
              },
              {
                "title": "Borrow against collateral",
                "text": "Lock collateral and borrow assets up to a safe limit defined by the protocol."
              },
              {
                "title": "Confidential positions",
                "text": "Your balances, collateral, and borrowing stay private to protect you from targeting and copying."
              },
              {
                "title": "Verifiable solvency",
                "text": "The protocol can prove it remains healthy and fully backed without exposing individual users."
              }
            ]
          },
          {
            "type": "heading",
            "text": "Core concepts"
          },
          {
            "type": "cards",
            "items": [
              {
                "title": "Supply",
                "text": "Assets you deposit into a market to earn yield. You can withdraw within the limits of available liquidity."
              },
              {
                "title": "Collateral",
                "text": "Assets you lock to secure a loan. Collateral protects the protocol if a borrower cannot repay."
              },
              {
                "title": "Borrow limit",
                "text": "The maximum you can borrow against your collateral, set by the protocol to keep positions safe."
              },
              {
                "title": "Health of a position",
                "text": "A measure of how safe a borrowing position is. If it falls too low, the position can be liquidated."
              },
              {
                "title": "Liquidation",
                "text": "The process that protects the protocol by closing a position that has become unsafe."
              },
              {
                "title": "Interest and yield",
                "text": "Borrowers pay interest over time, and that interest is what suppliers earn as yield."
              }
            ]
          },
          {
            "type": "heading",
            "text": "How supplying works"
          },
          {
            "type": "steps",
            "items": [
              {
                "title": "Connect your wallet",
                "text": "Open Cipher Lend and authorise a session with your self custody wallet."
              },
              {
                "title": "Choose a market",
                "text": "Select the asset you want to supply and review its current conditions."
              },
              {
                "title": "Deposit assets",
                "text": "Supply your assets into the market. You begin earning yield from borrower interest."
              },
              {
                "title": "Withdraw when ready",
                "text": "Withdraw your supplied assets, subject to available liquidity, at any time."
              }
            ]
          },
          {
            "type": "heading",
            "text": "How borrowing works"
          },
          {
            "type": "steps",
            "items": [
              {
                "title": "Lock collateral",
                "text": "Deposit collateral that secures your loan and determines how much you can borrow."
              },
              {
                "title": "Borrow within your limit",
                "text": "Borrow assets up to the safe limit defined by your collateral and the protocol rules."
              },
              {
                "title": "Maintain your position",
                "text": "Keep your position healthy by managing your collateral and borrowing over time."
              },
              {
                "title": "Repay and unlock",
                "text": "Repay what you borrowed to unlock and withdraw your collateral."
              }
            ]
          },
          {
            "type": "heading",
            "text": "Managing a position"
          },
          {
            "type": "paragraph",
            "text": "After you borrow, you are responsible for keeping your position healthy. If the value of your collateral falls relative to your borrowing, your position becomes riskier. You can add collateral or repay part of your loan to restore safety. Cipher Lend keeps your specific position confidential, so you can manage risk without revealing your levels to others who might act against you."
          },
          {
            "type": "heading",
            "text": "Liquidations"
          },
          {
            "type": "paragraph",
            "text": "If a position becomes unsafe, the protocol allows it to be liquidated to protect suppliers and the system. Cipher Lend is designed so that the rules of liquidation are clear and provable while the details of individual positions remain private. This protects users from being targeted while still guaranteeing the protocol stays solvent."
          },
          {
            "type": "heading",
            "text": "Who it is for"
          },
          {
            "type": "cards",
            "items": [
              {
                "title": "Suppliers",
                "text": "People who want to earn yield on assets they are not actively using."
              },
              {
                "title": "Borrowers",
                "text": "People who want liquidity without selling their assets, while keeping their position private."
              },
              {
                "title": "Risk aware users",
                "text": "Anyone who wants the protections of transparent solvency without exposing their personal strategy."
              }
            ]
          },
          {
            "type": "heading",
            "text": "Privacy model"
          },
          {
            "type": "list",
            "ordered": false,
            "items": [
              "Stays private: your individual balances, collateral, and borrowing.",
              "Stays provable: the overall health and solvency of the protocol.",
              "Always verifiable: that the rules for interest, limits, and liquidation were applied correctly."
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
              "Protection from targeting, because your borrowing levels are not public.",
              "Confidence for suppliers, because solvency is provable even though positions are private.",
              "Fair and predictable rules, because interest, limits, and liquidations follow verifiable logic."
            ]
          },
          {
            "type": "callout",
            "tone": "info",
            "text": "Cipher Lend is live. You can open it directly from the ecosystem home or from the launch button in the navigation.",
            "title": "Try Cipher Lend"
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
