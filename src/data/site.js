// Single source of truth for site-wide content.
// All copy is drawn from the existing iShoot Consulting site. Where the legacy
// site had placeholder or missing content (FAQ answers, survey fields), we wrote
// sensible drafts marked for Jayme to review — see README "Content to confirm".

export const site = {
  name: 'iShoot Consulting',
  legalName: 'iShoot Consulting, LLC.',
  tagline: 'Olympic Rifle Coaching',
  domain: 'https://www.ishootconsulting.com',
  description:
    'Elite Olympic-style rifle coaching from a two-time Olympian. Online and in-person private coaching, clinics, and competition support for athletes from beginner to national team.',
  email: 'info@ishootconsulting.com',
  coachEmail: 'jayme@ishootconsulting.com',
  phone: '239.580.8550',
  phoneLink: '+12395808550',
  address: '2430 Vanderbilt Beach Road, Naples, FL, USA',
  location: 'Naples, Florida',
  social: {
    facebook: 'https://www.facebook.com/ishootconsulting/',
    instagram: 'https://www.instagram.com/ishootconsulting/',
  },
  // Replace with the real Calendly (or Cal.com) scheduling URL once set up,
  // then flip `calendlyReady` to true to swap the placeholder panel for the
  // live scheduler embed.
  calendlyUrl: 'https://calendly.com/ishootconsulting',
  calendlyReady: false,
  // Replace with a real Formspree form ID (https://formspree.io) — endpoint /f/XXXX.
  formspreeContact: 'https://formspree.io/f/your-contact-id',
  formspreeSurvey: 'https://formspree.io/f/your-survey-id',
};

// Primary navigation — consolidated from the legacy 11+ item Wix menu to 5
// groups plus a persistent "Book a Lesson" button.
export const nav = [
  {
    label: 'Coaching',
    href: '/coaching',
    children: [
      { label: 'Coaching Overview', href: '/coaching' },
      { label: 'Online Coaching', href: '/coaching/online' },
      { label: 'Programs & Camps', href: '/coaching/programs' },
    ],
  },
  {
    label: 'Store',
    href: '/store',
    children: [
      { label: 'Equipment Store', href: '/store' },
      { label: 'ShotAnalyzer Software', href: '/shotanalyzer' },
    ],
  },
  {
    label: 'About',
    href: '/about',
    children: [
      { label: 'Meet Jayme', href: '/about' },
      { label: 'Our Team', href: '/team' },
      { label: 'FAQ', href: '/faq' },
    ],
  },
  { label: 'Contact', href: '/contact' },
];

export const mission = {
  heading: 'Our Mission',
  body: [
    'We strive to have the highest quality coaching staff and educational needs for our athletes involved in Olympic style rifle. With levels of experience and expertise ranging from NCAA athletes to multiple time Olympians, we ensure that all needs will be met to their best abilities, and all the biggest dreams will be reached!',
    'We look forward to getting to know you, and achieving our goals together!',
  ],
};

// Headline credibility stats (verbatim numbers from the legacy homepage).
export const stats = [
  { value: '2x', label: 'Olympian head coach' },
  { value: '1', label: 'Olympic medal' },
  { value: '30', label: 'International medals' },
  { value: '20', label: 'Current NCAA competitors' },
  { value: '4', label: 'Current national team members' },
  { value: '5', label: 'Current World Cup competitors' },
  { value: '90%', label: 'of US & NCAA national records' },
  { value: '3', label: '2024 Junior National Champions' },
];

// The full stat list, used on the About page.
export const allStats = [
  '1 Olympic Medal',
  '1 Tokyo Olympic Team Member',
  '3 Current National Development Team Members',
  '4 Current National Team Members',
  '5 Current World Cup Competitors',
  '5 Junior World Championship Team Members',
  '3 World University Games Competitors',
  '20 Current NCAA Competitors',
  '90% of US and NCAA National Records',
  '30 International Medals at World Cups, World Championships, and Invitationals',
  '3 Junior National Champions at the 2024 Junior Olympics',
];

