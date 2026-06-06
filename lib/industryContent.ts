// Industry-specific pre-filled content
// Every template uses this as rich defaults so pages look complete immediately.
// User's onboarding data overrides specific fields where available.

export interface ServiceItem {
  icon: string;
  title: string;
  description: string;
}

export interface TestimonialItem {
  name: string;
  text: string;
  rating: number;
  avatar: null;
}

export interface IndustryContent {
  /** Rotating taglines for header */
  taglines: string[];
  /** Hero headline variants */
  headlines: string[];
  /** Hero subheadline variants */
  subheadlines: string[];
  /** CTA button label variants */
  ctaTexts: string[];
  /** Curated Unsplash hero background image URLs */
  heroImages: string[];
  /** Pre-filled service cards */
  services: ServiceItem[];
  /** About section body text */
  about: string;
  /** Pre-filled testimonials */
  testimonials: TestimonialItem[];
  /** Stats for about section */
  stats: Array<{ value: string; label: string }>;
}

const U = (id: string) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1920&q=80`;

export const INDUSTRY_CONTENT: Record<string, IndustryContent> = {

  // ── CLINIC / HEALTHCARE ────────────────────────────────────────────────────
  clinic: {
    taglines: [
      "Your health is our priority",
      "Compassionate care, every day",
      "Expert medical care near you",
      "Trusted by thousands of families",
      "Modern medicine, personal touch",
    ],
    headlines: [
      "Your Health Deserves the Best Care",
      "Expert Medical Care You Can Trust",
      "Healing with Compassion & Expertise",
      "Modern Healthcare for Every Family",
      "Where Your Health Comes First",
      "Quality Care, Closer to Home",
      "Trusted Medical Experts, One Visit Away",
      "Advanced Care for a Healthier Life",
      "Your Partner in Lifelong Wellness",
      "Compassionate Care, Proven Results",
    ],
    subheadlines: [
      "Experienced doctors providing personalized care for you and your family. Book an appointment today.",
      "State-of-the-art facilities with a team of specialists dedicated to your health and wellbeing.",
      "Comprehensive healthcare services under one roof — from general consultation to specialist care.",
      "Modern diagnostics, experienced physicians, and a caring team ready to serve you 7 days a week.",
      "We combine advanced medical technology with a personal touch to deliver exceptional care.",
    ],
    ctaTexts: ["Book Appointment", "Consult a Doctor", "Book Free Consultation", "Call Us Now", "Get in Touch"],
    heroImages: [
      U("1576091160550-2173dba999ef"),
      U("1579684385127-1ef15d508118"),
      U("1551076805-e1869033e561"),
      U("1559757175-5700dde675bc"),
      U("1538108149393-fbbd82ef1ac5"),
      U("1631815589968-fdb09a223b1e"),
    ],
    services: [
      { icon: "heart", title: "General Consultation", description: "Expert diagnosis and treatment for common illnesses, preventive care, and health screenings by experienced physicians." },
      { icon: "tooth", title: "Dental Care", description: "Complete dental services including check-ups, cleaning, fillings, root canal treatment, and cosmetic dentistry." },
      { icon: "shield", title: "Pediatric Care", description: "Specialized healthcare for children from newborns to teenagers — vaccinations, growth monitoring, and illness management." },
      { icon: "zap", title: "Emergency Services", description: "24/7 emergency medical care with rapid response, experienced staff, and fully equipped emergency facilities." },
      { icon: "star", title: "Diagnostic Lab", description: "Comprehensive blood tests, imaging, ECG, and pathology reports with quick turnaround and accurate results." },
      { icon: "sparkles", title: "Health Checkup Packages", description: "Tailored preventive health packages for all age groups — stay ahead of illness with our comprehensive screenings." },
    ],
    about: "We are a trusted multi-specialty clinic serving our community for over 15 years. Our team of experienced doctors, nurses, and healthcare professionals is committed to delivering compassionate, evidence-based medical care. We believe every patient deserves personalized attention, honest diagnosis, and treatment that truly works. Our modern facilities, advanced diagnostic equipment, and patient-first approach make us the preferred choice for thousands of families.",
    testimonials: [
      { name: "Priya Sharma", text: "The doctors here are incredibly knowledgeable and took time to explain everything. Best clinic in the area!", rating: 5, avatar: null },
      { name: "Rahul Mehta", text: "Fast appointment booking, clean facilities, and very professional staff. Highly recommended.", rating: 5, avatar: null },
      { name: "Sneha Patel", text: "My whole family comes here. The doctors are thorough and genuinely caring. We feel safe here.", rating: 5, avatar: null },
    ],
    stats: [
      { value: "15+", label: "Years of Care" },
      { value: "50K+", label: "Patients Treated" },
      { value: "4.9/5", label: "Patient Rating" },
    ],
  },

  // ── RESTAURANT / FOOD & DINING ─────────────────────────────────────────────
  restaurant: {
    taglines: [
      "Every meal is a memory",
      "Where flavours tell stories",
      "Authentic taste, warm hospitality",
      "Good food, great moments",
      "From our kitchen to your heart",
    ],
    headlines: [
      "Where Every Meal Becomes a Memory",
      "Authentic Flavours, Warm Hospitality",
      "Experience the Art of Fine Dining",
      "Good Food, Shared with the Ones You Love",
      "Taste the Difference — Every Single Bite",
      "From Our Kitchen to Your Heart",
      "Bold Flavours, Unforgettable Moments",
      "A Culinary Journey You'll Always Crave",
      "Your Table Is Ready — Come on In",
      "Passion on a Plate, Every Day",
    ],
    subheadlines: [
      "Freshly prepared dishes crafted with the finest ingredients — dine in, takeaway, or delivery.",
      "Celebrating the richness of authentic cuisine in a warm, welcoming atmosphere.",
      "A curated menu that brings together bold flavours, seasonal ingredients, and culinary tradition.",
      "Reserve your table for an unforgettable dining experience with family and friends.",
      "Handcrafted recipes passed down through generations — now available at your doorstep.",
    ],
    ctaTexts: ["Reserve a Table", "View Our Menu", "Order Now", "Book a Table", "Call to Reserve"],
    heroImages: [
      U("1517248135467-4c7edcad34c4"),
      U("1414235077428-338989a2e8c0"),
      U("1555396273-367ea4eb4db5"),
      U("1546833999-b9f581a1996d"),
      U("1565299624946-b28f40a0ae38"),
      U("1504674900247-0877df9cc836"),
    ],
    services: [
      { icon: "star", title: "Dine In", description: "Enjoy a relaxed, elegant dining experience in our beautifully designed restaurant — perfect for dates, families, and celebrations." },
      { icon: "gift", title: "Private Events", description: "Host birthdays, anniversaries, corporate dinners, and private celebrations with customised menus and dedicated service." },
      { icon: "coffee", title: "Café & Beverages", description: "A handpicked selection of coffees, teas, fresh juices, mocktails, and artisanal beverages to complement your meal." },
      { icon: "sparkles", title: "Chef's Specials", description: "Seasonal dishes curated by our head chef using locally sourced, fresh ingredients — a new adventure every visit." },
      { icon: "heart", title: "Home Delivery", description: "Get your favourite dishes delivered hot and fresh to your door. Order online or by phone for same-day delivery." },
      { icon: "award", title: "Catering Services", description: "Full-service catering for weddings, corporate events, and large gatherings — customised menus, live stations, and more." },
    ],
    about: "Founded with a passion for authentic cuisine, our restaurant has been a beloved culinary destination for over a decade. Every dish on our menu is a labour of love — crafted from traditional recipes, premium ingredients, and a genuine passion for food. Our skilled chefs blend time-honoured techniques with modern presentation to deliver dishes that are as beautiful as they are delicious. We believe food is the language of love, and our kitchen speaks it fluently.",
    testimonials: [
      { name: "Aisha Khan", text: "The food is absolutely incredible. Every dish was perfectly prepared and presented. We'll be back very soon!", rating: 5, avatar: null },
      { name: "Vijay Nair", text: "Best dining experience in the city. The ambiance is superb and the staff made us feel so welcome.", rating: 5, avatar: null },
      { name: "Meera Joshi", text: "We ordered catering for our wedding — the food was the talk of the evening. Highly professional team!", rating: 5, avatar: null },
    ],
    stats: [
      { value: "10+", label: "Years Open" },
      { value: "500+", label: "Menu Items" },
      { value: "4.8/5", label: "Diner Rating" },
    ],
  },

  // ── SALON / BEAUTY & SPA ──────────────────────────────────────────────────
  salon: {
    taglines: [
      "Where beauty meets artistry",
      "Look stunning. Feel confident.",
      "Your beauty, our passion",
      "Luxury care for every client",
      "Transformations that inspire",
    ],
    headlines: [
      "Where Beauty Meets Artistry",
      "Look Stunning, Feel Unstoppable",
      "Elevate Your Beauty, Elevate Your Confidence",
      "Your Hair. Your Skin. Our Expertise.",
      "Luxury Beauty Treatments Tailored for You",
      "The Ultimate Beauty Experience Awaits",
      "Transform Your Look, Transform Your Day",
      "Expert Stylists, Unforgettable Results",
      "Glow Up at Our Premier Beauty Studio",
      "Beauty Is Our Craft — You're Our Inspiration",
    ],
    subheadlines: [
      "Premium beauty services delivered by skilled professionals in a luxurious, relaxing environment.",
      "From hair styling to skincare treatments — everything you need to look and feel your absolute best.",
      "Step into our salon and step out feeling refreshed, beautiful, and completely transformed.",
      "Our talented team of beauty experts is ready to craft the perfect look just for you.",
      "Indulge in world-class beauty treatments crafted with premium products and expert care.",
    ],
    ctaTexts: ["Book Appointment", "View Services", "Book Now", "Get a Makeover", "Reserve Your Slot"],
    heroImages: [
      U("1560066984-138dadb4c035"),
      U("1487412947147-5cebf96d9def"),
      U("1522337360788-8b13dee7a37e"),
      U("1595476108010-9e7f2a6c6b6e"),
      U("1570172619644-dfd03ed5d881"),
      U("1516975080664-ed2fc6a32937"),
    ],
    services: [
      { icon: "cut", title: "Hair Styling & Cuts", description: "Precision cuts, layers, blow-dry, and styling for all hair types — from everyday looks to occasion-ready transformations." },
      { icon: "sparkles", title: "Colour & Highlights", description: "Global colouring, balayage, highlights, ombre, and fashion colours — crafted by expert colourists using premium products." },
      { icon: "spa", title: "Facial & Skin Treatments", description: "Deep cleansing facials, brightening treatments, anti-ageing therapies, and customised skincare for radiant, glowing skin." },
      { icon: "heart", title: "Bridal & Party Makeup", description: "Flawless bridal makeup, party looks, and event styling — we help you look your most beautiful on your most special day." },
      { icon: "leaf", title: "Spa & Relaxation", description: "Full-body massages, aromatherapy, head spa, and relaxation treatments designed to soothe your mind and body." },
      { icon: "award", title: "Nail Art & Extensions", description: "Manicures, pedicures, gel nails, nail art, and extensions — because beautiful nails are the perfect finishing touch." },
    ],
    about: "Our salon is a haven of beauty and self-care, where every client is treated like a VIP. Founded by passionate beauty professionals with years of training in India and abroad, we bring global beauty trends and techniques to our community. We use only the finest products — from premium hair colour brands to organic skincare lines — to ensure every treatment delivers visible, lasting results. Our warm, welcoming space is designed to make you feel relaxed the moment you walk in.",
    testimonials: [
      { name: "Deepika Sharma", text: "My hair has never looked this good. The stylist understood exactly what I wanted and delivered beyond my expectations!", rating: 5, avatar: null },
      { name: "Kavya Reddy", text: "Got bridal makeup done here and I looked absolutely stunning. The whole team was so professional and sweet.", rating: 5, avatar: null },
      { name: "Ruchi Malhotra", text: "The facial was incredibly relaxing and my skin glowed for days! This is my go-to salon now.", rating: 5, avatar: null },
    ],
    stats: [
      { value: "8+", label: "Years of Beauty" },
      { value: "10K+", label: "Happy Clients" },
      { value: "4.9/5", label: "Client Rating" },
    ],
  },

  // ── GYM / FITNESS ─────────────────────────────────────────────────────────
  gym: {
    taglines: [
      "Push harder. Go further.",
      "Your transformation starts here",
      "Train smart. Live strong.",
      "No limits. No excuses.",
      "Built for champions",
    ],
    headlines: [
      "Your Transformation Starts Here",
      "Push Your Limits. Redefine Yourself.",
      "Train Hard. Live Strong.",
      "Built for Those Who Never Quit",
      "Where Champions Are Made",
      "Unleash the Athlete Inside You",
      "Strength, Speed, Stamina — Achieve It All",
      "No Limits. Just Results.",
      "Your Fitness Journey Begins Today",
      "Work Hard. Stay Consistent. See Results.",
    ],
    subheadlines: [
      "State-of-the-art equipment, expert trainers, and a motivating community to fuel your fitness journey.",
      "Whether you're a beginner or a pro — we have the programmes, trainers, and facilities you need.",
      "Join our community of dedicated fitness enthusiasts and achieve the body you've always wanted.",
      "Cutting-edge gym equipment, certified personal trainers, and group classes for every fitness level.",
      "Transform your body and mind with our science-backed training programmes and expert coaches.",
    ],
    ctaTexts: ["Start Free Trial", "Join Now", "Get Your Pass", "Book a Class", "Claim Free Day"],
    heroImages: [
      U("1534438327276-14e5300c3a48"),
      U("1571019613454-1cb2f99b2d8b"),
      U("1517963629787-84b0b00d901a"),
      U("1549060279-7e168fcee0c2"),
      U("1581009137042-c552e485697a"),
      U("1552674605-db5fecabfe68"),
    ],
    services: [
      { icon: "dumbbell", title: "Strength Training", description: "Access to an extensive range of free weights, barbells, cable machines, and resistance equipment for serious strength gains." },
      { icon: "zap", title: "Personal Training", description: "One-on-one sessions with certified personal trainers who build customised workout plans tailored to your specific goals." },
      { icon: "heart", title: "Group Fitness Classes", description: "High-energy group classes including HIIT, Zumba, yoga, Pilates, spinning, and more — led by expert instructors." },
      { icon: "sparkles", title: "Cardio Zone", description: "A dedicated cardio zone featuring treadmills, ellipticals, rowing machines, and more for endurance training." },
      { icon: "award", title: "Nutrition Counselling", description: "Expert nutrition guidance and customised diet plans to complement your training and maximise your results." },
      { icon: "shield", title: "CrossFit & Functional Training", description: "Functional fitness zones with battle ropes, pull-up stations, kettlebells, and plyo boxes for high-performance training." },
    ],
    about: "We are more than just a gym — we are a community of people committed to transformation. Founded by fitness professionals with decades of combined experience, our facility is equipped with the latest equipment and staffed by certified trainers who genuinely care about your progress. Whether you're starting your fitness journey or are an experienced athlete, our programmes are designed to challenge you, inspire you, and get you the results you came for. Come in, work hard, and leave better.",
    testimonials: [
      { name: "Arjun Singh", text: "Best gym in the city, hands down. The trainers are excellent and the equipment is top-notch. Joined 6 months ago and already transformed!", rating: 5, avatar: null },
      { name: "Pooja Verma", text: "I was a complete beginner and the team here made me feel so welcome. The personal trainer helped me lose 12kg in 3 months!", rating: 5, avatar: null },
      { name: "Karan Kapoor", text: "The HIIT classes are intense in the best way. The community here is incredibly motivating — I've never looked forward to working out more!", rating: 5, avatar: null },
    ],
    stats: [
      { value: "5+", label: "Years Strong" },
      { value: "2000+", label: "Members" },
      { value: "20+", label: "Expert Trainers" },
    ],
  },

  // ── TECH / AGENCY ─────────────────────────────────────────────────────────
  tech: {
    taglines: [
      "Building tomorrow, today",
      "Innovation-driven digital solutions",
      "Code. Create. Disrupt.",
      "Your digital growth partner",
      "Technology that works for you",
    ],
    headlines: [
      "We Build Digital Products That Drive Growth",
      "Innovation-Driven Software for Modern Businesses",
      "Your Vision. Our Code. Exceptional Results.",
      "Transforming Ideas into Powerful Digital Solutions",
      "Cutting-Edge Technology for a Competitive Edge",
      "Digital Agency Built for the Future",
      "We Design, Develop & Scale Your Digital Presence",
      "Technology Solutions That Actually Deliver",
      "From Concept to Launch — We Build It All",
      "Your Partner for Digital Transformation",
    ],
    subheadlines: [
      "Full-stack development, UI/UX design, and digital marketing under one roof — we take your idea from concept to launch.",
      "We partner with startups and enterprises to build scalable software, apps, and digital platforms that perform.",
      "A team of passionate developers, designers, and strategists dedicated to building solutions that grow with your business.",
      "Combining technical excellence with creative thinking to deliver digital products your users will love.",
      "From mobile apps to enterprise software — we engineer solutions that are reliable, scalable, and beautifully designed.",
    ],
    ctaTexts: ["Get Free Consultation", "Start a Project", "Talk to an Expert", "View Our Work", "Let's Build Together"],
    heroImages: [
      U("1461749280684-dccba630e2f6"),
      U("1518770660439-4636190af475"),
      U("1526374965328-7f61d4dc18c5"),
      U("1499750310107-5fef28a66643"),
      U("1483213097419-365e175b3675"),
      U("1550745165-9bc0b252726f"),
    ],
    services: [
      { icon: "code", title: "Custom Software Development", description: "End-to-end development of web applications, enterprise software, and SaaS platforms — built for scale, speed, and reliability." },
      { icon: "sparkles", title: "Mobile App Development", description: "Native and cross-platform iOS and Android apps with beautiful UI, smooth UX, and seamless backend integration." },
      { icon: "star", title: "UI/UX Design", description: "User-centred design that converts — wireframes, prototypes, design systems, and pixel-perfect interfaces your users will love." },
      { icon: "zap", title: "Digital Marketing & SEO", description: "Data-driven marketing strategies including SEO, paid ads, social media, and content — driving qualified traffic and real ROI." },
      { icon: "shield", title: "Cloud & DevOps", description: "Cloud architecture, CI/CD pipelines, containerisation, and infrastructure management on AWS, GCP, and Azure." },
      { icon: "award", title: "AI & Automation", description: "Integrate AI, machine learning, and process automation into your business — from chatbots to intelligent data pipelines." },
    ],
    about: "We are a technology company and digital agency at the intersection of design, engineering, and business strategy. Founded by engineers and designers who were frustrated with mediocre digital solutions, we set out to build a firm that prioritises quality, transparency, and long-term impact. Our team of 50+ developers, designers, and strategists has delivered over 200 successful projects across fintech, healthcare, retail, and edtech — and we're just getting started.",
    testimonials: [
      { name: "Rohit Gupta", text: "They built our entire platform from scratch in just 3 months. The quality of code and design exceeded our expectations completely.", rating: 5, avatar: null },
      { name: "Sneha Rao", text: "Professional, responsive, and incredibly talented team. Our app saw a 300% increase in user engagement after the redesign.", rating: 5, avatar: null },
      { name: "Nikhil Shah", text: "Best tech partner we've ever worked with. They don't just code — they think about the business impact of every decision.", rating: 5, avatar: null },
    ],
    stats: [
      { value: "200+", label: "Projects Delivered" },
      { value: "50+", label: "Expert Engineers" },
      { value: "98%", label: "Client Satisfaction" },
    ],
  },

  // ── REAL ESTATE ───────────────────────────────────────────────────────────
  real_estate: {
    taglines: [
      "Finding your perfect home",
      "Premium properties, personal service",
      "Your dream property awaits",
      "Where exceptional homes live",
      "Trusted real estate expertise",
    ],
    headlines: [
      "Find Your Perfect Home with Confidence",
      "Premium Properties, Exceptional Service",
      "Your Dream Property Is Closer Than You Think",
      "We Help You Buy, Sell & Invest with Confidence",
      "Trusted Expertise in Every Property Transaction",
      "Discover Homes That Inspire a New Beginning",
      "Your Real Estate Journey, Our Expertise",
      "From First Home to Dream Home — We Guide You",
      "Exceptional Properties. Dedicated Agents.",
      "The Right Property at the Right Price — Always",
    ],
    subheadlines: [
      "Expert guidance through every step of buying, selling, or investing in real estate — residential and commercial.",
      "A curated portfolio of premium properties with personalised service and transparent, end-to-end support.",
      "We've helped thousands of families and investors find their perfect property — let us find yours.",
      "Combining market expertise with local knowledge to deliver the best real estate outcomes for our clients.",
      "From property search to paperwork — we handle everything so you can focus on what matters most.",
    ],
    ctaTexts: ["View Properties", "Schedule a Visit", "Get Free Consultation", "Find My Home", "Speak to an Agent"],
    heroImages: [
      U("1564013799919-ab600027ffc6"),
      U("1560518883-ce09059eeffa"),
      U("1558618666-fcd25c85cd64"),
      U("1600585154340-be6161a56a0c"),
      U("1512917774080-9991f1c4c750"),
      U("1613490493576-7fe6dd58cf28"),
    ],
    services: [
      { icon: "home", title: "Residential Sales", description: "Buy or sell residential properties — apartments, villas, row houses, and plots — with expert guidance and market-leading valuations." },
      { icon: "briefcase", title: "Commercial Properties", description: "Office spaces, retail outlets, warehouses, and commercial plots — strategic acquisition and sales for businesses of all sizes." },
      { icon: "star", title: "Property Management", description: "Comprehensive property management services — rental management, tenant sourcing, maintenance, and rental income optimisation." },
      { icon: "shield", title: "Investment Consulting", description: "Data-backed real estate investment advisory — identify high-yield properties, REITs, and emerging markets to grow your portfolio." },
      { icon: "award", title: "Interior Design Services", description: "Post-purchase interior design and renovation services — transform your new property into the home of your dreams." },
      { icon: "zap", title: "Home Loans & Legal Assistance", description: "End-to-end support with home loan applications, legal due diligence, documentation, and property registration." },
    ],
    about: "We are a full-service real estate agency with over 20 years of experience in residential and commercial property. Our team of dedicated agents, legal experts, and property consultants brings together deep market knowledge and genuine commitment to client satisfaction. We've facilitated thousands of successful transactions — from first-time homebuyers to seasoned investors — always with integrity, transparency, and a focus on getting the best outcome for our clients.",
    testimonials: [
      { name: "Suresh Kumar", text: "Found our dream home in just 2 weeks! The agent understood exactly what we were looking for and the process was completely smooth.", rating: 5, avatar: null },
      { name: "Anita Desai", text: "Sold my apartment at 15% above my expected price. Their market knowledge and negotiation skills are exceptional.", rating: 5, avatar: null },
      { name: "Manish Tiwari", text: "They handled everything from property search to registration without any hassle. Truly professional service!", rating: 5, avatar: null },
    ],
    stats: [
      { value: "20+", label: "Years Experience" },
      { value: "5000+", label: "Properties Sold" },
      { value: "₹500Cr+", label: "Deals Closed" },
    ],
  },

  // ── RETAIL ────────────────────────────────────────────────────────────────
  retail: {
    taglines: [
      "Shop smarter, live better",
      "Quality products, unbeatable prices",
      "Your favourite store, reimagined",
      "Something for everyone",
      "Great brands, great deals",
    ],
    headlines: [
      "Shop the Best — Delivered to Your Door",
      "Quality Products at Prices You'll Love",
      "Your Favourite Store, Now Even Better",
      "Discover Amazing Products Every Day",
      "Great Style Starts Here",
      "The Best Brands Under One Roof",
      "Fashion, Lifestyle & More — All in One Place",
      "Shop Smart. Live Well.",
      "New Arrivals Every Week — Don't Miss Out",
      "Curated Collections for Every Lifestyle",
    ],
    subheadlines: [
      "Explore our curated collection of quality products — fashion, lifestyle, electronics, and more at great prices.",
      "From everyday essentials to premium brands — shop in-store or online with fast delivery and easy returns.",
      "A carefully curated selection of the best products, handpicked for quality, style, and value.",
      "Browse our latest collections, exclusive deals, and new arrivals — with delivery straight to your door.",
      "We bring you the best products from top brands at prices that make shopping a pleasure, not a compromise.",
    ],
    ctaTexts: ["Shop Now", "View Collection", "Explore Products", "Get the Deal", "Start Shopping"],
    heroImages: [
      U("1441986300917-64674bd600d8"),
      U("1556742049-0cfed4f6a45d"),
      U("1490481684345-eb8989f30b3a"),
      U("1560250097-0b93528c311a"),
      U("1567401893414-76b7b1e5a7a5"),
      U("1607082348824-0a96f2a4b9da"),
    ],
    services: [
      { icon: "star", title: "Fashion & Apparel", description: "Men's, women's, and kids' clothing featuring the latest trends, seasonal collections, and everyday wardrobe essentials." },
      { icon: "gift", title: "Gifts & Lifestyle", description: "A thoughtfully curated range of gift items, home décor, and lifestyle products — perfect for every occasion and budget." },
      { icon: "sparkles", title: "Electronics & Gadgets", description: "Latest smartphones, laptops, accessories, smart home devices, and gadgets from leading global brands." },
      { icon: "heart", title: "Beauty & Personal Care", description: "Premium cosmetics, skincare, haircare, and personal care products from trusted brands at competitive prices." },
      { icon: "zap", title: "Home & Kitchen", description: "Quality home essentials, kitchen appliances, furniture, and décor to make your living space more beautiful and functional." },
      { icon: "award", title: "Sports & Fitness", description: "Sports equipment, fitness gear, activewear, and accessories for every sport and fitness level." },
    ],
    about: "We started as a small neighbourhood store with a big dream — to bring the best products to our community at prices everyone could afford. Over the years, we've grown into a trusted retail destination serving thousands of loyal customers. Our buying team carefully sources products from leading brands and quality manufacturers, ensuring every item on our shelves meets our strict standards for quality and value. We believe shopping should be a joy, not a chore — and that belief drives everything we do.",
    testimonials: [
      { name: "Lakshmi Iyer", text: "Amazing collection and very reasonable prices. The staff is always helpful and the quality is consistently great. My go-to store!", rating: 5, avatar: null },
      { name: "Amit Sharma", text: "Ordered online and delivery was super fast. The product quality is exactly as shown. Very happy customer!", rating: 5, avatar: null },
      { name: "Nandini Rao", text: "Love the new collection every season. Always find something unique here that I can't find anywhere else.", rating: 5, avatar: null },
    ],
    stats: [
      { value: "12+", label: "Years Retail" },
      { value: "10K+", label: "Products" },
      { value: "50K+", label: "Happy Shoppers" },
    ],
  },

  // ── CREATIVE / PHOTOGRAPHY / FREELANCER ───────────────────────────────────
  creative: {
    taglines: [
      "Turning ideas into visual stories",
      "Creating work that moves people",
      "Design with intention, art with soul",
      "Where creativity has no limits",
      "Vision brought to life",
    ],
    headlines: [
      "Turning Your Vision into Stunning Reality",
      "Design That Speaks, Art That Moves",
      "Creative Work Built to Captivate",
      "We Craft Stories Through Design & Photography",
      "Exceptional Creative Work for Bold Brands",
      "Where Ideas Become Beautiful Experiences",
      "Design, Photography & Creative Direction",
      "Visual Storytelling at Its Finest",
      "Creative Excellence, Every Project",
      "Bold Ideas. Beautiful Execution.",
    ],
    subheadlines: [
      "Photography, graphic design, video production, and brand identity — we create work that makes an impact.",
      "A creative studio specialising in brand storytelling, commercial photography, and distinctive design.",
      "We partner with brands, businesses, and individuals to produce stunning visuals that communicate powerfully.",
      "From concept to final delivery — creative direction, photography, and design that elevates your brand.",
      "Award-winning creative work built on a foundation of craft, strategy, and genuine creative passion.",
    ],
    ctaTexts: ["View Portfolio", "Start a Project", "Get a Quote", "Let's Create Together", "Book a Shoot"],
    heroImages: [
      U("1542744094-3a31f272c490"),
      U("1452457807411-4979b707c5be"),
      U("1513364776144-60967b0f800f"),
      U("1558618047-3c8c76ca7a7b"),
      U("1494790108377-be9c29b29330"),
      U("1507003211169-0a1dd7228f2d"),
    ],
    services: [
      { icon: "camera", title: "Photography", description: "Commercial, product, portrait, and event photography — technically precise, artistically compelling, and delivered beautifully." },
      { icon: "sparkles", title: "Brand Identity Design", description: "Logo design, brand guidelines, colour systems, typography, and complete visual identity packages for modern businesses." },
      { icon: "star", title: "Graphic Design", description: "Print and digital design including marketing materials, packaging, social media graphics, pitch decks, and publications." },
      { icon: "zap", title: "Video Production", description: "Brand films, product videos, social media reels, corporate presentations, and documentary-style storytelling." },
      { icon: "heart", title: "Web Design", description: "Beautiful, high-converting websites and landing pages that blend striking aesthetics with seamless user experience." },
      { icon: "award", title: "Content Strategy", description: "Creative content planning, visual storytelling, and brand communication strategies that engage and convert your audience." },
    ],
    about: "We are a boutique creative studio specialising in visual storytelling, brand design, and photography. Our team of artists, designers, and photographers shares one belief: great creative work is the most powerful business tool in the world. We've worked with startups, established brands, and individuals across India and internationally — crafting visual identities, capturing moments, and producing content that is authentically beautiful and strategically effective.",
    testimonials: [
      { name: "Preethi Kumar", text: "The branding work they did for our startup was phenomenal. We've received countless compliments on our visual identity!", rating: 5, avatar: null },
      { name: "Rohan Mathur", text: "The photos from our product shoot were absolutely stunning. Professional, creative, and so easy to work with.", rating: 5, avatar: null },
      { name: "Divya Krishnan", text: "They redesigned our entire brand and the results speak for themselves — engagement is up 200% since the rebrand.", rating: 5, avatar: null },
    ],
    stats: [
      { value: "7+", label: "Years Creating" },
      { value: "300+", label: "Projects" },
      { value: "100+", label: "Happy Brands" },
    ],
  },

  // ── EDUCATION / COACHING ──────────────────────────────────────────────────
  education: {
    taglines: [
      "Empowering minds, shaping futures",
      "Learning that changes lives",
      "Excellence in education",
      "Your success is our mission",
      "Knowledge that opens doors",
    ],
    headlines: [
      "Unlock Your Potential with Expert Guidance",
      "Where Learning Transforms into Achievement",
      "Expert Coaching, Exceptional Results",
      "Invest in Your Future — Start Learning Today",
      "The Education You Deserve, the Results You Want",
      "Building Bright Futures, One Student at a Time",
      "Learn from the Best. Become the Best.",
      "Your Success Story Starts Here",
      "Excellence in Education — Proven by Results",
      "Smart Learning. Real Results. Bright Future.",
    ],
    subheadlines: [
      "Expert tutors, structured programmes, and a track record of success — helping students achieve their academic goals.",
      "From foundation to advanced levels — our comprehensive courses are designed to maximise your potential and results.",
      "Personalised attention, proven teaching methods, and a passion for student success — that's our promise.",
      "Join thousands of successful students who've achieved their academic dreams with our expert guidance.",
      "We combine subject expertise with motivational coaching to help every student achieve their very best.",
    ],
    ctaTexts: ["Enrol Now", "Book Free Demo", "Start Learning", "Join a Batch", "Register Today"],
    heroImages: [
      U("1523050854058-8df90110c9f1"),
      U("1427504494785-3a9ca7044f45"),
      U("1501504905252-473c47e087f8"),
      U("1580582932707-520aed937b7b"),
      U("1491975651654-19eaed8f80d0"),
      U("1546410531-bb4951524813"),
    ],
    services: [
      { icon: "book", title: "Academic Coaching", description: "Expert coaching for school and college subjects — Maths, Science, English, Commerce, and Humanities for all boards and grades." },
      { icon: "star", title: "Competitive Exam Preparation", description: "Structured preparation for JEE, NEET, CAT, UPSC, banking exams, and other competitive tests with proven strategies." },
      { icon: "award", title: "Skill Development Courses", description: "Industry-relevant skill courses in coding, communication, leadership, finance, and digital marketing for career growth." },
      { icon: "sparkles", title: "Online Live Classes", description: "Interactive online classes with live instruction, recorded sessions, doubt-clearing sessions, and digital study materials." },
      { icon: "heart", title: "One-on-One Tutoring", description: "Personalised one-on-one sessions tailored to each student's learning style, pace, and specific areas of improvement." },
      { icon: "zap", title: "Test Series & Mock Exams", description: "Regular mock tests, detailed performance analysis, and personalised feedback to keep students exam-ready at all times." },
    ],
    about: "Founded by experienced educators with a passion for student success, our coaching centre has helped thousands of students achieve academic excellence and career milestones. We believe every student has the potential to succeed — they just need the right guidance, the right environment, and a teacher who believes in them. Our small batch sizes ensure personal attention, while our structured curriculum and regular assessments keep every student on track to reach their goals.",
    testimonials: [
      { name: "Ananya Krishnan", text: "Cleared JEE Advanced with AIR 892! The faculty here is exceptional and their structured approach made all the difference.", rating: 5, avatar: null },
      { name: "Rahul Jain", text: "My daughter went from struggling to topping her class in just 6 months. The teachers are incredibly dedicated and patient.", rating: 5, avatar: null },
      { name: "Sanjay Kumar", text: "The UPSC coaching programme here is the most comprehensive I've found. Cleared prelims in my very first attempt!", rating: 5, avatar: null },
    ],
    stats: [
      { value: "10+", label: "Years Teaching" },
      { value: "5000+", label: "Students Taught" },
      { value: "92%", label: "Success Rate" },
    ],
  },

  // ── PROFESSIONAL (Law / CA / Finance / Consultant) ────────────────────────
  professional: {
    taglines: [
      "Trust built on expertise",
      "Precision. Integrity. Excellence.",
      "Your trusted professional advisors",
      "Decades of expertise, delivered personally",
      "Counsel you can count on",
    ],
    headlines: [
      "Expert Counsel You Can Trust Completely",
      "Precision, Integrity & Professional Excellence",
      "Your Trusted Partner for Legal & Financial Matters",
      "Decades of Expertise at Your Service",
      "Professional Advice That Makes a Difference",
      "Navigate Complex Matters with Confidence",
      "Trusted Advisors for Businesses & Individuals",
      "Expert Guidance. Reliable Outcomes.",
      "Strategic Counsel Built on Deep Expertise",
      "Where Integrity Meets Professional Excellence",
    ],
    subheadlines: [
      "Experienced legal, financial, and business advisors providing clear, actionable counsel tailored to your needs.",
      "We combine decades of professional expertise with a personal approach to deliver outcomes that truly matter.",
      "From corporate law to financial planning — comprehensive professional services for businesses and individuals.",
      "Clear advice. Transparent fees. Proven outcomes. Your trusted professional partner for life.",
      "We take complex legal and financial matters and make them simple, strategic, and manageable for you.",
    ],
    ctaTexts: ["Get Consultation", "Schedule a Meeting", "Talk to an Expert", "Book a Call", "Speak to Us Today"],
    heroImages: [
      U("1507003211169-0a1dd7228f2d"),
      U("1453946610176-6be21147c400"),
      U("1556761175-4b46a572b786"),
      U("1554224155-8d04cb21cd6c"),
      U("1521791055366-0d553872952f"),
      U("1593115057322-fac82e1e8c5a"),
    ],
    services: [
      { icon: "briefcase", title: "Legal Advisory", description: "Expert legal counsel for individuals and businesses — contracts, disputes, corporate law, property, and regulatory compliance." },
      { icon: "shield", title: "Tax Planning & Filing", description: "Strategic tax planning, GST compliance, income tax filing, and advisory to minimise liability and ensure full compliance." },
      { icon: "award", title: "Financial Planning", description: "Comprehensive financial planning, wealth management, retirement planning, and investment advisory tailored to your goals." },
      { icon: "star", title: "Company Registration & Compliance", description: "Business incorporation, ROC filings, annual compliance, and regulatory advisory for startups and established companies." },
      { icon: "zap", title: "Audit & Assurance", description: "Statutory audits, internal audits, due diligence, and financial assurance services with meticulous attention to detail." },
      { icon: "book", title: "Business Consulting", description: "Strategic business consulting — business planning, process optimisation, fundraising support, and growth advisory." },
    ],
    about: "We are a distinguished professional services firm with over 25 years of experience advising individuals, businesses, and institutions across legal, financial, and regulatory matters. Our team of qualified lawyers, chartered accountants, and business consultants brings together deep expertise, ethical practice, and a genuine commitment to client success. We understand that professional matters require more than technical knowledge — they require trust, discretion, and advisors who understand your unique situation and goals.",
    testimonials: [
      { name: "Vikram Mehta", text: "Outstanding legal and tax advisory. They saved my company significant money with their strategic approach. Absolutely trusted advisors.", rating: 5, avatar: null },
      { name: "Kavitha Rao", text: "The team handled our company incorporation and compliance flawlessly. Professional, thorough, and always available when needed.", rating: 5, avatar: null },
      { name: "Suresh Pillai", text: "Best CA firm in the city. Their tax planning advice has been invaluable. Very honest and genuinely helpful.", rating: 5, avatar: null },
    ],
    stats: [
      { value: "25+", label: "Years of Practice" },
      { value: "1000+", label: "Clients Served" },
      { value: "₹200Cr+", label: "Value Managed" },
    ],
  },
};

/** Get industry content by industry key, with fallback to a generic default */
export function getIndustryContent(industryKey: string): IndustryContent {
  return INDUSTRY_CONTENT[industryKey] ?? INDUSTRY_CONTENT["clinic"];
}

/** Get the industry key from a template ID */
export function getIndustryFromTemplateId(templateId: string): string {
  // Format: template_{industry}_{number} OR legacy IDs
  const LEGACY_MAP: Record<string, string> = {
    template_soft_medical: "clinic",
    template_warm_restaurant: "restaurant",
    template_glamour_beauty: "salon",
    template_bold_modern: "gym",
    template_tech_startup: "tech",
    template_real_estate: "real_estate",
    template_vibrant_retail: "retail",
    template_minimal_creative: "creative",
    template_education_coaching: "education",
    template_classic_professional: "professional",
  };
  if (LEGACY_MAP[templateId]) return LEGACY_MAP[templateId];
  // New format: template_{industry}_{n}
  const match = templateId.match(/^template_(.+)_\d+$/);
  return match ? match[1] : "clinic";
}

/** Get template index (0-9) from template ID */
export function getTemplateIndex(templateId: string): number {
  const LEGACY_ORDER = [
    "template_soft_medical",
    "template_warm_restaurant",
    "template_glamour_beauty",
    "template_bold_modern",
    "template_tech_startup",
    "template_real_estate",
    "template_vibrant_retail",
    "template_minimal_creative",
    "template_education_coaching",
    "template_classic_professional",
  ];
  const legacyIdx = LEGACY_ORDER.indexOf(templateId);
  if (legacyIdx >= 0) return 0;
  const match = templateId.match(/_(\d+)$/);
  return match ? Math.max(0, parseInt(match[1]) - 1) : 0;
}
