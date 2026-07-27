import type { IndustryContent, ThemeTokens } from "../types";

type DemoConfig = {
  id: string;
  category: string;
  companyName: string;
  initial: string;
  focus: string;
  audience: string;
  location: string;
  primary: string;
  accent: string;
  mood: ThemeTokens["mood"];
  services: [string, string, string, string];
};

const configs: DemoConfig[] = [
  { id: "travel", category: "Hospitality & Travel", companyName: "Roamwell Travel", initial: "RT", focus: "unforgettable journeys", audience: "curious travellers", location: "Austin, TX", primary: "14 116 144", accent: "251 191 36", mood: "nature", services: ["Custom Itineraries", "Group Escapes", "Flight & Stay", "Travel Support"] },
  { id: "construction", category: "Construction & Design", companyName: "Stonebridge Build", initial: "SB", focus: "spaces built to last", audience: "homeowners and developers", location: "Denver, CO", primary: "146 64 14", accent: "245 158 11", mood: "warm", services: ["New Construction", "Renovations", "Project Planning", "Site Management"] },
  { id: "architect", category: "Construction & Design", companyName: "Lineform Architects", initial: "LA", focus: "architecture with purpose", audience: "visionary property owners", location: "Portland, OR", primary: "51 65 85", accent: "34 197 94", mood: "cool", services: ["Residential Design", "Commercial Spaces", "Planning Approval", "Interior Architecture"] },
  { id: "interior", category: "Construction & Design", companyName: "Haven & Hue", initial: "HH", focus: "interiors that feel like you", audience: "people ready to love their space", location: "Los Angeles, CA", primary: "190 24 93", accent: "251 191 36", mood: "luxury", services: ["Full-Service Design", "Room Refresh", "Space Planning", "Styling & Sourcing"] },
  { id: "marketing", category: "Technology & Software", companyName: "SignalCraft Digital", initial: "SD", focus: "brands people choose", audience: "ambitious growing businesses", location: "New York, NY", primary: "109 40 217", accent: "6 182 212", mood: "energetic", services: ["Brand Strategy", "Paid Media", "Social Content", "SEO Growth"] },
  { id: "cybersecurity", category: "Technology & Software", companyName: "Aegis Cyber", initial: "AC", focus: "security without uncertainty", audience: "modern teams and enterprises", location: "Boston, MA", primary: "30 64 175", accent: "45 212 191", mood: "cool", services: ["Risk Assessments", "Managed Defense", "Cloud Security", "Incident Response"] },
  { id: "portfolio", category: "Creative", companyName: "Mira Vale Studio", initial: "MV", focus: "ideas made visible", audience: "founders and cultural brands", location: "Brooklyn, NY", primary: "124 58 237", accent: "244 114 182", mood: "energetic", services: ["Art Direction", "Visual Identity", "Digital Experiences", "Campaign Concepts"] },
  { id: "photographer", category: "Creative", companyName: "Northlight Photo", initial: "NP", focus: "moments worth returning to", audience: "couples, families, and brands", location: "Seattle, WA", primary: "55 48 163", accent: "251 191 36", mood: "luxury", services: ["Weddings", "Portrait Sessions", "Brand Photography", "Event Coverage"] },
  { id: "fashion", category: "Retail", companyName: "Aster Atelier", initial: "AA", focus: "modern pieces with character", audience: "style-conscious originals", location: "Chicago, IL", primary: "190 24 93", accent: "253 164 175", mood: "luxury", services: ["New Collection", "Personal Styling", "Made to Order", "Private Appointments"] },
  { id: "jewelry", category: "Retail", companyName: "Lumen Jewels", initial: "LJ", focus: "jewellery for every chapter", audience: "people marking meaningful moments", location: "San Francisco, CA", primary: "120 53 15", accent: "234 179 8", mood: "luxury", services: ["Fine Jewellery", "Custom Design", "Engagement Rings", "Care & Repair"] },
  { id: "cardealer", category: "Retail", companyName: "Apex Motor House", initial: "AM", focus: "the drive you have been waiting for", audience: "confident car buyers", location: "Dallas, TX", primary: "185 28 28", accent: "249 115 22", mood: "energetic", services: ["New Vehicles", "Pre-Owned Picks", "Finance Options", "Service Center"] },
  { id: "electronics", category: "Retail", companyName: "Circuit & Co.", initial: "CC", focus: "technology that fits your life", audience: "everyday creators and connected homes", location: "San Jose, CA", primary: "8 145 178", accent: "168 85 247", mood: "cool", services: ["Latest Tech", "Smart Home", "Expert Advice", "Repairs & Care"] },
  { id: "furniture", category: "Retail", companyName: "Oak & Form", initial: "OF", focus: "furniture made for living", audience: "thoughtful homeowners", location: "Nashville, TN", primary: "120 53 15", accent: "132 204 22", mood: "warm", services: ["Living Room", "Dining & Bedroom", "Custom Pieces", "Design Consultations"] },
  { id: "vet", category: "Healthcare", companyName: "Paws & Practice", initial: "PP", focus: "care for every kind of family", audience: "pets and the people who love them", location: "Minneapolis, MN", primary: "5 150 105", accent: "251 191 36", mood: "nature", services: ["Wellness Visits", "Urgent Care", "Dental Care", "Pet Nutrition"] },
  { id: "ngo", category: "Community", companyName: "Common Ground Fund", initial: "CG", focus: "stronger communities, together", audience: "neighbours, volunteers, and supporters", location: "Philadelphia, PA", primary: "22 101 52", accent: "249 115 22", mood: "nature", services: ["Community Programs", "Volunteer Network", "Local Grants", "Impact Partnerships"] },
  { id: "eventplanner", category: "Hospitality & Travel", companyName: "Gathered Events", initial: "GE", focus: "celebrations made effortless", audience: "hosts with something worth celebrating", location: "Miami, FL", primary: "219 39 119", accent: "45 212 191", mood: "energetic", services: ["Wedding Planning", "Corporate Events", "Creative Production", "Day-Of Coordination"] },
  { id: "finance", category: "Professional Services", companyName: "Northstar Finance", initial: "NF", focus: "clarity for your financial future", audience: "individuals and growing businesses", location: "Charlotte, NC", primary: "30 64 175", accent: "34 197 94", mood: "cool", services: ["Financial Planning", "Investment Strategy", "Business Finance", "Retirement Planning"] },
  { id: "insurance", category: "Professional Services", companyName: "Harborline Insurance", initial: "HI", focus: "confidence for what matters", audience: "families and business owners", location: "Tampa, FL", primary: "3 105 161", accent: "45 212 191", mood: "cool", services: ["Home & Auto", "Life Protection", "Business Cover", "Claims Support"] },
  { id: "yoga", category: "Fitness & Wellness", companyName: "Stillhouse Yoga", initial: "SY", focus: "move, breathe, belong", audience: "every body and every level", location: "Boulder, CO", primary: "124 58 237", accent: "132 204 22", mood: "nature", services: ["Flow Classes", "Restorative Yoga", "Private Sessions", "Teacher Training"] },
  { id: "startup", category: "Technology & Software", companyName: "Ventureloom", initial: "VL", focus: "the momentum to build boldly", audience: "early-stage founders", location: "San Francisco, CA", primary: "79 70 229", accent: "45 212 191", mood: "energetic", services: ["Product Launch", "Growth Sprints", "Founder Network", "Investor Readiness"] },
  { id: "logistics", category: "Retail", companyName: "Waypoint Logistics", initial: "WL", focus: "every delivery, exactly where it needs to be", audience: "businesses that need dependable movement", location: "Memphis, TN", primary: "15 118 110", accent: "249 115 22", mood: "cool", services: ["Freight Forwarding", "Warehousing", "Last-Mile Delivery", "Supply Planning"] },
  { id: "ecommerce", category: "Retail", companyName: "Cartwise Commerce", initial: "CW", focus: "online stores that sell smarter", audience: "product-led retailers", location: "Atlanta, GA", primary: "37 99 235", accent: "244 114 182", mood: "energetic", services: ["Storefront Design", "Conversion Strategy", "Email Retention", "Marketplace Growth"] },
  { id: "bakery", category: "Food & Beverage", companyName: "Golden Crumb Bakery", initial: "GC", focus: "baked fresh, shared warmly", audience: "locals with a taste for the good stuff", location: "Portland, ME", primary: "180 83 9", accent: "251 191 36", mood: "warm", services: ["Morning Pastries", "Artisan Bread", "Celebration Cakes", "Catering"] },
  { id: "musicschool", category: "Education", companyName: "Crescendo Music School", initial: "CM", focus: "find your sound", audience: "aspiring musicians of every age", location: "Austin, TX", primary: "109 40 217", accent: "244 114 182", mood: "energetic", services: ["Private Lessons", "Group Classes", "Band Programs", "Performance Coaching"] },
];

