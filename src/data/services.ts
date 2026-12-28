export type Service = {
  slug: "websites" | "software" | "ai" | "automation" | "systems" | "operations";
  /** Matches an id in `serviceChoices` so the inquiry form can pre-select it. */
  choice: string;
  name: string;
  short: string;
  line: string;
  object: string;
  headline: string;
  summary: string;
  signals: string[];
  offerings: { name: string; detail: string }[];
  flow: { title: string; steps: { label: string; detail: string }[] };
  deliverables: string[];
  questions: { q: string; a: string }[];
  industries: string[];
};

export const services: Service[] = [
  {
    slug: "websites",
    choice: "website",
    name: "Websites & Digital Experiences",
    short: "Websites",
    line: "Sites that explain what you do and turn visits into inquiries, bookings and orders.",
    object: "websites",
    headline: "A website that does part of the selling.",
    summary:
      "We design and build websites around one question: what should a visitor be able to do here? Then we make that fast, clear and easy on a phone.",
    signals: [
      "Customers message you to ask things your site should already answer.",
      "The site looks dated, loads slowly or breaks on mobile.",
      "You take bookings or orders through chat and lose track of them.",
    ],
    offerings: [
      { name: "Business websites", detail: "A clear home for your company, services and contact details." },
      { name: "Landing pages", detail: "One page, one offer, one action. Built for campaigns." },
      { name: "E-commerce websites", detail: "Catalog, cart, payment and order handling in one place." },
      { name: "Booking websites", detail: "Customers pick a time themselves, and your calendar stays accurate." },
      { name: "Website redesign", detail: "Keep what works, fix what does not, and protect your search traffic." },
      { name: "Website optimization", detail: "Faster pages, better search visibility and accessibility fixes." },
    ],
    flow: {
      title: "What happens when a customer books online",
      steps: [
        { label: "Visitor picks a service", detail: "Prices and availability are visible up front." },
        { label: "Chooses a time", detail: "Only open slots from your calendar are shown." },
        { label: "Gets a confirmation", detail: "Sent automatically by email or text." },
        { label: "You see the booking", detail: "It lands in your calendar or system, not a chat thread." },
      ],
    },
    deliverables: ["Page structure and copy guidance", "Responsive design", "Built and tested website", "Search and analytics setup", "Editing guide for your team"],
    questions: [
      { q: "Can we update the site ourselves?", a: "Yes. We agree on what your team needs to edit and set that up, then show you how to use it." },
      { q: "Do you handle hosting and domains?", a: "We can set them up in your name so you own them, and maintain them afterwards if you want us to." },
      { q: "Can you work with our existing site?", a: "Often, yes. We review it first and tell you whether improving it or rebuilding it makes more sense." },
    ],
    industries: ["dental", "retail", "hospitality"],
  },
  {
    slug: "software",
    choice: "app",
    name: "Apps & Custom Software",
    short: "Software",
    line: "Web and mobile applications shaped around how your business really works.",
    object: "software",
    headline: "Software that fits the way you work.",
    summary:
      "When off-the-shelf tools force you into workarounds, a custom application can be the simpler option. We plan it with the people who will use it, then build it in usable stages.",
    signals: [
      "Your team runs a critical process on spreadsheets and memory.",
      "You pay for several tools and still copy data between them.",
      "Customers or staff need access to something no existing app offers.",
    ],
    offerings: [
      { name: "Web applications", detail: "Runs in the browser, so there is nothing for your team to install." },
      { name: "Mobile applications", detail: "Apps for customers or field staff on iOS and Android." },
      { name: "Business applications", detail: "Tools built around one job, such as quoting, scheduling or inventory." },
      { name: "Customer portals", detail: "Give clients a place to see status, files and requests." },
      { name: "Internal software", detail: "Replace shared spreadsheets with something that has rules and history." },
      { name: "Custom platforms", detail: "Larger systems with several user types, designed to grow." },
    ],
    flow: {
      title: "How an idea becomes working software",
      steps: [
        { label: "Map the process", detail: "We document how the work is done today, including the exceptions." },
        { label: "Prototype", detail: "You click through the key screens before we build them." },
        { label: "Build in stages", detail: "The most useful part ships first and your team starts using it." },
        { label: "Refine with real use", detail: "Feedback from daily work shapes the next stage." },
      ],
    },
    deliverables: ["Process map and scope", "Clickable prototype", "Working application", "User roles and permissions", "Documentation and handover"],
    questions: [
      { q: "Who owns the software?", a: "Ownership, licensing and source code access are written into the agreement before work starts." },
      { q: "Do we need to build everything at once?", a: "No. We recommend starting with the part that removes the most work, then expanding." },
      { q: "Can it connect to tools we already use?", a: "Usually. If the other tool has an API or an export, we can plan a connection." },
    ],
    industries: ["professional-services", "real-estate", "retail"],
  },
  {
    slug: "ai",
    choice: "ai",
    name: "AI Solutions",
    short: "AI",
    line: "Assistants that answer, find and draft using your own approved information.",
    object: "ai",
    headline: "AI with a real job to do.",
    summary:
      "We build assistants that work from your documents, services and rules. Each one has a defined role, clear limits and a way to hand over to a person.",
    signals: [
      "Your team answers the same questions every day.",
      "Inquiries arrive after hours and wait until morning.",
      "Useful knowledge is buried in documents nobody can search.",
    ],
    offerings: [
      { name: "AI chatbots", detail: "Answer common questions on your website or messaging channels." },
      { name: "AI business assistants", detail: "Help staff draft, summarize and look things up." },
      { name: "AI receptionists", detail: "Handle first contact, gather details and route the inquiry." },
      { name: "AI knowledge assistants", detail: "Search policies, manuals and records in plain language." },
      { name: "AI document assistants", detail: "Pull key details out of forms, contracts and reports for review." },
      { name: "AI-powered applications", detail: "Add AI features to new or existing software." },
    ],
    flow: {
      title: "How an AI receptionist handles an inquiry",
      steps: [
        { label: "Customer asks", detail: "On your website or a messaging channel, at any hour." },
        { label: "Assistant checks your content", detail: "It answers from information you approved." },
        { label: "Collects the details", detail: "Name, need and preferred schedule." },
        { label: "Hands over to a person", detail: "Your team gets the full conversation and takes it from there." },
      ],
    },
    deliverables: ["Defined role and limits", "Approved knowledge base", "Working assistant", "Handover to your team", "Testing with real questions"],
    questions: [
      { q: "Will it make things up?", a: "AI can make mistakes. We limit assistants to approved content, test them with real questions and keep a path to a person." },
      { q: "What happens to our data?", a: "We agree on what data is used, where it is processed and who can see it before anything is connected." },
      { q: "Do we need clean data first?", a: "You need accurate content. We help you pick the documents that matter and fix the gaps." },
    ],
    industries: ["dental", "professional-services", "hospitality"],
  },
  {
    slug: "automation",
    choice: "automation",
    name: "Business Automation",
    short: "Automation",
    line: "Connect your tools so routine work moves forward without someone pushing it.",
    object: "automation",
    headline: "Let routine work run itself.",
    summary:
      "Follow-ups, reminders, data entry and approvals follow rules. We find those rules, connect the tools involved and let your team spend time on work that needs judgment.",
    signals: [
      "Leads go cold because nobody followed up in time.",
      "Staff retype the same details into two or three systems.",
      "Reminders depend on someone remembering to send them.",
    ],
    offerings: [
      { name: "Workflow automation", detail: "Move tasks, approvals and updates along by rule." },
      { name: "CRM automation", detail: "Keep customer records current without manual entry." },
      { name: "Lead management", detail: "Capture, assign and follow up on every inquiry." },
      { name: "Appointment automation", detail: "Confirmations, reminders and rescheduling." },
      { name: "Notifications", detail: "The right person hears about it on the right channel." },
      { name: "Third-party integrations", detail: "Connect the software you already pay for." },
    ],
    flow: {
      title: "How a new lead moves without manual work",
      steps: [
        { label: "Form is submitted", detail: "From your website, an ad or a landing page." },
        { label: "Record is created", detail: "Contact and source are saved in your CRM." },
        { label: "Right person is notified", detail: "Assigned by location, service or workload." },
        { label: "Follow-up is scheduled", detail: "If nobody replies in time, the system prompts them." },
      ],
    },
    deliverables: ["Workflow audit", "Automation design", "Connected and tested workflows", "Error alerts", "Plain-language documentation"],
    questions: [
      { q: "Do we have to change our tools?", a: "Not usually. We start with what you have and only suggest a change when a tool cannot be connected." },
      { q: "What if an automation fails?", a: "We add alerts and logs so failures are visible, and we can monitor them for you." },
      { q: "Where should we start?", a: "With one frequent, rule-based task. It is quick to build and shows you whether to continue." },
    ],
    industries: ["real-estate", "dental", "retail"],
  },
  {
    slug: "systems",
    choice: "system",
    name: "Business Systems",
    short: "Systems",
    line: "One place for clients, people, operations and reporting.",
    object: "systems",
    headline: "See the whole business in one place.",
    summary:
      "We design systems that bring your records, workflows and reports together, so decisions rest on current information instead of last week's spreadsheet.",
    signals: [
      "Getting a simple number takes a day of asking around.",
      "Every department keeps its own version of the truth.",
      "Growth means more admin instead of more output.",
    ],
    offerings: [
      { name: "Custom dashboards", detail: "The figures you act on, from the systems you use." },
      { name: "Business management systems", detail: "Operations, records and approvals under one roof." },
      { name: "Client management systems", detail: "Every client, conversation and document together." },
      { name: "Employee portals", detail: "Requests, schedules, files and announcements for your team." },
      { name: "Reporting systems", detail: "Regular reports that build and send themselves." },
      { name: "Integrated business platforms", detail: "Several functions sharing one database." },
    ],
    flow: {
      title: "How scattered records become one system",
      steps: [
        { label: "Find the sources", detail: "Spreadsheets, apps, paper forms and inboxes." },
        { label: "Agree on one structure", detail: "One definition for a client, an order, a job." },
        { label: "Move the data", detail: "Cleaned, checked and imported with your team." },
        { label: "Work from one system", detail: "Everyone sees the same records, limited by role." },
      ],
    },
    deliverables: ["Data and process review", "System design", "Migration plan", "Working system with roles", "Team training"],
    questions: [
      { q: "Can you move our existing data?", a: "Yes. We review its quality first, then agree on what to migrate, clean or archive." },
      { q: "Can access be limited by role?", a: "Yes. Permissions are part of the design from the start." },
      { q: "Is this only for large companies?", a: "No. Smaller teams often start with one module, such as client records, and add more later." },
    ],
    industries: ["professional-services", "hospitality", "retail"],
  },
  {
    slug: "operations",
    choice: "support",
    name: "AI Operations & Support",
    short: "Operations",
    line: "Ongoing care for the websites, automations and AI you depend on.",
    object: "operations",
    headline: "Launch is the start of the work.",
    summary:
      "Software needs attention after it goes live. We watch it, update it and improve it, so small issues get fixed before customers notice them.",
    signals: [
      "Your site or system has not been updated since it launched.",
      "You find out something broke when a customer tells you.",
      "Your AI assistant gives answers that are out of date.",
    ],
    offerings: [
      { name: "Website maintenance", detail: "Updates, backups, security patches and content changes." },
      { name: "AI system monitoring", detail: "Review conversations and catch wrong or missing answers." },
      { name: "Automation monitoring", detail: "Alerts when a workflow fails, and a person who responds." },
      { name: "Knowledge-base updates", detail: "Keep AI content in step with your prices, hours and policies." },
      { name: "System optimization", detail: "Regular tuning for speed, cost and reliability." },
      { name: "Technical support", detail: "A direct line for questions and issues." },
    ],
    flow: {
      title: "How an issue is handled",
      steps: [
        { label: "Something changes", detail: "A failed workflow, a slow page, an outdated answer." },
        { label: "We get the alert", detail: "Monitoring flags it, or you report it." },
        { label: "Fix and check", detail: "We resolve the cause and confirm it holds." },
        { label: "You get a summary", detail: "What happened, what we did and what to watch." },
      ],
    },
    deliverables: ["System review", "Monitoring setup", "Maintenance schedule", "Regular summary", "Improvement list"],
    questions: [
      { q: "Do you support systems you did not build?", a: "Often. We review the system first so we can say honestly what we can support." },
      { q: "Is there a long contract?", a: "Terms are agreed per client, based on what needs looking after." },
      { q: "How fast do you respond?", a: "Response times depend on the support plan and are written into it." },
    ],
    industries: ["dental", "professional-services", "hospitality"],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