export const services = [
  {
    slug: 'in-person',
    title: 'In-Person Private Coaching',
    image: '/images/service-inperson.jpg',
    short: 'One-on-one training that adapts technique to each athlete, first-hand.',
    body: 'In person one on one training is ideal for all levels as it allows coaches to see things first hand and adapt techniques to each athlete. Beginners will benefit from direct positional work, intermediate athletes will begin to focus on processes and techniques, and advanced athletes will utilize strengths and weaknesses assessments to push them to higher levels. These lessons are available in many different locations, contact us to get started.',
  },
  {
    slug: 'online',
    title: 'Online Private Coaching',
    image: '/images/service-online.jpg',
    badge: 'Most popular',
    short: 'Elite coaching from anywhere using Webex and SCATT trace analysis.',
    body: 'One on one training is ideal for all levels of athletes, and can now be done from any location at any time. The coaching staff uses Webex to see positions and SCATT traces to help overcome barriers from the comfort of your home or personal range. This opportunity also allows for unique scheduling and more flexibility. Please contact us to learn how to begin sessions.',
  },
  {
    slug: 'clinics',
    title: 'Group Training & Clinics',
    image: '/images/service-clinic.jpg',
    short: 'Bring a clinic to your range — group work plus individual attention.',
    body: 'We are excited to offer coaching in larger group settings, whether it be at your range or ours. These clinics can host a variety of levels and will utilize group work as well as being able to provide some one on one time throughout the duration. Group sessions provide opportunities for growth and achievement, while fostering relationships that will last a lifetime. If you would like to book one of these clinics at your range please contact us! (Prices will vary based on travel, duration, and number of athletes.)',
  },
  {
    slug: 'competition',
    title: 'Competition Coaching',
    image: '/images/service-competition.jpg',
    short: 'On-site match support at USA Shooting, CMP, NRA, and NCAA events.',
    body: 'We are happy to provide in person support at various national matches, including USA Shooting, CMP, NRA, and NCAA. We also will be able to provide support for select international matches or training camps. Check out our events calendar for upcoming matches and contact us to let us know how we can help you compete confidently. (Prices will vary based on travel, duration, and number of athletes.)',
  },
];

export const pricing = {
  note: 'All athletes participate in at least 2 lessons a month.',
  tiers: [
    { name: 'Lesson with Jayme', price: '$150', unit: '90 minutes', featured: true },
    { name: 'Lesson with other coaches', price: '$125', unit: 'per lesson' },
  ],
};

// Bookable programs / camps / specialty services.
export const programs = [
  {
    title: 'Pre-CMP Nationals Training Camp',
    location: 'Camp Perry, Ohio',
    dates: 'July 6–9: Smallbore · July 9–11: Air Rifle & Smallbore',
    pricing: 'Contact for pricing — spaces limited',
    body: 'Join us at historic Camp Perry, Ohio for an intensive pre-CMP Nationals training camp designed to get athletes match-ready in both smallbore and air rifle. Expect expert coaching on position setup, shot mechanics, follow-through, and course-of-fire tactics; dedicated dual-discipline sessions; ample live-fire range time with real-time feedback; equipment tuning; and mental and physical preparation in a supportive team environment.',
    audience: 'Junior and senior athletes preparing for CMP Nationals.',
  },
  {
    title: 'iShoot / West Point Clinic',
    location: 'CMP South — Anniston / Talladega, AL',
    dates: 'August 2–8',
    pricing: 'Contact for pricing — spaces limited',
    body: 'In partnership with West Point Rifle, a focused rifle clinic at CMP South delivering expert instruction in both 10m air rifle and .22 smallbore (three-position). Dual-discipline coaching, extensive live-fire range time with video analysis, equipment tuning, mental and physical prep, and a high-quality team environment alongside West Point coaches.',
    audience: 'Athletes wanting to sharpen technique, equipment setup, and competition skills.',
  },
  {
    title: 'Competition Travel Coaching',
    location: 'National & select international matches',
    dates: 'Ongoing — current clients',
    pricing: 'Prices vary',
    body: 'In order to access this service you must be a current client with us. We send emails to clients alerting them to which matches we will be attending so they can compete with coaching support on the line.',
    audience: 'Current iShoot Consulting athletes.',
  },
  {
    title: 'Gunsmithing Services',
    location: 'Naples, FL',
    dates: 'By appointment',
    pricing: 'Prices vary',
    body: 'iShoot Consulting is a certified Walther service and repair center. Get your Walther rifle serviced by certified, factory-trained technicians. Contact us with any questions about getting your rifle serviced.',
    audience: 'Walther rifle owners.',
  },
];

export const coaches = [
  {
    name: 'Jayme Shipley',
    role: 'Owner, Founder & Head Coach',
    image: '/images/coach-jayme.jpg',
    credentials:
      '2-Time Olympian · Awarded the Order of Ikkos medal from the USOPC for coaching an athlete to an Olympic medal',
  },
  {
    name: 'Gavin Barnick',
    role: 'Assistant Coach',
    image: '/images/coach-gavin.jpeg',
    credentials: '3x NCAA Champion · Gunsmith',
  },
  {
    name: 'Jason Turner',
    role: 'Head Pistol Coach',
    image: '/images/coach-jason.jpg',
    credentials: 'Olympic pistol athlete & coach',
  },
  {
    name: 'Torben Grimmel',
    role: 'Coach',
    image: '/images/coach-torben.jpg',
    credentials: '5-Time Olympian & Silver Medalist for Denmark',
  },
  {
    name: 'Braden Peiser',
    role: 'Assistant Coach',
    image: '/images/coach-braden.jpg',
    credentials: 'Competitive athlete',
  },
  {
    name: 'Sarah Beard',
    role: 'Assistant Coach',
    image: '/images/coach-sarah.jpg',
    credentials: 'Competitive athlete',
  },
];

