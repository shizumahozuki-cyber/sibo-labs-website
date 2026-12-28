export const pillars = [
  { id: "build", name: "Build", text: "Create websites, applications and custom digital products." },
  { id: "automate", name: "Automate", text: "Connect workflows, eliminate repetitive tasks and improve operations." },
  { id: "grow", name: "Grow", text: "Give your business the technology and infrastructure to scale." },
] as const;

export const processStages = [
  { name: "Discover", text: "Understand the business, its needs and its challenges.", output: "A shared picture of the problem", detail: "We talk to the people who do the work and map how it runs today." },
  { name: "Strategize", text: "Identify opportunities and design the right solution.", output: "Scope, plan and price", detail: "You get options with trade-offs, including what not to build." },
  { name: "Build", text: "Develop the website, application, AI or business system.", output: "Working software to try", detail: "We show progress in stages, so you can react early." },
  { name: "Integrate", text: "Connect tools, databases, APIs and workflows.", output: "Tools that share data", detail: "The new system fits into what you already use." },
  { name: "Launch", text: "Test, deploy and introduce the solution.", output: "A team that can use it", detail: "We test with real cases and walk your team through it." },
  { name: "Evolve", text: "Monitor, maintain and continuously improve.", output: "A system that keeps up", detail: "We watch how it performs and improve what matters next." },
] as const;

export const about = {
  mission:
    "To make intelligent technology more accessible to businesses by building practical software, AI and automation solutions that create meaningful impact.",
  vision:
    "To become a technology company that empowers businesses and people through intelligent products, connected systems and continuous innovation.",
  story: [
    "Sibo Labs builds AI-powered solutions, custom software, websites, automation and business systems. We work with companies that want technology to remove work, not add to it.",
    "Client projects are where we start, not where we stop. Each one teaches us which problems keep coming back, and those are the problems we want to solve with our own software products.",
    "Our first market is the Philippines, and we intend to work with businesses well beyond it.",
  ],
  values: [
    { name: "Innovation", text: "We use new technology when it solves the problem better, and say so when it does not." },
    { name: "Collaboration", text: "The people who do the work help shape what we build." },
    { name: "Growth", text: "We measure a project by what your business can do afterwards." },
  ],
  direction: [
    { name: "Custom projects", text: "Websites, software, AI and automation built for individual clients." },
    { name: "Ongoing operations", text: "Maintenance, monitoring and improvement for the systems businesses rely on." },
    { name: "Our own products", text: "Software and platforms developed by Sibo Labs from problems we see repeatedly." },
  ],
  /** Add people here to replace the placeholder. Never publish an unverified biography. */
  founders: [] as { name: string; role: string; bio: string; photo: string | null }[],
};

export const partners = {
  what: "The Sibo Partner Network is for people and companies who introduce businesses to technology that solves a real need. Partners bring the relationship. Sibo Labs handles the solution, delivery and support.",
  who: [
    "Sales professionals and business consultants",
    "Agencies and freelancers whose clients ask for software or AI",
    "IT providers who want to offer more without building it",
    "Community and industry connectors with a trusted network",
  ],
  roles: [
    { id: "referral", name: "Referral Partner", text: "Introduce a business that needs help. We take the conversation from there.", does: "Makes the introduction" },
    { id: "sales", name: "Sales Partner", text: "Find opportunities, qualify them and guide customers through to a decision.", does: "Leads the customer relationship" },
    { id: "solution", name: "Solution Partner", text: "Pair your own services with ours and deliver a complete result to your client.", does: "Delivers alongside Sibo Labs" },
    { id: "industry", name: "Industry Partner", text: "Bring deep knowledge of one field and help shape solutions for it.", does: "Shapes industry solutions" },
  ],
  benefits: [
    { name: "A wider offer", text: "Bring websites, software, AI and automation to your customers without building a team." },
    { name: "Technical backing", text: "Our team joins discovery, scoping and demos when a deal needs it." },
    { name: "Training and resources", text: "Product knowledge, sales guides and materials to help you explain solutions clearly." },
    { name: "Clear deal ownership", text: "Registered opportunities are tracked so contributions are recognized." },
  ],
  commission: {
    /** Set to a string once the policy is final, e.g. "See the partner agreement, version 1.0". */
    policy: null as string | null,
    principles: [
      "Commission is based on completed sales to real customers.",
      "Rates, timing and conditions are set out in a written partner agreement.",
      "There is no fee to apply and no reward for recruiting other partners.",
      "Results depend on your own activity and market. We do not promise income.",
    ],
  },
  steps: ["Apply with a few details about you and your network", "Have a short call so both sides can check the fit", "Review and sign the partner agreement", "Complete onboarding and register your first opportunity"],
};
