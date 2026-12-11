export type Service = {
  slug: string;
  title: string;
  short: string;
  example: string;
  intro: string;
  outcomes: string[];
  offerings: string[];
  process: string[];
  faqs: { question: string; answer: string }[];
  seoTitle: string;
  seoDescription: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
};

export const services: Service[] = [
  {
    slug: "digital-marketing",
    title: "Digital Marketing",
    short: "Plan online ads and content so more of the right people find your business.",
    seoTitle: "Digital Marketing Services in Morena | Black Cardinal",
    seoDescription: "Practical digital marketing services in Morena for local businesses, startups and growing teams. Build visibility, reach customers and track enquiries with Black Cardinal.",
    primaryKeyword: "Digital Marketing Services in Morena",
    secondaryKeywords: ["Digital Marketing Company in Morena", "Online Marketing Company in Morena"],
    example: "For example, promote a new product on Instagram and track how many people ask about it.",
    intro: "We help you choose where to reach customers online, what to say, and how to tell whether your marketing is working.",
    outcomes: ["A clear marketing plan", "More consistent messages", "A simple view of clicks and enquiries"],
    offerings: ["A practical online marketing plan", "Planning and running campaigns", "Research on customers and competitors", "Tracking clicks, calls and enquiries"],
    process: ["Talk about your goals and customers", "Choose the right channels and messages", "Create and launch the campaign", "Review the results and improve the plan"],
    faqs: [
      { question: "Can you guarantee more sales?", answer: "No. Results depend on your market, budget and offer. We agree what to measure, track the work and make improvements based on what we learn." },
      { question: "Can you work with our current team?", answer: "Yes. We can work alongside your team or other suppliers, or help manage the agreed work for you." },
    ],
  },
  {
    slug: "social-media-marketing",
    title: "Social Media Marketing",
    short: "Plan posts that help people notice, understand and follow your business.",
    seoTitle: "Social Media Marketing Agency in Morena | Black Cardinal",
    seoDescription: "Black Cardinal helps Morena businesses plan social media content, Instagram marketing and Facebook campaigns with a clear, consistent brand voice.",
    primaryKeyword: "Social Media Marketing Agency in Morena",
    secondaryKeywords: ["Instagram Marketing Agency in Morena", "Facebook Ads Agency in Morena"],
    example: "For example, create a week of Instagram posts showing a new product, how it is made, and how to order it.",
    intro: "We help you decide what to post, create clear captions and visuals, and keep your social pages active and on-brand.",
    outcomes: ["A steady plan for posts", "A consistent look and voice", "A clearer view of what people respond to"],
    offerings: ["A simple social media plan", "Post calendars and captions", "Post and story designs", "Help reviewing comments and results"],
    process: ["Review your pages and audience", "Choose topics and a posting schedule", "Write and design the posts", "Review responses and adjust the plan"],
    faqs: [
      { question: "Which social media pages can you help with?", answer: "We can help with Instagram, Facebook, LinkedIn and other pages your customers use. We will choose based on your audience and goals." },
      { question: "Do you make the posts too?", answer: "Yes. Depending on what we agree, we can plan topics, write captions and create post designs." },
    ],
  },
  {
    slug: "influencer-marketing",
    title: "Influencer Marketing",
    short: "Connect your brand with creators whose audience and content fit your goals.",
    seoTitle: "Influencer Marketing Agency in Morena | Black Cardinal",
    seoDescription: "Plan creator partnerships and influencer campaigns with Black Cardinal, a digital marketing agency serving businesses in Morena and across India.",
    primaryKeyword: "Influencer Marketing Agency in Morena",
    secondaryKeywords: ["Creator Marketing Services", "Digital Marketing Agency in Morena"],
    example: "For example, plan a creator campaign for a new product, with agreed posts and a clear way to track enquiries.",
    intro: "We help you find suitable creators, shape a campaign that feels natural to their audience, and coordinate the content from first brief to final results.",
    outcomes: ["Creators matched to your audience", "Clear campaign briefs and deliverables", "A record of published content and results"],
    offerings: ["Creator research and shortlisting", "Campaign concepts and creator briefs", "Coordination of posts, reels and stories", "Campaign tracking and post-campaign reporting"],
    process: ["Agree on your audience, goals and budget", "Review creators and select a shortlist", "Confirm deliverables and prepare the brief", "Coordinate publishing and review results"],
    faqs: [
      { question: "Can you guarantee reach or sales?", answer: "No. Results depend on the creator, audience, offer and platform. We agree on suitable measures and report the campaign transparently." },
      { question: "Can I see the creators you work with?", answer: "Yes. Visit our influencer portfolio to explore creator profiles and featured work as it is added." },
    ],
  },
  {
    slug: "seo",
    title: "Search Engine Optimization",
    short: "Help your website show up when people search online for what you offer.",
    seoTitle: "SEO Services in Morena | Black Cardinal",
    seoDescription: "SEO services in Morena from Black Cardinal: technical checks, useful content, on-page improvements and local search support for businesses that want sustainable visibility.",
    primaryKeyword: "SEO Services in Morena",
    secondaryKeywords: ["SEO Company in Morena", "Best SEO Agency in Morena", "Local SEO Services in Morena"],
    example: "For example, help a Morena bakery improve the page people see when they search for fresh cakes nearby.",
    intro: "We check your website, improve its pages and make it easier for search engines and people to understand what you offer in Morena. SEO takes time, so we track progress and keep improving.",
    outcomes: ["A healthier, easier-to-use website", "Pages that answer customer questions", "A clearer view of search visits and enquiries"],
    offerings: ["A check of website health and speed", "Research into what customers search for", "Clearer page titles and content", "Suggestions for local search pages"],
    process: ["Check your website and search presence", "Find the most useful improvements", "Make or guide the agreed changes", "Track search visits and refine the work"],
    faqs: [
      { question: "How long does SEO take?", answer: "It usually takes months, not days. The timeline depends on your website, your competitors and the amount of work needed." },
      { question: "Can you promise the first spot on Google?", answer: "No. Google decides search positions, so nobody can honestly promise a specific ranking." },
    ],
  },
  {
    slug: "web-development",
    title: "Website Development",
    short: "Build a fast, easy-to-use website that works well on phones and computers.",
    seoTitle: "Website Development Company in Morena | Black Cardinal",
    seoDescription: "Black Cardinal is a website development company in Morena creating responsive, fast and clear business websites that make it easier for visitors to take the next step.",
    primaryKeyword: "Website Development Company in Morena",
    secondaryKeywords: ["Website Designing Company in Morena", "Ecommerce Website Development in Morena"],
    example: "For example, make a booking website for a Morena business where visitors can see services, choose a time and send a request.",
    intro: "We plan and build websites for Morena businesses that explain what you do and make the next step clear, such as calling, booking or asking for a quote.",
    outcomes: ["Pages that are easy to follow", "A site that adapts to mobile screens", "Simple ways for visitors to contact you"],
    offerings: ["Planning the pages and menu", "Designing and building the website", "Landing pages for products or campaigns", "Making the site faster and easier to use"],
    process: ["Learn about your business and visitors", "Plan the pages and what they should do", "Design and build the website", "Check it on phones and computers before launch"],
    faqs: [
      { question: "Can you improve my current website?", answer: "Yes. We can review what you have and plan updates or a full redesign." },
      { question: "Will the website work on phones?", answer: "Yes. We design and check the site on phone, tablet and desktop screen sizes." },
    ],
  },
  {
    slug: "branding",
    title: "Branding & Graphic Design",
    short: "Give your business a clear look that people can recognize and remember.",
    seoTitle: "Branding Agency in Morena | Black Cardinal",
    seoDescription: "Build a recognizable brand with Black Cardinal, a branding agency in Morena offering identity direction, logo design and reusable digital creative assets.",
    primaryKeyword: "Branding Agency in Morena",
    secondaryKeywords: ["Logo Design Services in Morena", "Brand Identity Design"],
    example: "For example, create a logo, colors and social media templates that all feel like the same brand.",
    intro: "We help shape how your business looks, from its logo and colors to the designs people see on social media and in marketing.",
    outcomes: ["A look people can recognize", "Matching designs across your channels", "Reusable files for future marketing"],
    offerings: ["Choosing your brand look and colors", "Creating or improving a logo", "Designing social posts and ads", "Preparing print and digital materials"],
    process: ["Learn what your business stands for", "Explore a few visual directions", "Choose and refine a direction", "Prepare the finished files for use"],
    faqs: [
      { question: "Can you work with my current logo?", answer: "Yes. We can keep your logo and create matching colors, layouts and templates around it." },
      { question: "Will I get files I can use later?", answer: "Yes. We agree on the file types you need and prepare the final files for those uses." },
    ],
  },
  {
    slug: "google-business-profile",
    title: "Google Business Profile",
    short: "Keep your business details clear and up to date on Google Search and Maps.",
    seoTitle: "Google Business Profile Services in Morena | Black Cardinal",
    seoDescription: "Keep your business information accurate on Google Search and Maps with Google Business Profile support from Black Cardinal in Morena.",
    primaryKeyword: "Google Business Profile Services in Morena",
    secondaryKeywords: ["Local SEO Services in Morena", "Google Maps Business Support"],
    example: "For example, update a salon’s opening hours, phone number, location, photos and list of services.",
    intro: "We help customers find the right information about your business on Google, including where you are, when you are open and what you offer.",
    outcomes: ["Correct contact and opening details", "A more complete Google listing", "Useful photos and service information"],
    offerings: ["Setting up or checking your profile", "Updating hours, address and phone number", "Adding services, photos and updates", "Guidance for replying to reviews"],
    process: ["Check your current Google listing", "Find details that are missing or out of date", "Make the approved changes", "Review the listing and keep it current"],
    faqs: [
      { question: "Do you need access to my Google account?", answer: "Only if you want us to make changes. You can grant access through Google’s official account settings." },
      { question: "Can you promise my business will appear first on Maps?", answer: "No. Google chooses map results using many factors, and no one can guarantee a position." },
    ],
  },
  {
    slug: "nfc-google-review-solutions",
    title: "NFC Google Review Solutions",
    short: "Let customers tap a card with their phone to open your Google review page.",
    seoTitle: "NFC Google Review Solutions in Morena | Black Cardinal",
    seoDescription: "Make your Google review link easier to open with branded NFC review cards and customer touchpoints from Black Cardinal in Morena.",
    primaryKeyword: "NFC Google Review Solutions in Morena",
    secondaryKeywords: ["Google Review Card", "Local Business Reviews"],
    example: "For example, place a tap-to-review card at checkout so a customer can open your review link on their phone.",
    intro: "We help set up a simple tap-to-open link for customers who choose to leave an honest review. We can help plan the link, card design and how your team uses it.",
    outcomes: ["A quick way to open your review page", "A branded card or counter stand", "Clear instructions for your team"],
    offerings: ["Finding the right Google review link", "Planning an NFC card or stand", "Preparing the card design", "Showing your team how to use it"],
    process: ["Confirm your business review link", "Choose a card or stand", "Prepare and check the design", "Test it with a phone before use"],
    faqs: [
      { question: "Will this guarantee more or better reviews?", answer: "No. It only makes your review page easier to open. Reviews should be honest and must not be paid for or filtered." },
      { question: "Do customers need an app?", answer: "Most newer phones can open the link when tapped. Older phones may need their camera or NFC setting enabled." },
    ],
  },
  {
    slug: "google-ads",
    title: "Google Ads",
    short: "Reach people searching for your services with focused, measurable ad campaigns.",
    seoTitle: "Google Ads Agency in Morena | Black Cardinal",
    seoDescription: "Black Cardinal provides Google Ads and PPC advertising support in Morena, from campaign planning and landing pages to tracking enquiries and improving performance.",
    primaryKeyword: "Google Ads Agency in Morena",
    secondaryKeywords: ["PPC Advertising Services in Morena", "Google Ads Management"],
    example: "For example, create a search campaign that helps people looking for a local service reach a useful page and contact your team.",
    intro: "We help Morena businesses plan focused Google Ads campaigns around their services, audiences and budgets. Paid campaigns need clear goals and tracking, so we review the signals that matter before making changes.",
    outcomes: ["A clearer campaign structure", "Landing pages aligned with the ad message", "A practical view of calls and enquiries"],
    offerings: ["Campaign and keyword planning", "Ad copy and landing page recommendations", "Conversion and enquiry tracking guidance", "Ongoing review of search terms and spend"],
    process: ["Understand your offer, audience and budget", "Build the campaign structure and messages", "Launch with tracking in place", "Review useful signals and refine the work"],
    faqs: [
      { question: "Can you guarantee leads from Google Ads?", answer: "No. Results depend on the offer, market, budget, landing page and competition. We set up tracking and make decisions from the data available." },
      { question: "Do I need a new website for Google Ads?", answer: "Not always. We can review your current page and recommend focused improvements if the ad experience needs to be clearer." },
    ],
  },
  {
    slug: "lead-generation",
    title: "Lead Generation",
    short: "Create a clearer path from first click to a useful business enquiry.",
    seoTitle: "Lead Generation Agency in Morena | Black Cardinal",
    seoDescription: "Turn digital attention into better business enquiries with lead generation strategy, landing pages and campaign support from Black Cardinal in Morena.",
    primaryKeyword: "Lead Generation Agency in Morena",
    secondaryKeywords: ["Digital Marketing Services in Morena", "Lead Generation Services"],
    example: "For example, connect a local service campaign to a focused page with a clear enquiry form and follow-up process.",
    intro: "We help businesses in Morena connect their marketing channels, landing pages and enquiry process so prospective customers know what to do next.",
    outcomes: ["A clearer enquiry journey", "Better alignment between message and offer", "A simple way to review lead sources"],
    offerings: ["Lead journey and offer planning", "Landing page content recommendations", "Forms, calls and WhatsApp CTA planning", "Campaign source and enquiry tracking guidance"],
    process: ["Map the customer journey", "Choose the right message and conversion path", "Create or improve the supporting page", "Review enquiries and refine the journey"],
    faqs: [
      { question: "What kinds of businesses can use lead generation support?", answer: "Local services, shops, startups and other businesses can benefit when they have a clear offer and a practical way to respond to enquiries." },
      { question: "Can you promise a fixed number of leads?", answer: "No. Lead volume depends on the market, offer, budget, audience and follow-up. We focus on making the path clear and measurable." },
    ],
  },
];

/**
 * Preserve the two older service URLs while giving the requested SEO-focused
 * URLs a single canonical destination.
 */
export const legacyServiceSlugs: Record<string, string> = {
  "website-development": "web-development",
  "branding-graphic-design": "branding",
};