export const jaymeBio = {
  name: 'Jayme Shipley',
  title: 'Two-Time Olympian · Founder & Head Coach',
  body: [
    'Jayme Shipley is a two-time Olympian for USA Shooting, competing in the 1996 and 2000 games. She spent many years on the line as an athlete competing in National Championships, World Cups, World Cup Finals, Oceania Games, Championships of the Americas, Pan Am Games, and World Championships.',
    'Jayme currently has a main goal of securing her young student-athletes a spot on an NCAA collegiate shooting team and the USA Shooting National team. She is traveling the country and world with her students, passing the knowledge to the next generation of shooters and future Olympic hopefuls. She began this organization as a way to provide countless opportunities to youth in the sport, and wants to see everyone succeed.',
  ],
  galleryCount: 16, // /images/jayme-01.jpg … jayme-16.jpg
};

// Store catalog. Prices from the legacy product detail pages; items marked
// `inquire: true` were "Please Call or Email to Order".
export const storeCategories = [
  {
    name: 'Air Rifles',
    blurb: 'Walther LG500 and ANSCHÜTZ 9015 — the rifles of Olympic and World champions.',
    products: [
      { name: 'Walther LG500 iTec', price: '$5,250', image: '/images/rifle-lg500-itec.webp' },
      { name: 'Walther LG500 iTec Anatomic', price: '$5,470', image: '/images/rifle-lg500-itec-anatomic.jpg' },
      { name: 'Walther LG500 Expert', price: '$4,375', image: '/images/rifle-lg500-expert.jpg' },
      { name: 'Walther LG500 Competition', price: '$3,065', image: '/images/rifle-lg500-competition.webp',
        desc: 'Walther brings the masterful system innovations of the LG500 iTec to the clubs — excellent mechanical trigger, absorber, impulse balance, and the proven Insight-Out match diopter.' },
      { name: 'Walther LG500 Blacktec', price: '$2,265', image: '/images/rifle-lg500-blacktec.webp' },
      { name: 'ANSCHÜTZ 9015 Junior', price: '$2,695', image: '/images/rifle-anschutz-9015.jpg',
        desc: 'A solid, robust 3-position rifle with the well-known ANSCHÜTZ cheek piece and butt-plate adjustment, the ONE hand-stop, and ONE-aluminum rail.' },
      { name: 'ANSCHÜTZ 9015 in Precise Stock', price: 'Inquire', inquire: true, image: '/images/rifle-9015-precise.jpg' },
      { name: 'ANSCHÜTZ 9015 ONE 3-Position Basic', price: 'Inquire', inquire: true, image: '/images/rifle-9015-one-basic.jpg' },
      { name: 'ANSCHÜTZ 9015 ONE 3-Position', price: 'Inquire', inquire: true, image: '/images/rifle-9015-one-3pos.jpg' },
      { name: 'ANSCHÜTZ 9015 in ONE Stock', price: 'Inquire', inquire: true, image: '/images/rifle-9015-one-stock.jpg' },
    ],
  },
  {
    name: 'Shooting Suits',
    blurb: 'From budget jackets for juniors to made-to-order custom suits like those used by Olympic and World champions. Brands: Hitex, Capapie, Tap Sports.',
    products: [
      { name: 'J Series "Off The Rack" Suit', price: '$500', image: '/images/suit-j-series.jpg', badge: 'New',
        desc: 'Entry-level suit offering exceptional value while maintaining the essential features needed for effective performance on the range. Contact us to schedule a measurement appointment.' },
      { name: 'K Series Custom Suit', price: '$1,800', image: '/images/suit-k-series.jpg', badge: 'New',
        desc: 'Meticulously designed for professional shooters and avid enthusiasts. Tailored fit, durable construction, breathable design, and enhanced stability. Book a measurement appointment to discuss.' },
    ],
  },
  {
    name: 'Sights',
    blurb: 'ANSCHÜTZ precision sight sets.',
    products: [
      { name: 'ANSCHÜTZ Sight Set 6834 — M18', price: '$495', image: '/images/sight-6834.jpg', badge: 'On sale',
        desc: 'Rear sight 6805 with anti-glare tube, aluminum housing, rotationally adjustable front sight, aperture clamping screw and transparent aperture (Ø M18), Allen key.' },
      { name: 'ANSCHÜTZ Sight Set 7020/20 — M18', price: 'Inquire', inquire: true, image: '/images/sight-7020.jpg', badge: 'On sale' },
    ],
  },
  {
    name: 'Gear & Accessories',
    blurb: 'TEC-HRO precision accessories.',
    products: [
      { name: 'TEC-HRO Integral Hand Rest', price: 'Inquire', inquire: true, image: '/images/gear-tec-hro-handrest.jpg' },
      { name: 'TEC-HRO Integral 20mm Extension Rods', price: 'Inquire', inquire: true, image: '/images/gear-tec-hro-rods.jpg' },
    ],
  },
];

