import { Project } from '../types/projectTypes';

export const projects: Project[] = [
  // ─── 01. SAP Joule Integration with SAP Ariba SLP (Genting Malaysia Berhad) ───
  {
    id: 1,
    slug: 'sap-joule-ariba-slp',
    title: 'SAP Joule Integration with SAP Ariba SLP',
    subtitle: 'Connecting SAP’s AI assistant (Joule) with SAP Ariba so procurement teams can ask questions and trigger supplier tasks in plain language.',
    role: 'SAP BTP Associate',
    domain: 'Procurement AI · Genting Malaysia Berhad',
    platform: 'SAP BTP · SAP Joule · SAP Ariba SLP',
    stackSummary: 'SAP BTP · SAP Joule · SAP Ariba SLP · IAS / IPS · OIDC · SAP Build Work Zone',
    heroImage: '/images/sap_joule_ariba.jpg',
    github: undefined,
    liveDemo: undefined,
    plainEnglishOverview: 'Think of this like hiring a helpful office assistant who knows how to walk through your company’s procurement software for you. I set up the security passes, digital bridges, and permissions inside SAP’s cloud so staff at Genting Malaysia Berhad can simply chat with SAP Joule instead of clicking through ten different Ariba screens.',
    overview: [
      'For Genting Malaysia Berhad, I connected SAP Joule (SAP’s built-in AI helper) directly to SAP Ariba and SAP Ariba Supplier Lifecycle and Performance (SLP) on SAP Business Technology Platform (SAP BTP).',
      'Once wired together, buyers and supplier managers can open their everyday company portal, type what they need in plain English—for instance, checking a supplier onboarding status or starting a sourcing task—and Joule securely talks to Ariba on their behalf using their exact company login.'
    ],
    problem: [
      'Procurement teams spent too much time hunting through menus across separate SAP Ariba screens to find supplier statuses and run routine sourcing checks.',
      'Even though SAP offers Joule for conversational help, Joule and Ariba sit in different cloud compartments. If even one piece of identity trust, app ID, API permission, or Work Zone portal sync doesn’t line up, Joule refuses to connect or silently fails to load Ariba tasks.'
    ],
    goals: [
      'Let procurement staff talk to SAP Ariba SLP in plain language through SAP Joule',
      'Make sure single sign-on works smoothly so a user’s login carries over from the portal straight into Ariba',
      'Register dedicated Ariba API apps and set up BTP destinations with verified HTTP 200 connections',
      'Line up Work Zone content sync and Joule formations so every part loads reliably',
      'Build a repeatable verification checklist covering login trust, connectivity, and portal readiness'
    ],
    myRole: [
      'Configured SAP BTP subaccount services, single sign-on (IAS/IPS), OIDC trust, and SAP Build Work Zone',
      'Registered SAP Ariba apps, requested Sourcing CDM API access, and set up the BTP connection destinations',
      'Built and tuned the SAP Joule formations that pair the company portal with Ariba SLP',
      'Tracked down and fixed login errors, mismatched client IDs, and stalled portal content syncs',
      'Verified all three launch checks: HTTP 200 destination responses, healthy Work Zone provider sync, and active Joule formations'
    ],
    erArchitecture: {
      plainEnglishSummary: 'Everything splits into five clear parts: the employee portal you log into, the security guard that checks who you are, the SAP cloud router holding connection addresses, the AI brain (Joule), and SAP Ariba where supplier records actually live.',
      entities: [
        {
          id: 'user-portal',
          name: 'Work Zone Portal',
          kind: 'Frontend',
          summary: 'The home page procurement staff open in their browser every morning.',
          occupiedBy: [
            'Company launchpad tiles and menus',
            'Embedded SAP Joule chat window',
            'Synced content catalog entries from Ariba',
            'User session state in browser'
          ]
        },
        {
          id: 'identity-guard',
          name: 'IAS / IPS Identity Trust',
          kind: 'External',
          summary: 'Checks employee identity once and passes verified OIDC tokens between systems.',
          occupiedBy: [
            'Employee user IDs & department groups',
            'OIDC trust certificates & metadata',
            'Client IDs & audience claims',
            'Single Sign-On (SSO) rules'
          ]
        },
        {
          id: 'btp-hub',
          name: 'BTP Subaccount & Destinations',
          kind: 'Service',
          summary: 'Holds the digital phonebook and security keys connecting SAP BTP to Ariba.',
          occupiedBy: [
            'Named HTTP destinations to Ariba endpoints',
            'Registered Ariba API Client ID & Secret',
            'Joule Formation config linking portal + Ariba',
            'HTTP 200 connection health status'
          ]
        },
        {
          id: 'joule-ai',
          name: 'SAP Joule Runtime',
          kind: 'AI Model',
          summary: 'Understands plain-English procurement questions and picks the right Ariba action.',
          occupiedBy: [
            'Natural-language intent matching',
            'Ariba & SLP assistant skills',
            'Active user context & session token',
            'Formatted answers returned to chat'
          ]
        },
        {
          id: 'ariba-slp',
          name: 'SAP Ariba & SLP + CDM API',
          kind: 'Database',
          summary: 'The underlying system of record holding suppliers, sourcing events, and compliance forms.',
          occupiedBy: [
            'Sourcing Common Data Model (CDM) APIs',
            'Registered Ariba API Application profile',
            'Supplier profiles, onboarding & qualification status',
            'Purchasing and sourcing workflow records'
          ]
        }
      ],
      relations: [
        {
          from: 'Work Zone Portal',
          to: 'IAS / IPS Identity Trust',
          cardinality: 'N : 1',
          action: 'signs user in once via OIDC trust'
        },
        {
          from: 'Work Zone Portal',
          to: 'SAP Joule Runtime',
          cardinality: '1 : N',
          action: 'opens chat and passes user prompt + session token'
        },
        {
          from: 'SAP Joule Runtime',
          to: 'BTP Subaccount & Destinations',
          cardinality: '1 : 1',
          action: 'reads Joule Formation & target Ariba destination'
        },
        {
          from: 'BTP Subaccount & Destinations',
          to: 'SAP Ariba & SLP + CDM API',
          cardinality: '1 : N',
          action: 'authenticates with Client ID and calls CDM APIs (HTTP 200)'
        },
        {
          from: 'SAP Ariba & SLP + CDM API',
          to: 'Work Zone Portal',
          cardinality: 'N : 1',
          action: 'returns supplier data and syncs portal content catalog'
        }
      ]
    },
    architectureFlows: [
      {
        title: 'How Login & Trust Carry Through',
        nodes: [
          { label: 'Procurement User' },
          { label: 'SAP Build Work Zone' },
          { label: 'IAS / IPS (OIDC Trust)' },
          { label: 'SAP BTP Subaccount' },
          { label: 'SAP Joule Formation' }
        ]
      },
      {
        title: 'How a Question Reaches Ariba SLP',
        nodes: [
          { label: 'User Asks Question in Joule' },
          { label: 'BTP Destination (HTTP 200)' },
          { label: 'Registered Ariba App' },
          { label: 'Sourcing CDM API' },
          { label: 'Ariba SLP Supplier Data' }
        ]
      }
    ],
    technicalSections: [
      {
        title: '1. Getting Login & Work Zone Sync Right (IAS / IPS + OIDC)',
        content: [
          'For an employee to chat with Joule without logging in twice, the portal (SAP Build Work Zone) and the security layer (IAS and IPS) have to agree on exactly who that user is. I wired up OIDC trust certificates and user provisioning rules so user IDs flow cleanly across domains without token rejection.',
          'Once trust was solid, I checked the Work Zone content provider connection so Ariba tiles and Joule assistant metadata synced properly into the unified launchpad.'
        ]
      },
      {
        title: '2. Registering Ariba APIs & Testing BTP Destinations',
        content: [
          'Next, I registered dedicated API applications inside SAP Ariba and enabled Sourcing Common Data Model (CDM) API access so Joule has an approved doorway into supplier and sourcing records.',
          'In SAP BTP, I built the connecting destinations using those client credentials and ran live connection tests until every path returned a clean HTTP 200 OK.'
        ]
      },
      {
        title: '3. Pairing Everything in Joule Formations & Fixing Sync Blockers',
        content: [
          'With login and API connections working, I created SAP Joule formations to bind the Work Zone launchpad and Ariba SLP together. Along the way I traced down real cross-cloud hiccups—client-ID mismatches between Ariba and BTP, plus Work Zone content sync delays.',
          'Before sign-off, I checked three non-negotiable green lights: destination connectivity (HTTP 200), healthy Work Zone provider sync, and active Joule formation status.'
        ]
      }
    ],
    engineeringDecisions: [
      {
        question: 'Why run login through IAS/IPS OIDC instead of local subaccount accounts?',
        answer: 'Joule and Ariba run in separate cloud systems. Using one central OIDC identity setup prevents mismatched user names or blocked tokens when Joule opens Ariba records for the user.'
      },
      {
        question: 'Why check Destinations, Work Zone sync, and Joule Formations as three separate steps?',
        answer: 'In enterprise SAP setups, an API key can work fine while portal content sync is stuck. Checking each layer one by one shows immediately whether an error is a password problem, a portal sync issue, or a formation bug.'
      }
    ],
    challenges: [
      {
        challenge: 'Blocked API calls caused by Client-ID mismatches across Ariba, IAS OIDC, and BTP Destinations.',
        solution: 'Went line by line comparing registered Ariba app Client IDs against OIDC trust certificates and BTP Destination fields until every test ping returned HTTP 200.'
      },
      {
        challenge: 'Joule not showing Ariba features inside Work Zone due to stale portal content sync.',
        solution: 'Audited the Work Zone content provider health logs, restarted the sync cleanly alongside the Joule formation, and verified provider status was green.'
      }
    ],
    endToEndFlow: [
      { label: 'Employee Signs In', description: 'Opens SAP Build Work Zone and gets verified once by IAS/IPS OIDC trust.' },
      { label: 'Question Asked', description: 'Types a procurement or supplier request inside SAP Joule.' },
      { label: 'Formation Match', description: 'Joule formation picks the connected Ariba SLP capability.' },
      { label: 'Secure Relay', description: 'BTP Destination forwards the request with registered Client credentials (HTTP 200).' },
      { label: 'Live Answer', description: 'Sourcing CDM API fetches supplier details from Ariba SLP and displays the result.' }
    ],
    techStack: [
      { category: 'SAP AI & Launchpad', items: ['SAP Joule', 'SAP Build Work Zone', 'SAP BTP'] },
      { category: 'Procurement & APIs', items: ['SAP Ariba', 'SAP Ariba SLP', 'Sourcing CDM API', 'Ariba APIs', 'BTP Destinations'] },
      { category: 'Identity & Security', items: ['SAP IAS', 'SAP IPS', 'OIDC Trust', 'Joule Formations'] }
    ],
    outcome: [
      'Connected SAP Joule to SAP Ariba and Ariba SLP on SAP BTP for Genting Malaysia Berhad',
      'Enabled natural-language questions across sourcing, purchasing, and supplier management workflows',
      'Passed all readiness checks: HTTP 200 destination pings, Work Zone provider sync, and active Joule formations',
      'Solved cross-service authentication, client-ID mismatch, and content sync bugs end to end'
    ],
    learnings: [
      'When two large enterprise clouds talk to each other, half the job is making sure the user ID and client ID look identical at every doorway.',
      'Having a simple 3-step health check—login, destination HTTP 200, and portal sync—cuts debugging time dramatically.'
    ]
  },

  // ─── 02. SAP BTP Observability Lens (BTP Lens) ───
  {
    id: 2,
    slug: 'btp-lens',
    title: 'SAP BTP Observability Lens (BTP Lens)',
    subtitle: 'One clear dashboard that shows which SAP cloud apps are running, how much memory they use, and roughly what each app costs across multiple global accounts.',
    role: 'SAP BTP & Full-Stack Developer',
    domain: 'Cloud Cost & App Health · SAP BTP',
    platform: 'SAP BTP Cloud Foundry · SAP CAP · SAPUI5',
    stackSummary: 'SAP CAP · Node.js · OData V4 · SAPUI5 · SAP BTP UAS API · Cloud Foundry API v3',
    heroImage: '/images/btp_lens.jpg',
    github: undefined,
    liveDemo: undefined,
    plainEnglishOverview: 'Picture an electricity bill that only shows your total house cost—never which appliance used the power. SAP BTP tells you your subaccount cost, but hides which individual app caused it. BTP Lens bridges SAP’s billing API and Cloud Foundry’s live app stats so managers see real app names, health status, CPU/RAM load, and estimated app-by-app cost on one screen.',
    overview: [
      'Organizations running SAP Business Technology Platform across multiple teams often have several Global Accounts and dozens of Cloud Foundry apps running side by side.',
      'I built SAP BTP Observability Lens (BTP Lens) using SAP CAP (Node.js) and SAPUI5 to pull billing, usage, and live Cloud Foundry app health into one clean 5-tab workspace—turning confusing cryptic app IDs (GUIDs) into real app names, space labels, anomaly alerts, and estimated per-app cloud costs.'
    ],
    problem: [
      'SAP’s standard billing APIs report container runtime usage by cryptic 36-character GUIDs rather than readable app names, and cost breakdowns stop at the subaccount level—leaving teams unable to see which specific app is driving up the bill.',
      'Checking whether an app stopped, ran near its memory limit, or spiked in usage meant bouncing between BTP Cockpit tabs and Cloud Foundry CLI commands across separate accounts.'
    ],
    goals: [
      'Monitor usage, subaccount spend, and Cloud Foundry app health across multiple BTP Global Accounts from a single dashboard',
      'Translate cryptic app GUIDs into real app names, spaces, and team labels automatically',
      'Estimate per-app cloud cost by splitting container bills fairly according to each app’s memory-hour consumption',
      'Flag stopped apps, tight memory quotas, or unusual usage spikes right inside a header alert bell',
      'Allow one-click CSV exports and interactive visual charts for finance and engineering reviews'
    ],
    myRole: [
      'Built the SAP CAP (Node.js) backend service exposing 4 OData V4 actions: fetchUsage, fetchCost, fetchApps, and fetchAppCost',
      'Integrated SAP BTP Usage and Accounting Service (UAS) REST APIs using OAuth2 client credentials per Global Account',
      'Connected Cloud Foundry Platform API v3 to resolve app/space GUIDs and fetch live process CPU, memory, and quota metrics',
      'Designed the proportional app-level cost allocation formula over linux-container usage blocks and memory-per-hour metrics',
      'Built the 5-tab SAPUI5 dashboard (Usage Monitor, Cost Analysis, Reporting with 8 charts, App Cost Estimate, CF Apps) plus the alert bell'
    ],
    erArchitecture: {
      plainEnglishSummary: 'Data moves through four main stores/entities: your private global account config file, the SAP CAP Node.js backend that merges billing and live app metrics, SAP’s external billing & Cloud Foundry APIs, and the 5-tab SAPUI5 web dashboard.',
      entities: [
        {
          id: 'admin-ui',
          name: 'SAPUI5 Dashboard (btplensev2)',
          kind: 'Frontend',
          summary: 'The 5-tab browser workspace managers use to inspect apps, alerts, charts, and costs.',
          occupiedBy: [
            'Header Notification Bell (stopped apps & spikes)',
            'Tab 1: Usage Monitor + CSV Download',
            'Tab 2: Cost Analysis (subaccounts & services)',
            'Tab 3: Reporting (8 interactive charts)',
            'Tab 4 & 5: App Cost Estimate + Live CF Apps'
          ]
        },
        {
          id: 'cap-odata',
          name: 'CAP Service (uasService)',
          kind: 'Service',
          summary: 'The Node.js middle layer that fetches, combines, caches tokens, and calculates app costs.',
          occupiedBy: [
            'OData action fetchUsage(fromDate, toDate)',
            'OData action fetchCost(fromDate, toDate)',
            'OData action fetchApps() + GUID name lookup',
            'OData action fetchAppCost() proportional splitter',
            'Auto-refresh CF token cache + 401 retry logic'
          ]
        },
        {
          id: 'accounts-store',
          name: 'Account Keys & CF Config',
          kind: 'Database',
          summary: 'Holds git-ignored multi-account credentials so secrets never get hardcoded in code.',
          occupiedBy: [
            'srv/accounts.json (GLOBAL_ACCOUNTS array)',
            'OAuth2 authUrl, clientId, clientSecret',
            'UAS usageUrl and costUrl per Global Account',
            'Cloud Foundry API binding (BTPLense-cf-api)'
          ]
        },
        {
          id: 'sap-uas',
          name: 'SAP BTP UAS REST API',
          kind: 'External',
          summary: 'SAP’s official billing and metering system returning monthly usage and subaccount charges.',
          occupiedBy: [
            'GET /reports/v1/monthlyUsage (per-app GUID blocks)',
            'GET /reports/v1/monthlySubaccountsCost (cloud spend)',
            'runtime_memory_in_16_gb_blocks & persistent blocks',
            'Currency & linux-container service line items'
          ]
        },
        {
          id: 'cf-api',
          name: 'Cloud Foundry Platform API v3',
          kind: 'External',
          summary: 'The live container runtime showing which apps exist right now and how healthy they are.',
          occupiedBy: [
            'GET /v3/apps?guids=... (GUID -> readable app name)',
            'GET /v3/spaces?guids=... (GUID -> space name)',
            'GET /v3/apps/:guid/processes/web/stats',
            'Live state (STARTED/STOPPED), instances, CPU %, RAM vs quota'
          ]
        }
      ],
      relations: [
        {
          from: 'SAPUI5 Dashboard (btplensev2)',
          to: 'CAP Service (uasService)',
          cardinality: '1 : 4',
          action: 'calls OData V4 actions for Usage, Cost, CF Apps & App Cost'
        },
        {
          from: 'CAP Service (uasService)',
          to: 'Account Keys & CF Config',
          cardinality: '1 : N',
          action: 'loads Global Account OAuth2 keys & CF API tokens safely'
        },
        {
          from: 'CAP Service (uasService)',
          to: 'SAP BTP UAS REST API',
          cardinality: 'N : 1',
          action: 'fetches monthly usage blocks & subaccount container spend'
        },
        {
          from: 'CAP Service (uasService)',
          to: 'Cloud Foundry Platform API v3',
          cardinality: '1 : N',
          action: 'resolves GUIDs to app names and reads live CPU/memory health'
        },
        {
          from: 'CAP Service (uasService)',
          to: 'SAPUI5 Dashboard (btplensev2)',
          cardinality: '1 : N',
          action: 'returns merged app names, cost estimates & anomaly alerts'
        }
      ]
    },
    architectureFlows: [
      {
        title: 'Multi-Account Billing & Usage Sync',
        nodes: [
          { label: 'srv/accounts.json' },
          { label: 'OAuth2 Client Token' },
          { label: 'SAP BTP UAS REST API' },
          { label: 'CAP Node.js Aggregator' },
          { label: 'Usage & Cost Tables' }
        ]
      },
      {
        title: 'App Name Resolution & Cost Attribution',
        nodes: [
          { label: 'UAS App GUIDs' },
          { label: 'CF API v3 (/v3/apps)' },
          { label: 'Subaccount Container Cost' },
          { label: 'Proportional Memory Split' },
          { label: 'Per-App Cost + Live Health' }
        ]
      }
    ],
    technicalSections: [
      {
        title: '1. Estimating What Each Individual App Costs',
        content: [
          'SAP BTP gives you a total bill for Cloud Foundry containers (`linux-container`) per subaccount, while separate monthly usage reports record how many 16 GB memory-hour blocks each app GUID consumed.',
          'Inside `fetchAppCost`, my CAP backend pulls both datasets, links GUIDs to real app names using Cloud Foundry API v3, and splits the subaccount’s container bill fairly based on each app’s share of runtime and persistent memory usage.'
        ],
        codeExample: {
          language: 'javascript',
          label: 'Proportional App-Level Cost Calculation (srv/service.js)',
          code: `// Fairly divide each subaccount's linux-container spend across apps
const appUsage =
  runtimeMemory16GbBlocks + persistentMemory16GbBlocks || memoryPerHourFallback;

const estimatedAppCost =
  subaccountTotalUsage > 0
    ? (appUsage / subaccountTotalUsage) * subaccountContainerCost
    : 0;`,
          explanation: 'Turns raw subaccount billing totals into clear app-by-app cost estimates without modifying SAP’s underlying billing format.'
        }
      },
      {
        title: '2. Seamless Cloud Foundry Auth (Cloud + Local Laptop)',
        content: [
          'In production on SAP BTP, the app reads Cloud Foundry credentials from its bound `BTPLense-cf-api` user-provided service. During local development on my machine, it falls back cleanly to the local `~/.cf/config.json` refresh token.',
          'Tokens are cached in memory and automatically refreshed whenever Cloud Foundry returns an expired-session `401`.'
        ]
      },
      {
        title: '3. Five Focused Views + Live Alert Bell',
        content: [
          'The SAPUI5 interface (`View1.view.xml`) avoids overwhelming operators: Tab 1 tracks multi-account usage with CSV export, Tab 2 breaks down subaccount & service costs, Tab 3 displays 8 comparison charts, Tab 4 ranks cost per app, and Tab 5 watches live container status (`STARTED`/`STOPPED`), CPU %, and RAM quota usage—triggering the header bell badge when an app goes down or spikes.'
        ]
      }
    ],
    engineeringDecisions: [
      {
        question: 'Why store account credentials in a git-ignored JSON / CF user-provided service instead of database rows?',
        answer: 'Multi-account API secrets should never touch Git or require database migrations just to onboard a new Global Account. Adding or rotating an account only updates `srv/accounts.json` or the `BTPLense-cf-api` binding.'
      },
      {
        question: 'Why combine SAP UAS billing data with live Cloud Foundry v3 stats in the backend?',
        answer: 'UAS billing metrics have a 1–2 day reporting rhythm and only use cryptic GUIDs, while CF API v3 knows human-readable app names and second-by-second memory/CPU usage. Merging them in Node.js gives the browser one clean, fast payload.'
      }
    ],
    challenges: [
      {
        challenge: 'Cloud Foundry monthly usage metrics identify apps strictly by raw GUIDs rather than readable names.',
        solution: 'Batched `/v3/apps?guids=...` and `/v3/spaces?guids=...` lookups in the CAP handler to map GUIDs back to app and space names automatically.'
      },
      {
        challenge: 'Billing APIs only summarize total container spend per subaccount rather than per application.',
        solution: 'Combined `linux-container` subaccount costs with per-app 16 GB memory-block usage to compute transparent proportional app-level cost shares.'
      }
    ],
    endToEndFlow: [
      { label: 'Pick Date Range', description: 'Admin opens BTP Lens in the browser and picks a billing period or clicks Refresh Apps.' },
      { label: 'Multi-Account Auth', description: 'CAP backend loads Global Account keys from accounts.json and gets OAuth2 tokens.' },
      { label: 'Pull Usage & Cost', description: 'Calls SAP BTP UAS APIs for monthly usage blocks and subaccount container spend.' },
      { label: 'Resolve Names & Health', description: 'Calls CF API v3 to translate app GUIDs into names and gather CPU, RAM, and run state.' },
      { label: 'Show Alerts & Charts', description: 'SAPUI5 renders the 5 monitoring tabs, 8 charts, CSV export, and header alert bell.' }
    ],
    techStack: [
      { category: 'SAP Backend & Cloud', items: ['SAP CAP (@sap/cds v9)', 'Node.js', 'OData V4', 'SAP BTP Cloud Foundry', 'MTA (mta.yaml)'] },
      { category: 'APIs & Auth', items: ['SAP BTP UAS REST API', 'Cloud Foundry API v3', 'OAuth2 Client Credentials', 'BTPLense-cf-api'] },
      { category: 'Frontend', items: ['SAPUI5 (btplensev2)', 'XML Views', 'Interactive Charts (8 Views)', 'CSV Export'] }
    ],
    outcome: [
      'Unified usage, subaccount cost, app cost estimation, and live container health across multiple BTP Global Accounts into one tool',
      'Replaced cryptic Cloud Foundry app GUIDs with clear app and space names across every report and table',
      'Delivered proportional per-app cost visibility on top of standard SAP BTP subaccount container billing',
      'Added automated anomaly checks (stopped apps, memory pressure, spikes) directly inside the header notification bell plus one-click CSV export'
    ],
    learnings: [
      'Billing tools become truly useful to non-finance engineers only when cryptic resource IDs are translated back to real application and team names.',
      'Caching short-lived tokens with clean 401 retry handling makes multi-account API aggregators feel snappy and dependable.'
    ]
  },

  // ─── 03. Master Data Repository & Governance Platform ───
  {
    id: 3,
    slug: 'mdr',
    title: 'Master Data Repository & Governance Platform',
    subtitle: 'One clean approval hub where company vendor, product, and cost-center data gets checked for errors and duplicates before entering SAP S/4HANA.',
    role: 'AI & Full-Stack Engineer',
    domain: 'Enterprise Data Quality · SAP BTP',
    platform: 'SAP BTP Cloud',
    stackSummary: 'SAP CAP · Node.js · CDS · SAP HANA Cloud · OData V4 · SAP Build Process Automation',
    heroImage: '/images/mdr_governance.jpg',
    github: undefined,
    liveDemo: undefined,
    plainEnglishOverview: 'Big companies often end up with the same supplier entered five slightly different ways ("Acme Corp", "ACME Inc.", "Akme Corp"). This SAP BTP platform works like a strict front-desk filter: anyone uploading a new supplier or Excel sheet gets instant typo/duplicate warnings, routes the request through manager approvals, and sends only clean, verified records into SAP S/4HANA.',
    overview: [
      'Built an enterprise master-data hub on SAP BTP that brings scattered Business Partner, Material, and Cost Center records into one place—handling data checks, manager sign-offs, and safe delivery into SAP S/4HANA.',
      'Instead of writing rigid separate programs for every new data type, the backend reads flexible rules stored in HANA tables so teams can add new forms, fields, and approval steps in minutes.'
    ],
    problem: [
      'Different departments entered supplier and product info into old systems using their own formats. That created messy duplicates, missing audit trails, and broken updates inside SAP S/4HANA.'
    ],
    goals: [
      'Keep all master data requests in one governed inbox instead of spreadsheets and emails',
      'Check every field automatically before someone hits submit',
      'Catch look-alike and sound-alike duplicate entries before they enter the ERP',
      'Route changes through multi-step manager approvals with full history logs',
      'Send only clean, approved records into SAP S/4HANA automatically'
    ],
    myRole: [
      'Designed the flexible configuration tables and SAP CAP (Node.js) backend on SAP HANA Cloud',
      'Built a 3-way similarity checker combining Levenshtein distance, Dice overlap, and Soundex phonetic matching',
      'Engineered fast bulk Excel upload validation that handles 20,000+ rows smoothly and highlights row errors',
      'Connected SAP Build Process Automation to handle step-by-step regional manager approvals',
      'Locked down permissions with SAP AppRouter, XSUAA login, and role-based access rules'
    ],
    erArchitecture: {
      plainEnglishSummary: 'Five core pieces share the work: the request screen for staff, the security gatekeeper, the rule & duplicate-checking engine inside SAP CAP, the HANA database storing config and audit history, and SAP S/4HANA receiving approved records.',
      entities: [
        {
          id: 'requester-ui',
          name: 'Request & Upload Portal',
          kind: 'Frontend',
          summary: 'Where staff type new vendor/product details or upload large Excel spreadsheets.',
          occupiedBy: [
            'Dynamic forms built from config rules',
            'Bulk Excel importer (20,000+ rows)',
            'Live duplicate warning popups',
            'Row-by-row error highlights'
          ]
        },
        {
          id: 'security-gate',
          name: 'AppRouter & XSUAA Security',
          kind: 'External',
          summary: 'Checks who is logged in and what cost centers or entities they are allowed to edit.',
          occupiedBy: [
            'User login session & JWT scopes',
            'Role-based & attribute-based permissions',
            'Cost-center and region filters'
          ]
        },
        {
          id: 'cap-engine',
          name: 'CAP Validation & Dedup Engine',
          kind: 'Service',
          summary: 'The brain in Node.js that checks rules, scores possible duplicates, and manages drafts.',
          occupiedBy: [
            'Runtime entity & field rule loader',
            '3-part similarity scorer (typo + word + phonetic)',
            'Chunked Excel background validator',
            'OData V4 API handlers'
          ]
        },
        {
          id: 'hana-db',
          name: 'SAP HANA Cloud Database',
          kind: 'Database',
          summary: 'Stores configuration rules, pending drafts, approved records, and every audit log.',
          occupiedBy: [
            'MDR_EntityConfig (fields, rules, stages)',
            'Master data records (Vendors, Materials, Cost Centers)',
            'Duplicate match scores & draft versions',
            'Immutable who-changed-what audit trail'
          ]
        },
        {
          id: 'bpa-erp',
          name: 'Approval Workflow -> S/4HANA',
          kind: 'Service',
          summary: 'Gets manager sign-offs via SAP Build Process Automation and pushes final data to ERP.',
          occupiedBy: [
            'Multi-tier regional manager inbox tasks',
            'Approve / Send-back decisions',
            'Clean OData syndication payload',
            'Target SAP S/4HANA master tables'
          ]
        }
      ],
      relations: [
        {
          from: 'Request & Upload Portal',
          to: 'AppRouter & XSUAA Security',
          cardinality: 'N : 1',
          action: 'verifies employee identity and access scope'
        },
        {
          from: 'AppRouter & XSUAA Security',
          to: 'CAP Validation & Dedup Engine',
          cardinality: '1 : N',
          action: 'forwards authorized draft or Excel batch'
        },
        {
          from: 'CAP Validation & Dedup Engine',
          to: 'SAP HANA Cloud Database',
          cardinality: '1 : N',
          action: 'reads field rules, compares existing names, saves drafts'
        },
        {
          from: 'CAP Validation & Dedup Engine',
          to: 'Approval Workflow -> S/4HANA',
          cardinality: '1 : 1',
          action: 'starts approval task once validation & dedup pass'
        },
        {
          from: 'Approval Workflow -> S/4HANA',
          to: 'SAP HANA Cloud Database',
          cardinality: '1 : N',
          action: 'marks record approved, logs audit entry, syncs to ERP'
        }
      ]
    },
    architectureFlows: [
      {
        title: 'Security & Application Layer',
        nodes: [
          { label: 'Frontend UI' },
          { label: 'SAP AppRouter' },
          { label: 'XSUAA Access Control' },
          { label: 'SAP CAP Service' },
          { label: 'CDS Models' },
          { label: 'SAP HANA Cloud' }
        ]
      },
      {
        title: 'Data Checking & Approval Pipeline',
        nodes: [
          { label: 'Form / Excel Input' },
          { label: 'Rule Checker' },
          { label: 'Duplicate Scorer' },
          { label: 'Manager Approval' },
          { label: 'S/4HANA Update' }
        ]
      }
    ],
    technicalSections: [
      {
        title: '1. Rule-Driven Setup Instead of Hard-Coded Forms',
        content: [
          'Instead of writing brand-new code whenever finance asks for a new master-data field, the backend reads live configuration rows from HANA (`MDR_EntityConfig`)—telling the app which fields exist, which validation checks apply, and how many managers need to approve it.'
        ],
        codeExample: {
          language: 'javascript',
          label: 'Runtime Entity Resolver',
          code: `// Load entity rules dynamically instead of hard-coding each type
async function resolveEntityConfig(entityName) {
  const config = await SELECT.one.from('MDR_EntityConfig')
    .where({ entity: entityName, active: true });
  return {
    fields: config.fields,
    validationRules: JSON.parse(config.validationRules),
    duplicateFields: config.duplicateFields.split(','),
    approvalStages: config.approvalStages
  };
}`,
          explanation: 'Lets teams onboard new master-data categories via configuration rows instead of rewriting backend services.'
        }
      },
      {
        title: '2. Catching Look-Alike & Sound-Alike Duplicates',
        content: [
          'Standard databases only reject exact character matches. Our duplicate engine blends three checks: Levenshtein (catches small typos), Sørensen–Dice (catches swapped word order like "Patil Trading" vs "Trading Patil"), and Soundex (catches names that sound alike when spoken).'
        ],
        codeExample: {
          language: 'javascript',
          label: 'Composite Similarity Calculation',
          code: `function calculateSimilarity(recordA, recordB, checkFields) {
  const scores = checkFields.map(field => ({
    field,
    levenshtein: 1 - (levenshteinDistance(recordA[field], recordB[field]) /
      Math.max(recordA[field].length, recordB[field].length)),
    dice: diceCoefficient(recordA[field], recordB[field]),
    soundex: soundexMatch(recordA[field], recordB[field]) ? 1 : 0
  }));
  return scores.reduce((sum, s) =>
    sum + (s.levenshtein * 0.4 + s.dice * 0.4 + s.soundex * 0.2), 0) / scores.length;
}`,
          explanation: 'Combines spelling distance, word overlap, and pronunciation checks into one clear duplicate score.'
        }
      },
      {
        title: '3. Manager Sign-Off & Safe Delivery to S/4HANA',
        content: [
          'Every clean submission automatically launches an approval flow in SAP Build Process Automation. Only after every designated approver signs off does the backend send the verified OData update into SAP S/4HANA with full version tracking.'
        ]
      }
    ],
    engineeringDecisions: [
      {
        question: 'Why read field rules from the database instead of building separate code per entity?',
        answer: 'Companies regularly add custom vendor or material fields. Keeping fields and approval rules in HANA configuration lets teams onboard a new type quickly without redeploying backend code.'
      },
      {
        question: 'Why mix three duplicate-matching formulas instead of one?',
        answer: 'One formula misses real-world mistakes. Mixing spelling typos, word order swaps, and phonetic spelling catches duplicates that normal SQL checks completely miss.'
      }
    ],
    challenges: [
      {
        challenge: 'Browser timeouts when users uploaded 20,000+ row Excel spreadsheets at once.',
        solution: 'Switched to chunked background streaming with row-by-row feedback, cutting upload wait time by 75%.'
      },
      {
        challenge: 'Strict permissions across regions so regional managers can only edit their own cost centers.',
        solution: 'Tied CAP authorization handlers directly to XSUAA user scopes and regional cost-center attributes.'
      }
    ],
    endToEndFlow: [
      { label: 'Submit Data', description: 'User fills out a clean form or drops in a bulk Excel file.' },
      { label: 'Check Rules', description: 'CAP backend checks required fields, formats, and linked codes.' },
      { label: 'Scan Duplicates', description: '3-algorithm checker flags possible look-alike existing records.' },
      { label: 'Manager Sign-Off', description: 'SAP Build Process Automation routes the draft to regional approvers.' },
      { label: 'Update S/4HANA', description: 'Verified OData update lands in SAP S/4HANA with a full audit log.' }
    ],
    techStack: [
      { category: 'Backend & Cloud', items: ['SAP CAP (Node.js)', 'SAP BTP', 'SAP HANA Cloud', 'CDS', 'OData V4'] },
      { category: 'Security & Automation', items: ['SAP AppRouter', 'XSUAA', 'RBAC', 'SAP Build Process Automation'] },
      { category: 'Matching Logic', items: ['Levenshtein Distance', 'Sørensen–Dice Coefficient', 'Soundex Phonetic Matching'] }
    ],
    outcome: [
      'Brought master-data requests, approvals, and audit trails under one governed SAP BTP hub',
      'Cut duplicate supplier entries by 92% during onboarding checks',
      'Shortened onboarding for new master-data types from weeks to hours using rule configs',
      'Protected all writes behind XSUAA checks with full who-changed-what history'
    ],
    learnings: [
      'Flexible rule tables take more care upfront, but pay off hugely every time a business team wants a new field added.',
      'Checking both spelling and pronunciation is key when vendor names come from different regions.'
    ]
  },

  // ─── 04. CEO-Tower ───
  {
    id: 4,
    slug: 'ceo-tower',
    title: 'CEO-Tower',
    subtitle: 'A private financial Q&A assistant connected to Zoho Books that runs AI completely locally—so company accounts never leave your server.',
    role: 'Full-Stack AI Engineer',
    domain: 'Financial Q&A · Private AI',
    platform: 'Web App · Self-Hosted LLM',
    stackSummary: 'React · TypeScript · Python · FastAPI · Llama.cpp · RAG · Zoho Books · Supabase',
    heroImage: '/images/ceo_tower.jpg',
    github: 'https://github.com/riteshpp05/Tower-CEO',
    liveDemo: undefined,
    plainEnglishOverview: 'Founders and CFOs hate digging through ten accounting tabs just to check cash runway or unpaid bills—yet pasting private profit-and-loss numbers into public ChatGPT creates a huge privacy risk. CEO-Tower hooks up to Zoho Books on your own private hardware so executives can ask questions in plain English and get streamed answers grounded strictly in real ledger figures.',
    overview: [
      'CEO-Tower is an executive financial assistant that connects directly to Zoho Books, indexes live invoices, revenue, and expenses, and answers natural-language questions through a fast React chat interface.',
      'Instead of calling external cloud AI APIs, the language model (quantized Llama 3 8B via Llama.cpp) runs inside your own private infrastructure—keeping every rupee, dollar, and payroll line completely confidential.'
    ],
    problem: [
      'Leaders spent hours exporting spreadsheets and hunting across accounting menus, while sending confidential financial statements to third-party AI APIs was unacceptable for privacy and compliance.'
    ],
    goals: [
      'Give executives instant answers to money, cashflow, and invoice questions in plain English',
      'Keep 100% of company financial numbers inside private hardware with zero third-party AI calls',
      'Sync fresh invoices, expenses, and customer aging data from Zoho Books automatically',
      'Combine exact number matching with semantic search so the AI never guesses figures',
      'Stream readable responses word-by-word in under a few seconds'
    ],
    myRole: [
      'Designed and built the full React/TypeScript chat interface and Python/FastAPI backend',
      'Integrated Zoho Books OAuth2 APIs with a smart delta-sync worker that respects rate limits',
      'Set up local quantized Llama 3 8B inference via Llama.cpp with GPU offloading',
      'Built hybrid RAG retrieval + chat memory backed by FAISS and Supabase PostgreSQL',
      'Added Server-Sent Events (SSE) streaming so answers appear smoothly in real time'
    ],
    erArchitecture: {
      plainEnglishSummary: 'Your browser chat connects to a FastAPI backend, which pairs live Zoho Books ledger data stored in our searchable index with a private Llama AI brain running locally—zero data goes to public AI clouds.',
      entities: [
        {
          id: 'exec-chat',
          name: 'Executive Web UI (React)',
          kind: 'Frontend',
          summary: 'Clean chat workspace where leaders ask questions and read live-streamed financial answers.',
          occupiedBy: [
            'Natural-language prompt input',
            'Real-time SSE streaming answer view',
            'Past chat thread selector',
            'Cited Zoho invoice/ledger figures'
          ]
        },
        {
          id: 'zoho-sync',
          name: 'Zoho Books & Sync Worker',
          kind: 'External',
          summary: 'Pulls real accounting records from Zoho Books safely and keeps numbers up to date.',
          occupiedBy: [
            'Zoho Books OAuth2 tokens & API endpoints',
            'Invoices, expenses & cash runway records',
            'Customer aging & payables summaries',
            'Delta-sync queue with rate-limit backoff'
          ]
        },
        {
          id: 'fastapi-hub',
          name: 'FastAPI Orchestrator',
          kind: 'Service',
          summary: 'Coordinates security, looks up relevant accounting records, and streams answers back.',
          occupiedBy: [
            'REST + SSE streaming endpoints',
            'Hybrid keyword + vector query builder',
            'Strict "use exact ledger context only" prompt rules',
            'Redis cache for fast repeat lookups'
          ]
        },
        {
          id: 'ledger-store',
          name: 'FAISS Index & Supabase DB',
          kind: 'Database',
          summary: 'Holds searchable financial chunks alongside structured chat memory and ledger records.',
          occupiedBy: [
            'FAISS vector embeddings of reports & transactions',
            'Normalized ledger tables in Supabase PostgreSQL',
            'User accounts & executive chat history'
          ]
        },
        {
          id: 'local-llama',
          name: 'Private Llama.cpp Engine',
          kind: 'AI Model',
          summary: 'Local quantized AI model running on private compute so zero data leaves the building.',
          occupiedBy: [
            'Llama 3 8B (GGUF Q5_K_M quantized weights)',
            'GPU layer offloading (33 layers)',
            '4,096-token context window',
            'Zero external internet API calls'
          ]
        }
      ],
      relations: [
        {
          from: 'Zoho Books & Sync Worker',
          to: 'FAISS Index & Supabase DB',
          cardinality: '1 : N',
          action: 'syncs normalized invoices, expenses & vector chunks'
        },
        {
          from: 'Executive Web UI (React)',
          to: 'FastAPI Orchestrator',
          cardinality: '1 : N',
          action: 'submits financial question over HTTPS'
        },
        {
          from: 'FastAPI Orchestrator',
          to: 'FAISS Index & Supabase DB',
          cardinality: '1 : N',
          action: 'fetches matching ledger rows + past conversation'
        },
        {
          from: 'FastAPI Orchestrator',
          to: 'Private Llama.cpp Engine',
          cardinality: '1 : 1',
          action: 'passes exact retrieved figures + prompt (offline)'
        },
        {
          from: 'Private Llama.cpp Engine',
          to: 'Executive Web UI (React)',
          cardinality: '1 : N',
          action: 'streams formatted financial answer via SSE'
        }
      ]
    },
    architectureFlows: [
      {
        title: 'Private Executive Question Flow',
        nodes: [
          { label: 'Executive UI' },
          { label: 'FastAPI Backend' },
          { label: 'Zoho Books Sync' },
          { label: 'Hybrid Search Index' },
          { label: 'Private Llama.cpp' },
          { label: 'Live Streamed Answer' }
        ]
      }
    ],
    technicalSections: [
      {
        title: '1. Running the AI Brain Locally (Zero Cloud Leaks)',
        content: [
          'Instead of sending sensitive payroll and revenue figures over the internet, CEO-Tower loads a compressed (Q5_K_M GGUF) Llama 3 8B model via `Llama.cpp` directly on private hardware and streams tokens word-by-word as soon as they are generated.'
        ],
        codeExample: {
          language: 'python',
          label: 'Local Quantized Inference Handler',
          code: `# Private local inference—zero external API calls
from llama_cpp import Llama

llm = Llama(
    model_path="./models/llama-3-8b-instruct.Q5_K_M.gguf",
    n_gpu_layers=33,
    n_ctx=4096,
    verbose=False
)

def stream_financial_analysis(context: str, query: str):
    prompt = f"<|system|>Analyze financial metrics strictly from context.<|user|>{context}\\n{query}<|assistant|>"
    for chunk in llm(prompt, max_tokens=512, stream=True):
        yield chunk["choices"][0]["text"]`,
          explanation: 'Generates answers privately on self-hosted hardware with no third-party data transfer.'
        }
      },
      {
        title: '2. Keeping Zoho Books Numbers Accurate with Hybrid Search',
        content: [
          'A background worker regularly fetches Zoho Books transactions, cleans them into clear tables, and indexes them alongside semantic vectors. When an executive asks about cash runway vs unpaid bills, the backend pulls the exact ledger numbers first so the AI cannot invent math.'
        ]
      }
    ],
    engineeringDecisions: [
      {
        question: 'Why run Llama locally instead of using hosted GPT-4?',
        answer: 'Accounting ledgers and payroll are too sensitive for public APIs. Running Llama locally keeps 100% of numbers private, avoids per-token cloud bills, and works even offline.'
      },
      {
        question: 'Why combine keyword search with vector search for accounting data?',
        answer: 'Pure vector search is great for ideas, but accounting needs exact invoice IDs and rupee/dollar figures. Hybrid lookup makes sure both meaning and exact numbers match.'
      }
    ],
    challenges: [
      {
        challenge: 'Keeping chat responses fast on modest self-hosted GPUs.',
        solution: 'Compressed the model to Q5_K_M and offloaded 33 layers to GPU, pushing speed above 40 tokens per second.'
      },
      {
        challenge: 'Hitting Zoho Books API limits during big historical ledger imports.',
        solution: 'Built an incremental delta-sync worker with smart backoff retries and Redis caching.'
      }
    ],
    endToEndFlow: [
      { label: 'Sync Ledgers', description: 'Pulls latest invoices, cashflow, and expenses from Zoho Books.' },
      { label: 'Index Safely', description: 'Stores clean ledger tables and embeddings inside private storage.' },
      { label: 'Ask Question', description: 'Executive types a plain-English question in React.' },
      { label: 'Private Reasoning', description: 'Local Llama.cpp reads the fetched numbers on private compute.' },
      { label: 'Live Answer', description: 'Streams the clear summary back with cited numbers.' }
    ],
    techStack: [
      { category: 'AI & Search', items: ['Llama.cpp', 'Llama 3 8B (Q5_K_M)', 'Hybrid RAG', 'FAISS', 'LangChain'] },
      { category: 'App & Backend', items: ['React', 'TypeScript', 'FastAPI', 'Python 3.11', 'Supabase (PostgreSQL)'] },
      { category: 'Integrations', items: ['Zoho Books OAuth2 API', 'Server-Sent Events (SSE)', 'Docker'] }
    ],
    outcome: [
      'Kept 100% of sensitive accounting data off public third-party AI clouds',
      'Trimmed routine financial report lookup from ~4 hours to under 5 seconds per question',
      'Eliminated recurring per-token cloud AI bills for internal queries',
      'Delivered >40 tokens/sec real-time streaming responses on private compute'
    ],
    learnings: [
      'Smaller quantized models give sharp answers when you feed them clean, well-structured ledger facts first.',
      'Finance teams trust AI only when every figure traces right back to a real invoice or ledger row.'
    ]
  },

  // ─── 05. Industrial Object Detection & Quality Inspection ───
  {
    id: 5,
    slug: 'industrial-object-detection',
    title: 'Industrial Object Detection & Inspection',
    subtitle: 'High-speed camera inspection AI that spots factory part defects directly on the assembly line in 22 milliseconds—even without internet.',
    role: 'Computer Vision Engineer',
    domain: 'Factory Quality · Edge Vision AI',
    platform: 'Edge Devices & Android · AWS SageMaker',
    stackSummary: 'YOLO · TensorFlow Lite · OpenCV · Python · AWS SageMaker · Android',
    heroImage: '/images/industrial_detection.jpg',
    github: undefined,
    liveDemo: undefined,
    plainEnglishOverview: 'Imagine trying to inspect thousands of moving parts on a conveyor belt with human eyes all day—people get tired and tiny scratches slip past. I trained a custom vision model in the cloud, shrank it down so it fits onto small factory-floor edge hardware, and wired it to catch defects live in 22ms with zero internet dependency.',
    overview: [
      'Built an automated factory quality inspection system using custom-trained YOLO computer vision models deployed to offline edge hardware via quantized TensorFlow Lite.',
      'The camera inspects parts moving on high-speed belts, corrects for harsh factory lighting on the fly, logs defects automatically, and triggers instant reject signals when a faulty part passes by.'
    ],
    problem: [
      'Manual inspection on fast conveyor lines was slow, tiring, and inconsistent—while sending every video frame to a cloud server added too much network lag and failed whenever factory Wi-Fi dipped.'
    ],
    goals: [
      'Catch surface defects automatically in real time on moving factory belts',
      'Keep inspection speed under 30 milliseconds per part on affordable edge devices',
      'Hold accuracy above 90% even when overhead factory lighting changes',
      'Run 100% offline on the factory floor without needing cloud internet',
      'Keep clean defect logs and pass/fail summaries for plant managers'
    ],
    myRole: [
      'Cleaned, labeled, and augmented factory defect image datasets in Roboflow',
      'Trained and tuned custom YOLO object detection models on AWS SageMaker GPUs',
      'Shrank models down (INT8 / FP16 TensorFlow Lite quantization) so they run fast without big GPUs',
      'Wrote the OpenCV + Python camera frame pipeline with automatic glare/lighting cleanup (CLAHE)',
      'Connected pass/fail outputs to hardware relay triggers and factory inspection logs'
    ],
    erArchitecture: {
      plainEnglishSummary: 'Everything splits into an offline factory-floor loop (Camera -> Lighting Cleanup -> Shrunk TFLite Model -> Reject Gate + Local Logs) fed periodically by a cloud training setup on AWS SageMaker.',
      entities: [
        {
          id: 'cloud-trainer',
          name: 'AWS SageMaker & Roboflow',
          kind: 'External',
          summary: 'Used offline ahead of time to label defect photos, train YOLO, and shrink it to INT8 TFLite.',
          occupiedBy: [
            'Labeled factory part & defect image sets',
            'YOLOv8 / YOLOv11 model training runs',
            'Post-training INT8 quantization (65MB -> 16MB)',
            'Exported defect_detector_int8.tflite weights'
          ]
        },
        {
          id: 'factory-cam',
          name: 'Factory Camera & Frame Queue',
          kind: 'External',
          summary: 'Continuously captures moving parts from the conveyor line without dropping frames.',
          occupiedBy: [
            'Industrial video feed (45+ FPS)',
            'Double-buffered async frame queue',
            'Watchdog recovery if camera glitches'
          ]
        },
        {
          id: 'opencv-prep',
          name: 'OpenCV Lighting Normalizer',
          kind: 'Service',
          summary: 'Evens out harsh shadows and factory glare so every picture looks consistent.',
          occupiedBy: [
            'CLAHE contrast & illumination balancing',
            '640x640 tensor resizing',
            'Zero-network local preprocessing'
          ]
        },
        {
          id: 'tflite-edge',
          name: 'Edge TFLite YOLO Detector',
          kind: 'AI Model',
          summary: 'Runs directly on the shop-floor device in 22ms to draw boxes around defects.',
          occupiedBy: [
            'Quantized INT8 YOLO TFLite runtime',
            'Bounding boxes & defect class confidence',
            'Non-Maximum Suppression (NMS) filter'
          ]
        },
        {
          id: 'relay-log',
          name: 'Reject Actuator & Quality Log',
          kind: 'Database',
          summary: 'Triggers the physical diverter gate on bad parts and records stats for supervisors.',
          occupiedBy: [
            'Pass/Fail threshold checker',
            'GPIO hardware relay signal to pneumatic ejector',
            'Local shift inspection counts & defect snapshots'
          ]
        }
      ],
      relations: [
        {
          from: 'AWS SageMaker & Roboflow',
          to: 'Edge TFLite YOLO Detector',
          cardinality: '1 : N',
          action: 'deploys compact 16MB INT8 TFLite model to devices'
        },
        {
          from: 'Factory Camera & Frame Queue',
          to: 'OpenCV Lighting Normalizer',
          cardinality: 'N : 1',
          action: 'streams raw conveyor frames safely via buffer'
        },
        {
          from: 'OpenCV Lighting Normalizer',
          to: 'Edge TFLite YOLO Detector',
          cardinality: '1 : 1',
          action: 'feeds normalized 640x640 uint8 tensors'
        },
        {
          from: 'Edge TFLite YOLO Detector',
          to: 'Reject Actuator & Quality Log',
          cardinality: '1 : N',
          action: 'sends defect boxes & scores within 22ms'
        }
      ]
    },
    architectureFlows: [
      {
        title: 'Shop-Floor Live Inspection Loop',
        nodes: [
          { label: 'Industrial Camera' },
          { label: 'OpenCV Frame Grab' },
          { label: 'Lighting Cleanup' },
          { label: 'INT8 YOLO TFLite' },
          { label: 'Filter Boxes' },
          { label: 'Reject Gate & Log' }
        ]
      }
    ],
    technicalSections: [
      {
        title: 'Shrinking the Vision Model for 22ms Edge Speed',
        content: [
          'Big desktop AI models are too heavy for shop-floor boxes. After training YOLO on AWS SageMaker, I shrunk it down via INT8 quantization—cutting file weight by 74% (from 65MB to 16MB) so embedded devices run inspection at 22ms per frame without cloud calls.'
        ],
        codeExample: {
          language: 'python',
          label: 'Offline Edge Inference Runner',
          code: `# Fast offline inspection using quantized TFLite
import cv2
import numpy as np
import tflite_runtime.interpreter as tflite

interpreter = tflite.Interpreter(model_path="defect_detector_int8.tflite")
interpreter.allocate_tensors()
input_details = interpreter.get_input_details()
output_details = interpreter.get_output_details()

def inspect_frame(frame):
    img = cv2.resize(frame, (640, 640))
    img = np.expand_dims(img, axis=0).astype(np.uint8)
    interpreter.set_tensor(input_details[0]['index'], img)
    interpreter.invoke()
    return interpreter.get_tensor(output_details[0]['index'])`,
          explanation: 'Evaluates live factory camera frames locally with zero reliance on external servers.'
        }
      }
    ],
    engineeringDecisions: [
      {
        question: 'Why run inspection right on edge hardware instead of sending frames to AWS?',
        answer: 'Conveyor belts won’t wait on internet lag. Checking frames locally guarantees a 22ms answer every single time, even if plant Wi-Fi goes out.'
      },
      {
        question: 'Why shrink the model weights to INT8?',
        answer: 'Dropping model size from 65MB to 16MB fits cleanly in edge CPU cache, giving high frame rates with less than 1% dip in detection accuracy.'
      }
    ],
    challenges: [
      {
        challenge: 'Sunlight shifts and harsh factory spotlights tricking the detector.',
        solution: 'Added CLAHE lighting normalization in OpenCV plus lighting-varied training examples.'
      },
      {
        challenge: 'Camera stream stutters during nonstop 24/7 factory shifts.',
        solution: 'Used a double-buffered background frame queue with an automatic watchdog reset if a camera stalls.'
      }
    ],
    endToEndFlow: [
      { label: 'Capture Part', description: 'Camera snaps each moving part on the conveyor belt.' },
      { label: 'Balance Lighting', description: 'OpenCV normalizes shadows and resizes the frame.' },
      { label: 'Detect Defects', description: 'Quantized INT8 YOLO TFLite scans the frame in 22ms.' },
      { label: 'Check Tolerance', description: 'Scores defect boxes against factory pass/fail rules.' },
      { label: 'Trigger Gate', description: 'Fires the pneumatic ejector on faulty parts and logs the count.' }
    ],
    techStack: [
      { category: 'Vision & Edge', items: ['YOLOv8 / YOLOv11', 'OpenCV', 'TensorFlow Lite', 'Roboflow'] },
      { category: 'Training', items: ['AWS SageMaker', 'CUDA', 'Python 3.10', 'PyTorch'] },
      { category: 'Deployment', items: ['Embedded Linux / Android', 'TFLite Runtime', 'GPIO Hardware Relays'] }
    ],
    outcome: [
      'Achieved 22ms inspection speed per frame (~45 FPS real time)',
      'Hit 94.2% detection accuracy (mAP@0.5) across surface defects',
      'Reduced manual visual inspection labor costs by 70%',
      'Delivered 99.98% standalone uptime completely offline on the factory floor'
    ],
    learnings: [
      'Fixing camera glare and training data variety boosts accuracy far more than just picking a bigger neural net.',
      'Hardware-friendly quantization keeps edge computers cool and reliable through long shifts.'
    ]
  },

  // ─── 06. Multimodal RAG Chatbot ───
  {
    id: 6,
    slug: 'multimodal-rag',
    title: 'Multimodal RAG Chatbot',
    subtitle: 'A private research assistant that reads PDFs, tables, and scanned images locally—remembering past questions and showing exact page citations.',
    role: 'Lead AI Engineer',
    domain: 'Document Search & Local AI',
    platform: 'Desktop / Web App · Private LLM',
    stackSummary: 'Ollama · Llama 2 7B · Nomic Embeddings · FAISS · LangGraph · SQLite · OCR',
    heroImage: '/images/multimodal_rag.jpg',
    github: 'https://github.com/riteshpp05/Multimodal-RAG',
    liveDemo: undefined,
    plainEnglishOverview: 'Normal document chatbots skip charts, tables, and scanned PDFs—or only handle one question at a time with amnesia. This system runs privately on local hardware using LangGraph, reads both text and scanned diagrams via OCR, stores your chat thread in SQLite, and answers with exact source page links.',
    overview: [
      'Built a private document assistant capable of understanding dense technical manuals—pulling out text paragraphs, structured tables, and image content through OCR before indexing everything locally.',
      'Uses LangGraph to steer multi-step follow-up questions alongside local Ollama (Llama 2) inference, so proprietary technical PDFs never touch outside servers.'
    ],
    problem: [
      'Standard AI document tools break on tables and diagrams, forget context during follow-up questions, or require uploading sensitive company manuals to external cloud APIs.'
    ],
    goals: [
      'Read regular PDF text, Markdown tables, and scanned diagram images together',
      'Keep 100% of files and questions private on local hardware',
      'Remember prior turns so users can ask natural follow-ups',
      'Attach exact document & page citations to every single answer',
      'Search 15,000+ pages in under a fifth of a second'
    ],
    myRole: [
      'Built the PDF text + OCR image extraction and Markdown table parser',
      'Designed the LangGraph workflow managing multi-turn questions and fallback checks',
      'Indexed chunks locally with Nomic Embeddings and FAISS for sub-200ms lookup',
      'Set up local streaming inference using Ollama and Llama 2 7B',
      'Built SQLite session persistence and strict relevance checks that refuse to guess when evidence is missing'
    ],
    erArchitecture: {
      plainEnglishSummary: 'Uploaded PDFs and images get unpacked by an extractor into searchable local indexes (FAISS + SQLite), which a LangGraph router queries before sending matching snippets to local Llama 2 for a cited answer.',
      entities: [
        {
          id: 'doc-ingest',
          name: 'PDF & OCR Extractor',
          kind: 'Service',
          summary: 'Breaks uploaded manuals into clean text chunks, readable tables, and OCR-scanned image notes.',
          occupiedBy: [
            'PyPDF text & layout extractor',
            'Tesseract OCR for scanned pages & charts',
            'Structural Markdown table parser',
            'Nomic local text embedding generator'
          ]
        },
        {
          id: 'faiss-sqlite',
          name: 'FAISS Vectors & SQLite Memory',
          kind: 'Database',
          summary: 'Stores searchable math vectors of every page alongside saved chat threads.',
          occupiedBy: [
            '15,000+ document page vectors in FAISS',
            'Page numbers, section headers & source tags',
            'Multi-turn conversation history in SQLite'
          ]
        },
        {
          id: 'langgraph-brain',
          name: 'LangGraph State Router',
          kind: 'Service',
          summary: 'Decides whether to rewrite a follow-up question, search docs, or admit the manual doesn’t say.',
          occupiedBy: [
            'Typed AgentState (query, history, docs, reply)',
            'Conditional routing & retry rules',
            'Relevance score gatekeeper'
          ]
        },
        {
          id: 'ollama-llm',
          name: 'Local Ollama (Llama 2 7B)',
          kind: 'AI Model',
          summary: 'Summarizes only the fetched manual snippets locally with zero internet access.',
          occupiedBy: [
            'Llama 2 7B running via local Ollama',
            'Strict page-citation grounding prompt',
            'Streamed natural-language reply + links'
          ]
        }
      ],
      relations: [
        {
          from: 'PDF & OCR Extractor',
          to: 'FAISS Vectors & SQLite Memory',
          cardinality: 'N : 1',
          action: 'embeds text, tables & OCR blocks into FAISS'
        },
        {
          from: 'LangGraph State Router',
          to: 'FAISS Vectors & SQLite Memory',
          cardinality: '1 : N',
          action: 'reads chat history and finds top-k matching snippets'
        },
        {
          from: 'LangGraph State Router',
          to: 'Local Ollama (Llama 2 7B)',
          cardinality: '1 : 1',
          action: 'sends rewritten query + verified context only if threshold met'
        },
        {
          from: 'Local Ollama (Llama 2 7B)',
          to: 'FAISS Vectors & SQLite Memory',
          cardinality: '1 : 1',
          action: 'saves assistant answer & citations back to thread history'
        }
      ]
    },
    architectureFlows: [
      {
        title: 'Local Document-to-Answer Pipeline',
        nodes: [
          { label: 'PDF Upload' },
          { label: 'OCR & Table Parser' },
          { label: 'Nomic Embeddings' },
          { label: 'FAISS Index' },
          { label: 'LangGraph Router' },
          { label: 'Local Ollama' },
          { label: 'Cited Answer' }
        ]
      }
    ],
    technicalSections: [
      {
        title: 'Multi-Step Thinking with LangGraph State Control',
        content: [
          'Instead of running one blind prompt every time, LangGraph tracks conversation state step by step—rewriting vague follow-ups, pulling matching manual sections, checking whether those snippets actually answer the question, and citing exact pages.'
        ],
        codeExample: {
          language: 'python',
          label: 'LangGraph Retrieval Workflow',
          code: `# Stateful multi-step retrieval graph
from langgraph.graph import StateGraph, END
from typing import TypedDict, List

class AgentState(TypedDict):
    query: str
    chat_history: List[dict]
    documents: List[dict]
    response: str

def retrieve_docs(state: AgentState):
    docs = vector_store.similarity_search(state["query"], k=4)
    return {"documents": docs}

def generate_answer(state: AgentState):
    answer = llm.generate_grounded(state["query"], state["documents"])
    return {"response": answer}

workflow = StateGraph(AgentState)
workflow.add_node("retrieve", retrieve_docs)
workflow.add_node("generate", generate_answer)
workflow.set_entry_point("retrieve")
workflow.add_edge("retrieve", "generate")
workflow.add_edge("generate", END)
app = workflow.compile()`,
          explanation: 'Keeps follow-up memory, document lookup, and citation checks clean and predictable.'
        }
      }
    ],
    engineeringDecisions: [
      {
        question: 'Why LangGraph instead of a simple straight-line chain?',
        answer: 'Real conversations loop back—users clarify questions or search results fall short. LangGraph lets the workflow check quality and retry retrieval automatically.'
      },
      {
        question: 'Why local FAISS + Ollama over cloud vector databases?',
        answer: 'FAISS finds matches in memory in under 200ms with zero cloud bills and zero risk of proprietary manuals leaving the network.'
      }
    ],
    challenges: [
      {
        challenge: 'PDF tables losing row/column structure when read as flat text.',
        solution: 'Combined layout-aware OCR with Markdown table extraction before indexing chunks.'
      },
      {
        challenge: 'Model guessing answers when the uploaded files lacked the topic.',
        solution: 'Set a strict similarity floor so the assistant cleanly says when evidence isn’t in the documents.'
      }
    ],
    endToEndFlow: [
      { label: 'Unpack Files', description: 'Reads PDF text, scans diagrams with OCR, and structures tables.' },
      { label: 'Index Locally', description: 'Builds local Nomic vectors inside FAISS.' },
      { label: 'Route Question', description: 'LangGraph combines follow-up context with user intent.' },
      { label: 'Pull Matches', description: 'FAISS grabs the most relevant pages with similarity scores.' },
      { label: 'Cite Answer', description: 'Local Llama 2 writes a concise reply pointing to exact pages.' }
    ],
    techStack: [
      { category: 'AI & Workflow', items: ['LangGraph', 'LangChain', 'Ollama', 'Llama 2 7B', 'Nomic Embeddings'] },
      { category: 'Files & Search', items: ['FAISS Vector Store', 'SQLite', 'PyPDF', 'Tesseract OCR'] },
      { category: 'Backend', items: ['Python 3.11', 'FastAPI', 'Pydantic'] }
    ],
    outcome: [
      '100% private local execution—zero files sent to outside AI servers',
      'Cut engineer manual-lookup time by 80%',
      '99.4% citation accuracy across retrieved technical answers',
      'Sub-200ms search across 15,000+ indexed documentation pages'
    ],
    learnings: [
      'Splitting documents cleanly by headings and intact tables improves answer quality more than swapping models.',
      'Requiring explicit page links keeps language models honest.'
    ]
  },

  // ─── 07. Medical Knowledge RAG Chatbot ───
  {
    id: 7,
    slug: 'medical-chatbot',
    title: 'Medical Knowledge RAG Chatbot',
    subtitle: 'A safety-first medical reference search tool that answers questions strictly from verified textbooks and cites exact chapters—never guessing dosages.',
    role: 'AI / Backend Engineer',
    domain: 'Healthcare Reference · Safe AI',
    platform: 'Cloud AI · AWS EC2 & Docker',
    stackSummary: 'GPT-4 · LangChain · Sentence Transformers · Pinecone · AWS · Docker · FastAPI',
    heroImage: '/images/medical_chatbot.jpg',
    github: 'https://github.com/riteshpp05/Medical-chatbot',
    liveDemo: undefined,
    plainEnglishOverview: 'In medicine, an AI making up a confident-sounding wrong answer can harm a patient. I built this reference assistant with strict safety locks: it only searches verified medical textbooks in Pinecone, blocks any weak match below an 0.82 confidence score, sets creativity to zero, and cites exact book sections alongside clear medical disclaimers.',
    overview: [
      'A clinical reference assistant built to help doctors, students, and staff look up verified medical guidelines in seconds instead of flipping through massive textbooks.',
      'Hosted on AWS EC2 inside Docker containers, it combines domain-grouped Pinecone search with strict zero-creativity GPT-4 prompting that refuses to guess if the indexed literature doesn’t support an answer.'
    ],
    problem: [
      'Medical staff lose valuable time hunting across multi-volume reference guides, yet standard chatbots carry an unacceptable risk of inventing drug dosages or false clinical claims.'
    ],
    goals: [
      'Make verified medical textbook look-ups take ~1–2 seconds instead of manual paging',
      'Eliminate guesswork with strict retrieval filters and zero-creativity prompts',
      'Show exact textbook title, chapter, and section citations on every response',
      'Filter searches by specialty (e.g., cardiology vs pharmacology) for clean results',
      'Package neatly in Docker so deployments on AWS scale cleanly'
    ],
    myRole: [
      'Processed verified medical reference texts with chapter and specialty tags',
      'Indexed chunks with Sentence Transformers into Pinecone with metadata filters',
      'Wrote the strict 0.82 similarity threshold guard and zero-temperature prompt boundaries',
      'Built and containerized the FastAPI backend for deployment on AWS EC2'
    ],
    erArchitecture: {
      plainEnglishSummary: 'Every question passes through two strict safety checks before an AI writes a word: Pinecone searches tagged textbooks, a 0.82 confidence gate drops weak guesses, and GPT-4 (at temperature 0) prints only cited facts plus a clinical disclaimer.',
      entities: [
        {
          id: 'clinician-ui',
          name: 'Clinical Query Interface',
          kind: 'Frontend',
          summary: 'Simple ask-and-verify interface showing cited textbook excerpts and mandatory disclaimers.',
          occupiedBy: [
            'Medical query & optional specialty filter',
            'Verified excerpt cards + chapter/page tags',
            'Persistent clinical safety disclaimer banner'
          ]
        },
        {
          id: 'safety-api',
          name: 'FastAPI Guardrail Server (Docker)',
          kind: 'Service',
          summary: 'Runs on AWS EC2 and enforces the 0.82 confidence cutoff before allowing answer generation.',
          occupiedBy: [
            'Query vectorizer (all-MiniLM-L6-v2)',
            '0.82 cosine similarity safety gate',
            'Deterministic zero-temperature prompt template',
            'Fallback refusal message when evidence lacks'
          ]
        },
        {
          id: 'pinecone-med',
          name: 'Pinecone Clinical Vector DB',
          kind: 'Database',
          summary: 'Holds verified textbook chunks carefully split to keep drug names and dosages together.',
          occupiedBy: [
            'Indexed clinical reference paragraphs',
            'Metadata tags: book title, chapter, section, specialty',
            'Pre-filtered high-speed vector namespaces'
          ]
        },
        {
          id: 'gpt4-synth',
          name: 'Grounded GPT-4 (Temp 0.0)',
          kind: 'AI Model',
          summary: 'Summarizes strictly what is inside the fetched textbook blocks with zero invention.',
          occupiedBy: [
            'temperature = 0.0 deterministic configuration',
            'Negative rule: never invent dosages or extrapolate',
            'Exact bracketed section citation output'
          ]
        }
      ],
      relations: [
        {
          from: 'Clinical Query Interface',
          to: 'FastAPI Guardrail Server (Docker)',
          cardinality: '1 : N',
          action: 'submits clinical question + specialty filter'
        },
        {
          from: 'FastAPI Guardrail Server (Docker)',
          to: 'Pinecone Clinical Vector DB',
          cardinality: '1 : N',
          action: 'fetches top textbook excerpts by specialty & vector score'
        },
        {
          from: 'FastAPI Guardrail Server (Docker)',
          to: 'Grounded GPT-4 (Temp 0.0)',
          cardinality: '1 : 1',
          action: 'passes excerpts ONLY if match score >= 0.82'
        },
        {
          from: 'Grounded GPT-4 (Temp 0.0)',
          to: 'Clinical Query Interface',
          cardinality: '1 : N',
          action: 'returns cited clinical summary + safety disclaimer'
        }
      ]
    },
    architectureFlows: [
      {
        title: 'Safety-Gated Clinical Retrieval Flow',
        nodes: [
          { label: 'Verified Textbooks' },
          { label: 'Entity-Safe Chunking' },
          { label: 'Sentence Transformers' },
          { label: 'Pinecone Search' },
          { label: '0.82 Confidence Check' },
          { label: 'GPT-4 (Temp 0)' },
          { label: 'Citations & Disclaimer' }
        ]
      }
    ],
    technicalSections: [
      {
        title: 'How the Double Safety Lock Stops Hallucinations',
        content: [
          'First, if the closest matching textbook snippet in Pinecone scores below 0.82 similarity, the server skips the AI completely and tells the user there isn’t enough evidence in the library. Second, when evidence does pass, GPT-4 runs at `temperature=0.0` locked exclusively to the retrieved passages.'
        ],
        codeExample: {
          language: 'python',
          label: 'Clinical Safety Prompt Lock',
          code: `# Strict safety guard: zero creativity, cite sources only
SYSTEM_PROMPT = """You are a clinical reference assistant.
Answer ONLY using the provided source literature below.
If the literature does not contain sufficient clinical evidence, state:
'Insufficient clinical evidence in indexed reference texts.'
Do not extrapolate or invent dosages. Always cite source section titles."""

def generate_clinical_answer(query: str, context_chunks: list):
    formatted_context = "\\n\\n".join([f"[{c.metadata['section']}] {c.text}" for c in context_chunks])
    return openai_client.chat.completions.create(
        model="gpt-4",
        temperature=0.0,
        messages=[
            {"role": "system", "content": SYSTEM_PROMPT},
            {"role": "user", "content": f"Context:\\n{formatted_context}\\n\\nQuery: {query}"}
        ]
    )`,
          explanation: 'Zero-temperature rules and refusal fallbacks ensure answers strictly match reference material.'
        }
      }
    ],
    engineeringDecisions: [
      {
        question: 'Why force temperature=0.0?',
        answer: 'In medical reference work, varied or creative wording is a liability. Zero temperature keeps replies repeatable, literal, and glued to the book text.'
      },
      {
        question: 'Why pick Pinecone with metadata tags?',
        answer: 'Tagging every paragraph by clinical specialty lets searches filter straight into relevant departments instantly without scanning unrelated books.'
      }
    ],
    challenges: [
      {
        challenge: 'Keeping drug names, warnings, and dosage numbers from being sliced in half during chunking.',
        solution: 'Adjusted chunk boundaries around medical entities so dosages and contraindications stay inside the same paragraph block.'
      },
      {
        challenge: 'Preventing users from mistaking a reference lookup tool for personal medical advice.',
        solution: 'Attached clear non-diagnostic boundaries and standard clinical disclaimers onto every answer.'
      }
    ],
    endToEndFlow: [
      { label: 'Ask Question', description: 'Clinician enters a reference query and optional specialty filter.' },
      { label: 'Search Textbooks', description: 'Pinecone retrieves closely tagged textbook snippets.' },
      { label: 'Check Score >= 0.82', description: 'Safety gate blocks off-topic or weak matches immediately.' },
      { label: 'Write Literal Summary', description: 'GPT-4 (Temp 0) summarizes strictly from fetched book blocks.' },
      { label: 'Display Sources', description: 'Shows cited chapter titles alongside clinical disclaimers.' }
    ],
    techStack: [
      { category: 'AI & Vectors', items: ['GPT-4', 'LangChain', 'Sentence Transformers (all-MiniLM-L6-v2)', 'Pinecone'] },
      { category: 'Backend & Hosting', items: ['FastAPI', 'Python 3.10', 'AWS EC2', 'Docker'] }
    ],
    outcome: [
      'Zero hallucination incidents observed across clinical verification checks',
      'Delivered ~1.4-second average textbook search & response latency',
      '100% of responses included exact textbook chapter and page citations',
      'Gave healthcare staff fast cross-reference checks without manual book paging'
    ],
    learnings: [
      'In sensitive fields like healthcare, knowing when an AI should politely refuse to answer matters just as much as generating good answers.',
      'Pre-filtering by topic metadata saves search latency and raises precision right away.'
    ]
  },

  // ─── 08. Virtual Kiosk — Offline Learning Platform ───
  {
    id: 8,
    slug: 'virtual-kiosk',
    title: 'Virtual Kiosk — Offline Learning Platform',
    subtitle: 'A one-click, zero-internet digital classroom packed into a single file so rural schools with older PCs can run video lessons and quizzes anywhere.',
    role: 'Full-Stack Software Engineer',
    domain: 'Rural Education · Offline Software',
    platform: 'Single-File Desktop App (Windows & Linux)',
    stackSummary: 'Angular · Node.js · Express.js · pkg · Local JSON Storage',
    heroImage: '/images/virtual_kiosk.jpg',
    github: undefined,
    liveDemo: undefined,
    plainEnglishOverview: 'Many rural schools have older computers with no reliable internet and no IT staff to install databases or servers. Virtual Kiosk bundles an entire interactive learning website, video lessons, quizzes, and a tiny local web server into a single double-click program—so a teacher plugs in a USB stick or clicks one icon and students are learning right away.',
    overview: [
      'Virtual Kiosk is an offline-first digital education platform built to run smoothly on low-spec school computers with zero internet connection.',
      'Teachers don’t need to install Node.js, configure ports, or manage a database: the Angular learning interface, Express server, lessons, and quiz engine are compiled together into one self-contained executable with power-cut protection for student scores.'
    ],
    problem: [
      'Rural learning centers were shut out of interactive digital coursework because of missing internet connections, aging 2GB RAM computers, frequent power cuts, and no on-site tech support.'
    ],
    goals: [
      'Run interactive videos, courses, and quizzes smoothly with zero internet',
      'Bundle everything into one double-click program—no setup wizard or tech skills needed',
      'Stay snappy on low-memory legacy machines (under 2GB RAM)',
      'Protect student quiz scores from corruption during sudden village power cuts',
      'Let teachers export clean progress summaries for the class'
    ],
    myRole: [
      'Built the clean, responsive Angular student interface tuned for slow machines',
      'Wrote the embedded Node.js / Express local file server and JSON content router',
      'Packaged the whole stack and media library into standalone Windows & Linux executables via pkg',
      'Added safe temp-file write checks so sudden power outages don’t wipe student progress',
      'Tested performance across older Windows and Linux school hardware'
    ],
    erArchitecture: {
      plainEnglishSummary: 'Instead of talking to a cloud across the ocean, everything lives inside one self-contained executable on the classroom computer: an embedded Express server feeds lessons from a local folder to an Angular screen, saving student quiz progress safely onto disk.',
      entities: [
        {
          id: 'single-binary',
          name: 'Standalone Kiosk Binary (pkg)',
          kind: 'Service',
          summary: 'Packs Node.js runtime, Express code, and the built UI into one double-click .exe / Linux file.',
          occupiedBy: [
            'Embedded Node 18 runtime',
            'Self-starting Express server on localhost',
            'Built Angular static bundle (dist/browser)',
            'Automatic browser/kiosk launch trigger'
          ]
        },
        {
          id: 'content-store',
          name: 'Local Lesson & Video Folder',
          kind: 'Database',
          summary: 'Holds offline chapters, diagrams, quiz questions, and streamed video files on the local disk.',
          occupiedBy: [
            'Course JSON curriculum routing trees',
            'Chapter lessons & interactive quiz banks',
            'Video files streamed chunk-by-chunk (low RAM)',
            'Optional YouTube online fallback links'
          ]
        },
        {
          id: 'angular-ui',
          name: 'Student Learning UI (Angular)',
          kind: 'Frontend',
          summary: 'Clean distraction-free browser screen where students watch lessons and take quizzes.',
          occupiedBy: [
            'Chapter & topic navigation',
            'Low-memory video player',
            'Offline quiz runner & instant scorecards',
            'Printable teacher progress summary'
          ]
        },
        {
          id: 'progress-json',
          name: 'Power-Safe Progress Files',
          kind: 'Database',
          summary: 'Saves quiz attempts using atomic .tmp file swaps so sudden blackouts never corrupt scores.',
          occupiedBy: [
            'Student name / roll & completed modules',
            'Chapter quiz scores & timestamps',
            'Atomic .tmp -> rename flush guard'
          ]
        }
      ],
      relations: [
        {
          from: 'Standalone Kiosk Binary (pkg)',
          to: 'Student Learning UI (Angular)',
          cardinality: '1 : N',
          action: 'boots local server and displays learning portal immediately'
        },
        {
          from: 'Student Learning UI (Angular)',
          to: 'Local Lesson & Video Folder',
          cardinality: 'N : 1',
          action: 'streams offline videos and fetches JSON lesson modules'
        },
        {
          from: 'Student Learning UI (Angular)',
          to: 'Power-Safe Progress Files',
          cardinality: '1 : N',
          action: 'saves quiz scores atomically via .tmp journal swap'
        }
      ]
    },
    architectureFlows: [
      {
        title: 'Zero-Internet Classroom Setup',
        nodes: [
          { label: 'School PC (No Internet)' },
          { label: 'One-Click Kiosk File' },
          { label: 'Embedded Express Server' },
          { label: 'Offline Lessons & Video' },
          { label: 'Angular Student View' },
          { label: 'Power-Safe Quiz Saves' }
        ]
      }
    ],
    technicalSections: [
      {
        title: 'Packing Everything into a Single Zero-Install File',
        content: [
          'Schools without IT staff cannot install databases or run terminal commands. Using `pkg`, the Node.js engine, Express server, Angular app, and structured lesson JSON trees were compiled into a single double-click executable.'
        ],
        codeExample: {
          language: 'json',
          label: 'Single-Binary Packaging Config',
          code: `{
  "name": "virtual-kiosk",
  "bin": "server/index.js",
  "pkg": {
    "assets": [
      "dist/browser/**/*",
      "content/modules/**/*",
      "content/quizzes/**/*"
    ],
    "targets": ["node18-win-x64", "node18-linux-x64"]
  }
}`,
          explanation: 'Turns the full application into one portable file that teachers can run straight away.'
        }
      }
    ],
    engineeringDecisions: [
      {
        question: 'Why ship one single binary instead of Docker or a standard web app?',
        answer: 'Old classroom computers don’t have Docker, admin permissions, or reliable internet. A standalone binary works the moment a teacher clicks it.'
      },
      {
        question: 'Why save progress to atomic JSON files instead of a full SQL server?',
        answer: 'Rural regions face sudden blackouts. Writing to a temporary file and renaming it atomically avoids half-written database corruption when power drops.'
      }
    ],
    challenges: [
      {
        challenge: 'Keeping videos and quizzes smooth on older machines with 2GB of RAM.',
        solution: 'Split Angular chunks aggressively and streamed video directly off disk instead of loading large files into RAM.'
      },
      {
        challenge: 'Power outages happening mid-quiz and scrambling progress files.',
        solution: 'Used atomic `.tmp` writes that only swap the main progress file after the disk finishes flushing.'
      }
    ],
    endToEndFlow: [
      { label: 'Double-Click Launch', description: 'Teacher clicks one icon on the classroom PC.' },
      { label: 'Local Server Starts', description: 'Embedded Express mounts offline courses silently on localhost.' },
      { label: 'Browse & Learn', description: 'Students watch videos and work through chapter lessons.' },
      { label: 'Save Safely', description: 'Scores flush atomically to disk with blackout protection.' },
      { label: 'Class Report', description: 'Teachers check or print completed student progress summaries.' }
    ],
    techStack: [
      { category: 'Student Interface', items: ['Angular', 'TypeScript', 'HTML5 / SCSS', 'RxJS'] },
      { category: 'Offline Runtime', items: ['Node.js', 'Express.js', 'pkg', 'Atomic JSON Storage'] },
      { category: 'Delivery', items: ['Standalone .exe & Linux Binary', 'Zero-Internet Design'] }
    ],
    outcome: [
      'Deployed cleanly in rural education centers with zero internet dependency',
      'Ran stably on legacy classroom computers with under 2GB RAM',
      'Zero corrupted progress files reported even across frequent power outages',
      'Gave hundreds of students self-paced video and quiz access offline'
    ],
    learnings: [
      'Building software for real constraints teaches you to cut every unnecessary layer.',
      'Packaging away installation complexity is what makes software actually usable for non-technical teachers.'
    ]
  }
];
