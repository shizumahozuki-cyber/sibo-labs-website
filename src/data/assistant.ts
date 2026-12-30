export type AssistantTopic = { id: string; question: string; names?: string[]; keywords: string[]; answer: string; links: { label: string; href: string }[] };

/**
 * Approved content for the Sibo assistant. Until a live AI backend is connected,
 * these are the only answers it can give. See docs/assistant-api.md.
 */
export const assistant = {
  welcome:
    "Hi! I'm Sibo. Looking for the right technology solution for your business? I can help you explore what we build.",
  fallback:
    "I don't have an approved answer for that yet. The team can help: send your question through the contact page.",
  /** `keywords` count one point each. A name in `names` decides the topic at once. */
  topics: [
    { id: "what", question: "What does Sibo Labs do?", keywords: ["sibo", "company", "do", "about", "who"], answer: "Sibo Labs builds AI solutions, custom software, websites, automation and business systems. The goal is to help businesses run with less manual work and room to grow.", links: [{ label: "About Sibo Labs", href: "/about" }] },
    { id: "services", question: "What services do you offer?", keywords: ["service", "services", "offer", "website", "app", "software", "build", "system", "dashboard"], answer: "There are six areas: websites, apps and custom software, AI solutions, business automation, business systems, and ongoing operations and support.", links: [{ label: "See all solutions", href: "/solutions" }] },
    { id: "ai", question: "I need an AI assistant.", keywords: ["ai", "assistant", "chatbot", "receptionist", "bot"], answer: "We build assistants that answer from your approved information, collect details and hand over to your team. A good first step is listing the questions your staff answer most.", links: [{ label: "AI Solutions", href: "/solutions/ai" }, { label: "Discuss an assistant", href: "/contact?service=ai" }] },
    { id: "automation", question: "I want to automate my business.", keywords: ["automate", "automation", "workflow", "crm", "lead", "reminder", "integrate"], answer: "Start with one frequent task that follows clear rules, such as lead follow-up or appointment reminders. We connect the tools you already use and build from there.", links: [{ label: "Business Automation", href: "/solutions/automation" }, { label: "Describe your workflow", href: "/contact?service=automation" }] },
    { id: "products", question: "What products are you building?", names: ["siboflow", "siboos", "siboai"], keywords: ["product", "products", "waitlist", "platform"], answer: "SiboOS, a business platform, is in development and not ready to use yet. SiboFlow for automation and SiboAI for assistants are ideas we are testing. You can join a waitlist for each one.", links: [{ label: "See the products", href: "/products" }, { label: "SiboOS", href: "/products/siboos" }] },
    { id: "partner", question: "How can I become a partner?", keywords: ["partner", "partners", "commission", "refer", "referral", "sell"], answer: "The Partner Network is for people who introduce businesses to technology they need. You can apply online. Terms are set out in a written agreement, and there is no fee to apply.", links: [{ label: "Partner Network", href: "/partners" }, { label: "Apply", href: "/partners#apply" }] },
    { id: "start", question: "How do I start a project?", keywords: ["start", "project", "price", "cost", "budget", "quote", "contact", "talk", "how much"], answer: "Tell us about the business, the problem and a rough budget. We review it, then set up a discovery call. Scope and price are agreed before any work begins.", links: [{ label: "Start a project", href: "/contact" }] },
  ] as AssistantTopic[],
};