function makeDemo(config: DemoConfig): IndustryContent {
  const [firstService, secondService, thirdService, fourthService] = config.services;
  const query = `${config.id} business ${config.focus}`;
  return {
    id: config.id,
    category: config.category,
    companyName: config.companyName,
    tagline: `Thoughtful ${config.focus}, tailored to you.`,
    logoInitial: config.initial,
    heroTitle: `A Better Way To Experience ${config.focus}`,
    heroHighlight: config.focus,
    heroSubtitle: `${config.companyName} brings expertise, care, and clear next steps to ${config.audience}.`,
    heroCtaPrimary: "Get Started",
    heroCtaSecondary: "Explore Our Work",
    heroImageQuery: query,
    aboutTitle: `Built Around ${config.audience}`,
    aboutBody: `We pair considered strategy with hands-on service, helping ${config.audience} move from an idea to a result they can feel proud of.`,
    aboutImageQuery: `${config.id} team at work`,
    theme: { primary: config.primary, secondary: "15 23 42", accent: config.accent, surface: "248 250 252", surfaceMuted: "226 232 240", ink: "15 23 42", inkMuted: "71 85 105", radius: "0.9rem", headingFont: "Sora", bodyFont: "Inter", mood: config.mood },
    stats: [
      { id: "s1", label: "Happy Clients", value: 1200, suffix: "+", icon: "Heart" },
      { id: "s2", label: "Years of Expertise", value: 12, suffix: "+", icon: "Award" },
      { id: "s3", label: "Projects Delivered", value: 860, suffix: "+", icon: "Sparkles" },
      { id: "s4", label: "Client Rating", value: 5, suffix: "/5", icon: "Star" },
    ],
    services: [
      { id: "sv1", title: firstService, description: `Focused ${firstService.toLowerCase()} shaped around your goals.`, icon: "Compass" },
      { id: "sv2", title: secondService, description: `Practical support from specialists who care about the details.`, icon: "Layers" },
      { id: "sv3", title: thirdService, description: `A clear, collaborative process from first conversation to finish.`, icon: "Sparkles" },
      { id: "sv4", title: fourthService, description: `Responsive guidance whenever you need the next step.`, icon: "HeartHandshake" },
    ],
    gallery: [
      { id: "g1", caption: "The details that matter", query: `${config.id} detail` },
      { id: "g2", caption: "Working together", query: `${config.id} team` },
      { id: "g3", caption: "Made for real life", query: `${config.id} customer experience` },
      { id: "g4", caption: "Our latest work", query: `${config.id} project` },
    ],
    testimonials: [
      { id: "t1", name: "Alex Morgan", role: "Client", quote: `The team made the entire experience feel simple, personal, and genuinely exciting.`, rating: 5, avatarSeed: `${config.id}-alex` },
      { id: "t2", name: "Priya Shah", role: "Client", quote: `Clear communication, thoughtful expertise, and a result that exceeded our expectations.`, rating: 5, avatarSeed: `${config.id}-priya` },
      { id: "t3", name: "Jordan Lee", role: "Client", quote: `Every detail was handled with care. I would recommend them without hesitation.`, rating: 5, avatarSeed: `${config.id}-jordan` },
    ],
    pricing: [
      { id: "p1", name: "Essentials", price: "$149", period: "/start", description: "A confident first step.", features: ["Discovery call", "Expert guidance", "Clear next steps"], ctaLabel: "Start Here" },
      { id: "p2", name: "Signature", price: "$499", period: "/package", description: "Our most complete experience.", features: ["Everything in Essentials", "Tailored plan", "Priority support"], highlighted: true, ctaLabel: "Choose Signature" },
      { id: "p3", name: "Custom", price: "Let's talk", description: "For bigger goals and bespoke needs.", features: ["Dedicated specialist", "Flexible scope", "Ongoing partnership"], ctaLabel: "Plan Together" },
    ],
    faqs: [
      { id: "f1", question: "How do we get started?", answer: "Book a short introductory call and we will recommend the best next step for your needs." },
      { id: "f2", question: "Can you tailor your services?", answer: "Absolutely. Every engagement begins with your goals, timeline, and priorities." },
      { id: "f3", question: "Do you work remotely?", answer: "Yes. We support clients locally and remotely, with a process designed to stay clear and connected." },
    ],
    team: [
      { id: "tm1", name: "Avery Quinn", role: "Founder & Director", bio: "Leads every project with curiosity, clarity, and care.", avatarSeed: `${config.id}-avery` },
      { id: "tm2", name: "Sam Rivera", role: "Client Experience Lead", bio: "Keeps each detail moving smoothly from first hello to final handoff.", avatarSeed: `${config.id}-sam` },
      { id: "tm3", name: "Taylor Brooks", role: "Specialist", bio: "Brings focused expertise and fresh thinking to every engagement.", avatarSeed: `${config.id}-taylor` },
    ],
    blog: [
      { id: "b1", title: `How to make your next ${config.category.toLowerCase()} decision with confidence`, excerpt: "Three practical ideas for getting clear before you commit.", date: "2026-07-10", readMinutes: 4, category: "Guides" },
      { id: "b2", title: "The value of getting the details right", excerpt: "Why a thoughtful process creates a better result.", date: "2026-06-18", readMinutes: 3, category: "Insights" },
      { id: "b3", title: "What a great client experience really feels like", excerpt: "The small decisions that make a lasting difference.", date: "2026-05-29", readMinutes: 5, category: "Stories" },
    ],
    contact: { address: `120 Market Street, ${config.location}`, phone: "+1 (555) 014-2000", email: `hello@${config.id}demo.com`, hours: "Mon–Fri 9AM–6PM", mapQuery: `${config.companyName} ${config.location}`, whatsappNumber: "15550142000" },
    ctaTitle: `Ready for ${config.focus}?`,
    ctaSubtitle: `Tell us what you have in mind. We will help you find the right way forward.`,
    seo: { title: `${config.companyName} | ${config.focus}`, description: `${config.companyName} helps ${config.audience} with expert, thoughtful service in ${config.location}.`, keywords: [config.id, config.category, config.focus, config.companyName], ogImageQuery: query, schemaType: "LocalBusiness" },
  };
}

export const ADDITIONAL_INDUSTRIES = configs.map(makeDemo);
