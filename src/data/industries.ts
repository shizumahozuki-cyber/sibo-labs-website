export type Industry = {
  slug: string;
  name: string;
  short: string;
  line: string;
  object: string;
  headline: string;
  overview: string;
  challenges: { problem: string; response: string; service: string }[];
  workflow: { title: string; steps: { who: "Customer" | "System" | "Team"; label: string }[] };
  benefits: string[];
};

export const industries: Industry[] = [
  {
    slug: "dental",
    name: "Healthcare & Dental Clinics",
    short: "Dental & healthcare",
    line: "Fewer missed appointments, less front-desk admin.",
    object: "dental",
    headline: "Give the front desk its time back.",
    overview:
      "Clinics run on appointments, records and trust. We help with the work around care: booking, reminders, common questions and follow-ups, so staff can focus on the patient in front of them.",
    challenges: [
      { problem: "Patients book by call or chat, and messages pile up during procedures.", response: "Online booking that shows real availability and confirms automatically.", service: "websites" },
      { problem: "No-shows leave gaps in the schedule.", response: "Automatic reminders with a simple way to confirm or reschedule.", service: "automation" },
      { problem: "Staff answer the same questions about services, hours and preparation.", response: "An assistant that answers from clinic-approved information and hands over the rest.", service: "ai" },
      { problem: "Records and follow-ups sit in separate places.", response: "A client management system with access limited by role.", service: "systems" },
    ],
    workflow: {
      title: "From inquiry to follow-up visit",
      steps: [
        { who: "Customer", label: "Asks about a cleaning on the clinic website" },
        { who: "System", label: "Answers, then offers open time slots" },
        { who: "Customer", label: "Books a slot and gets a confirmation" },
        { who: "System", label: "Sends a reminder before the visit" },
        { who: "Team", label: "Sees the patient, notes the next visit" },
        { who: "System", label: "Schedules the recall reminder" },
      ],
    },
    benefits: ["Bookings arrive outside clinic hours", "Less time on repeated questions", "Fewer gaps caused by forgotten visits", "Follow-ups that do not depend on memory"],
  },
  {
    slug: "real-estate",
    name: "Real Estate",
    short: "Real estate",
    line: "Every inquiry captured, assigned and followed up.",
    object: "realestate",
    headline: "Never lose a serious buyer in the inbox.",
    overview:
      "Real estate moves on speed and follow-up. We connect listings, inquiries and agents so each lead reaches the right person with the details they need.",
    challenges: [
      { problem: "Leads come from many portals, ads and pages, and some are never answered.", response: "One pipeline that captures every inquiry with its source.", service: "automation" },
      { problem: "Agents spend hours on inquiries that are not ready to buy.", response: "An assistant that asks the first questions and passes on the details.", service: "ai" },
      { problem: "Listings are outdated or hard to browse on a phone.", response: "A fast listing website your team can update.", service: "websites" },
      { problem: "Nobody can see where each deal stands.", response: "A dashboard showing leads, viewings and stages.", service: "systems" },
    ],
    workflow: {
      title: "From listing view to scheduled viewing",
      steps: [
        { who: "Customer", label: "Opens a listing and asks about it" },
        { who: "System", label: "Collects budget, location and timeline" },
        { who: "System", label: "Assigns an agent and creates the record" },
        { who: "Team", label: "Agent calls with the full context" },
        { who: "Customer", label: "Picks a viewing schedule" },
        { who: "System", label: "Reminds both sides and prompts the follow-up" },
      ],
    },
    benefits: ["Faster first response", "A clear owner for each lead", "Agents spend more time with serious buyers", "One view of the pipeline"],
  },
  {
    slug: "professional-services",
    name: "Professional Services",
    short: "Professional services",
    line: "Client work, documents and deadlines in order.",
    object: "professional",
    headline: "Spend your hours on expertise, not admin.",
    overview:
      "Law, accounting, consulting and agency teams sell time and judgment. We reduce the hours lost to intake, document handling, status updates and reporting.",
    challenges: [
      { problem: "Client intake takes repeated emails to complete.", response: "Guided intake forms that create the client record.", service: "automation" },
      { problem: "Finding the right document or precedent takes too long.", response: "A knowledge assistant that searches your own files.", service: "ai" },
      { problem: "Clients keep asking for status updates.", response: "A client portal with progress, files and requests.", service: "software" },
      { problem: "Workload and deadlines live in people's heads.", response: "A shared system for matters, tasks and due dates.", service: "systems" },
    ],
    workflow: {
      title: "From new client to first deliverable",
      steps: [
        { who: "Customer", label: "Completes a guided intake form" },
        { who: "System", label: "Creates the client record and folder" },
        { who: "Team", label: "Reviews the case and confirms scope" },
        { who: "System", label: "Sets tasks and deadlines from a template" },
        { who: "Team", label: "Does the work, updates the status" },
        { who: "Customer", label: "Checks progress and files in the portal" },
      ],
    },
    benefits: ["Shorter intake", "Fewer status calls and emails", "Documents that are easy to find", "Deadlines everyone can see"],
  },
  {
    slug: "retail",
    name: "Retail & Local Businesses",
    short: "Retail & local",
    line: "Sell online and in store without double work.",
    object: "retail",
    headline: "Run the shop, not the spreadsheets.",
    overview:
      "Local businesses often sell through a counter, a page and a chat thread at the same time. We bring orders, stock and customers together so you can keep up without extra admin.",
    challenges: [
      { problem: "Orders arrive by chat and get missed or mixed up.", response: "An online store with orders in one list.", service: "websites" },
      { problem: "Stock counts are never quite right.", response: "Inventory that updates with each sale, online or in store.", service: "systems" },
      { problem: "Customers ask about price and availability all day.", response: "A chatbot that answers from your catalog.", service: "ai" },
      { problem: "Past customers rarely hear from you.", response: "Simple follow-ups and offers, sent by rule and with consent.", service: "automation" },
    ],
    workflow: {
      title: "From product question to pickup",
      steps: [
        { who: "Customer", label: "Asks if an item is available" },
        { who: "System", label: "Checks stock and shares the product link" },
        { who: "Customer", label: "Orders and pays online" },
        { who: "System", label: "Updates stock and notifies the store" },
        { who: "Team", label: "Prepares the order" },
        { who: "System", label: "Tells the customer it is ready" },
      ],
    },
    benefits: ["Orders in one place", "Fewer overselling mistakes", "Quicker answers for customers", "A customer list you own"],
  },
  {
    slug: "hospitality",
    name: "Restaurants & Hospitality",
    short: "Restaurants & hospitality",
    line: "Reservations, orders and guests, coordinated.",
    object: "hospitality",
    headline: "Smooth service starts before guests arrive.",
    overview:
      "Restaurants, cafes, resorts and small hotels juggle reservations, orders and requests across many channels. We connect them so the team on the floor always knows what is next.",
    challenges: [
      { problem: "Reservations come through calls, chats and walk-ins.", response: "One reservation system with live availability.", service: "websites" },
      { problem: "Guests wait for answers on menus, rates and directions.", response: "An assistant that replies from your approved details.", service: "ai" },
      { problem: "Shift handovers lose information.", response: "A shared log for requests, tasks and issues.", service: "software" },
      { problem: "Owners cannot see performance across branches.", response: "A dashboard that brings each location together.", service: "systems" },
    ],
    workflow: {
      title: "From reservation to return visit",
      steps: [
        { who: "Customer", label: "Requests a table for Friday evening" },
        { who: "System", label: "Confirms the slot and notes the occasion" },
        { who: "System", label: "Sends a reminder with directions" },
        { who: "Team", label: "Greets the guest with the details at hand" },
        { who: "Customer", label: "Leaves feedback after the visit" },
        { who: "Team", label: "Reviews feedback and follows up" },
      ],
    },
    benefits: ["Fewer double bookings", "Faster replies to guests", "Clearer handovers between shifts", "One view across locations"],
  },
];

export const otherIndustry = {
  slug: "other",
  name: "Other Industries",
  line: "Different field, similar bottlenecks. Tell us how your work runs.",
  object: "other",
  href: "/contact?industry=other",
};

export const getIndustry = (slug: string) => industries.find((i) => i.slug === slug);