export const suitBrands = [
  { name: 'Hitex', image: '/images/brand-hitex.jpg' },
  { name: 'Capapie', image: '/images/brand-capapie.png' },
  { name: 'Tap Sports', image: '/images/brand-tapsports.webp' },
];

// FAQ — questions are from the legacy site; answers were Wix placeholders there,
// so these are drafts grounded in known facts for Jayme to confirm/refine.
export const faqs = [
  {
    q: 'Will you travel to our range to provide a workshop or services?',
    a: 'Yes. We regularly travel to host group clinics and workshops at ranges around the country. Pricing varies based on travel, duration, and the number of athletes. Contact us with your location and goals and we will put together a plan.',
  },
  {
    q: 'Are there college scholarships for shooting sports?',
    a: 'Yes — collegiate rifle is an NCAA sport and scholarship opportunities exist at the varsity and club level. A core part of our mission is helping young athletes earn a spot on an NCAA collegiate shooting team, and we guide families through that recruiting process.',
  },
  {
    q: 'How important is ammo testing for smallbore and/or air rifle?',
    a: 'Ammunition testing is an important step for serious smallbore competitors — matching the best-performing lot to your specific rifle can meaningfully tighten groups. We can advise on testing and help interpret results as part of your coaching.',
  },
  {
    q: 'Do you have a customer referral program?',
    a: 'We love when our athletes spread the word. Reach out to us directly and we will let you know about any current referral offers.',
  },
  {
    q: 'Are there any benefits for first-time customers?',
    a: 'New athletes start by completing our New Athlete Survey so we can match you with the right coach and plan. Contact us to ask about introductory options for your first session.',
  },
];

// PLACEHOLDER testimonials for the feedback draft — Jayme should replace these
// with real athlete quotes (name, role, and a specific result convert best).
// They are intentionally generic and make no unverifiable claims.
export const testimonials = [
  {
    quote:
      'Working with Jayme changed how I think about every shot. My positions are more consistent than they have ever been, and I finally understand the process behind a good performance.',
    name: 'Athlete testimonial',
    role: 'Collegiate rifle athlete',
    placeholder: true,
  },
  {
    quote:
      'The online sessions fit around school and travel, and the SCATT feedback makes it feel like my coach is right there on the line with me. The improvement has been night and day.',
    name: 'Athlete testimonial',
    role: 'Junior air rifle competitor',
    placeholder: true,
  },
  {
    quote:
      'As a parent, what stood out was the structure and the goal of getting our daughter recruited. The whole team genuinely wants every athlete to succeed.',
    name: 'Parent testimonial',
    role: 'Parent of a junior athlete',
    placeholder: true,
  },
];

// Upcoming events — real dates carried over from the existing site's programs.
export const upcomingEvents = [
  { month: 'JUL', day: '6–11', year: '2026', title: 'Pre-CMP Nationals Training Camp', place: 'Camp Perry, Ohio', href: '/coaching/programs' },
  { month: 'AUG', day: '2–8', year: '2026', title: 'iShoot / West Point Clinic', place: 'CMP South — Anniston/Talladega, AL', href: '/coaching/programs' },
];

export const forms = [
  { name: 'New Athlete Information Form', desc: 'Complete before your first session — send with your inquiry email or fill out in session with your coach.' },
  { name: 'NIL Contract / Photo Release Waiver', desc: 'Name, image and likeness and photo release agreement.' },
  { name: 'Medical Consent Form for Travel', desc: 'Required for athletes traveling with us to competitions and camps.' },
];

export const disclaimer = `iShoot Consulting is committed to providing a website that is accessible to the widest possible audience, regardless of circumstance and ability. We aim to adhere as closely as possible to the Web Content Accessibility Guidelines (WCAG 2.0, Level AA), published by the World Wide Web Consortium (W3C). These guidelines explain how to make Web content more accessible for people with disabilities. Conformance with these guidelines will help make the web more user friendly to everyone. While iShoot Consulting strives to adhere to the guidelines and standards for accessibility, it is not always possible to do so in all areas of the website and we are currently working to achieve this. Be aware that due to the dynamic nature of the website, minor issues may occasionally occur as it is updated regularly. We are continually seeking out solutions that will bring all areas of the site up to the same level of overall web accessibility. If you have any comments and or suggestions relating to improving the accessibility of our site, please don't hesitate to contact our accessibility coordinator at info@ishootconsulting.com. Your feedback will help us make improvements.`;
