/* ─── Pragati Vidyapeeth — Site Content ─────────────────────
   Single source of truth for all page data.
   Updated with real client content, September 2026.
   ──────────────────────────────────────────────────────────── */

/* ─── Navigation ─────────────────────────────────────────── */

export const navItems = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Programs', href: '/programs' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Admissions', href: '/admissions' },
  { label: 'Contact', href: '/contact' },
];

/* ─── Contact ────────────────────────────────────────────── */

export const contactBlocks = [
  { label: 'Campus', value: 'No 2116, 2nd Main, 7th Cross, Kalyan Nagar, Dharwad – 580007' },
  { label: 'Phone', value: '8183052777 · 9980992152 · 9632433497' },
  { label: 'WhatsApp', value: '8183052777 / 9980992152' },
  { label: 'Director', value: '8892075168' },
  { label: 'Email', value: 'mbgubbi@gmail.com' },
  { label: 'Office Hours', value: 'Mon–Sat 9:00 am – 6:00 pm · Sun 9:00 am – 2:30 pm' },
];

/* ─── Legal Pages ────────────────────────────────────────── */

export const legalUpdated = 'November 2026';

export const termsSections = [
  { heading: 'Acceptance of Terms', body: ['By accessing and using the Pragati Vidyapeeth website, you agree to these Terms & Conditions. If you do not agree, please discontinue use of the website.'] },
  { heading: 'Use of the Website', body: ['This website is provided for information about Pragati Vidyapeeth and its educational programmes. You agree to use it only for lawful purposes and not in any way that could damage, disable or impair the website or interfere with any other party\'s use of it.'] },
  { heading: 'Enquiries & Admissions', body: ['Submitting an enquiry through this website or its enquiry forms does not constitute an offer or guarantee of admission to any programme. Admission is subject to the applicable eligibility criteria, availability and the institution\'s admission process. Programme details, schedules, fees and facilities may change without prior notice.'] },
  { heading: 'Intellectual Property', body: ['All content on this website — including text, graphics, logos and images — is the property of Pragati Vidyapeeth or its content providers and is protected by applicable laws. You may not reproduce, distribute or use this content without prior written permission.'] },
  { heading: 'External Links', body: ['This website may contain links to third-party websites or services (such as Google Maps or Google Forms). We are not responsible for the content, policies or practices of those third parties.'] },
  { heading: 'Limitation of Liability', body: ['The website and its content are provided on an "as is" basis. While we make every effort to keep information accurate and up to date, Pragati Vidyapeeth does not warrant that the content is complete or error-free and is not liable for any loss arising from reliance on it.'] },
  { heading: 'Changes to These Terms', body: ['We may update these Terms & Conditions from time to time. Continued use of the website after changes are posted constitutes acceptance of the revised terms.'] },
  { heading: 'Governing Law', body: ['These Terms & Conditions are governed by the laws of India, and any disputes shall be subject to the jurisdiction of the courts of Dharwad, Karnataka.'] },
];

export const privacySections = [
  { heading: 'Information We Collect', body: ['When you submit an enquiry form or the call-back request on this website, we collect the details you provide — typically your name, phone number, email address and the programme or pathway you are interested in. We only collect information that you choose to share with us.'] },
  { heading: 'How We Use Your Information', body: ['We use the information you provide solely to respond to your enquiry, share programme and admission guidance, and contact you regarding your interest in Pragati Vidyapeeth. We do not sell or rent your personal information to third parties.'] },
  { heading: 'Forms & Third-Party Services', body: ['Enquiry details submitted through this website may be processed using trusted third-party services such as Google Forms. Such data is handled in accordance with the respective provider\'s privacy practices. We encourage you to review their policies where applicable.'] },
  { heading: 'Cookies & Local Storage', body: ['This website uses your browser\'s local storage for basic functionality — for example, to remember that you have already seen the enquiry pop-up so it is not shown repeatedly. This does not personally identify you and can be cleared from your browser settings at any time.'] },
  { heading: 'Data Retention & Security', body: ['We retain enquiry information only for as long as necessary to respond to and follow up on your request. We take reasonable measures to protect the information you share, though no method of transmission over the internet is completely secure.'] },
  { heading: 'Your Choices', body: ['You may request that we update or remove the personal information you have shared with us by contacting us using the details below. You are never obliged to provide information, and you may decline the enquiry pop-up at any time.'] },
  { heading: 'Changes to This Policy', body: ['We may update this Privacy Policy from time to time. Any changes will be posted on this page with a revised date.'] },
];

export const googleMapsUrl = 'https://maps.app.goo.gl/RvYaF9gxAVwbTcC76';
export const googleMapsEmbed = 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3846.0!2d75.0!3d15.4!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTXCsDI0JzAwLjAiTiA3NcKwMDAnMDAuMCJF!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin';

/* ─── Five Pathways (used in hero + nav) ─────────────────── */

export const pathways = [
  { num: '01', name: 'Pragati Vidyamandir International Preschool', slug: 'preschool', desc: 'A joyful, play-based learning environment where children aged 2–6 discover, learn and grow.' },
  { num: '02', name: 'Pragati Career Academy', slug: 'career-academy', desc: 'Focused competitive examination preparation — build concepts, develop skills, achieve with purpose.' },
  { num: '03', name: 'Pragati SSLC Vacation Classes', slug: 'sslc-classes', desc: '50 days of focused learning to build stronger foundations and prepare for SSLC success.' },
  { num: '04', name: 'Pragati X-CBSE Vacation Classes', slug: 'x-cbse-classes', desc: '50 days of concept-focused CBSE learning to understand better and prepare with confidence.' },
  { num: '05', name: 'Pragati LearnX', slug: 'learnx', desc: 'AI-powered personalised learning — intelligent learning, personalised for you.' },
];

/* ─── Program Cards (programs overview page) ─────────────── */

export const programCards = [
  { num: '01', name: 'Pragati Vidyamandir International Preschool', slug: 'preschool', desc: 'A joyful, play-based learning environment where children aged 2–6 discover, learn and grow.', ages: '2–6', format: 'Play-based · Activity-based' },
  { num: '02', name: 'Pragati Career Academy', slug: 'career-academy', desc: 'Focused competitive examination preparation — build concepts, develop skills, achieve with purpose.', ages: 'Post-10/12', format: 'Classroom-based · Exam-focused' },
  { num: '03', name: 'Pragati SSLC Vacation Classes', slug: 'sslc-classes', desc: '50 days of focused learning to build stronger foundations and prepare for SSLC success.', ages: 'Class 6–10', format: '50-day residential' },
  { num: '04', name: 'Pragati X-CBSE Vacation Classes', slug: 'x-cbse-classes', desc: '50 days of concept-focused CBSE learning to understand better and prepare with confidence.', ages: 'Class 4–10', format: '50-day residential' },
  { num: '05', name: 'Pragati LearnX', slug: 'learnx', desc: 'AI-powered personalised learning — intelligent learning, personalised for you.', ages: 'All enrolled', format: 'Digital · AI-powered' },
];

/* ─── Homepage — Introduction Section ────────────────────── */

export const introSection = {
  eyebrow: 'Who We Are',
  heading: 'A Complete Spectrum of Learning',
  body: 'Through the Pragati Vidyapeeth group, we offer learning opportunities from early childhood education and academic support to competitive examination preparation, vacation learning and future-ready AI skills. Our aim is to nurture every learner at every stage with the right knowledge, guidance and opportunities to grow and succeed.',
};

/* ─── Homepage — Why Pragati (6 reasons) ─────────────────── */

export const whyPragati = [
  { title: 'Early Education', body: 'Building strong foundations during the formative years through play, exploration and meaningful experiences.' },
  { title: 'Academic Development', body: 'Strengthening concepts, learning habits and academic confidence across state and CBSE boards.' },
  { title: 'Competitive Exam Prep', body: 'Structured preparation, guidance and disciplined learning for CET, NEET, JEE, NDA and government exams.' },
  { title: 'Vacation Learning', body: 'Using school breaks for meaningful academic, creative and experiential learning through 50-day programmes.' },
  { title: 'AI & Future Skills', body: 'Preparing learners to understand and engage with emerging technologies and the changing world.' },
  { title: 'Individual Guidance', body: 'Every learner receives focused attention, progress tracking and support tailored to their learning needs.' },
];

/* ─── Homepage — Our Approach ────────────────────────────── */

export const approachPillars = [
  { title: 'Learn', body: 'Build knowledge and strong conceptual foundations.' },
  { title: 'Grow', body: 'Develop confidence, discipline, curiosity and essential skills.' },
  { title: 'Achieve', body: 'Apply learning effectively and move towards meaningful goals.' },
];

/* ─── Homepage — Experience-Based Learning ────────────────── */

export const experienceLearning = [
  'Play-based and activity-based learning',
  'Hands-on exploration and experiments',
  'Concept-focused teaching over memorisation',
  'Regular practice and assessment cycles',
  'Structured revision and exam preparation',
  'Technology-enhanced personalised learning',
  'Individual progress tracking and guidance',
  'Real-world application and problem-solving',
];

/* ─── Homepage — Results / Trust Stats ───────────────────── */

export const trustStats = [
  { fig: '5+', label: 'Years Nurturing Learners' },
  { fig: '400', label: 'Students — Vacation Classes 2026' },
  { fig: '23+', label: 'Years Leadership Experience' },
  { fig: '5', label: 'Learning Pathways' },
];

/* ─── Homepage — Parents Section ─────────────────────────── */

export const parentsSection = {
  heading: 'Our Promise to Parents',
  body: 'We understand that choosing the right educational environment is one of the most important decisions a parent makes. At Pragati Vidyapeeth, we aim to provide an environment where learners feel safe, valued, encouraged and excited to learn.',
  points: [
    'A joyful beginning and strong foundation',
    'Transparent communication about progress',
    'Individual attention and focused guidance',
    'Safe, nurturing and structured environment',
    'Future-ready skills alongside academics',
    'A lasting love for learning',
  ],
};

/* ─── Homepage — Future-Ready Education ──────────────────── */

export const futureReady = {
  heading: 'Future-Ready Education',
  body: 'Education is evolving, and so are we. From AI-powered personalised learning to experiential teaching methods, Pragati Vidyapeeth prepares learners not just for examinations, but for the challenges and opportunities of the future.',
  cta: 'Explore Our Programs',
};

/* ─── Milestones (About page timeline) ───────────────────── */

export const milestones = [
  { title: 'Foundation of the Journey', body: 'Pragati\'s journey began with a commitment to providing meaningful education and creating opportunities for learners to progress.' },
  { title: 'Early Education Launch', body: 'Launch of Pragati Vidyamandir International Preschool, focusing on early childhood development and strong foundations for lifelong learning.' },
  { title: 'Academic Preparation', body: 'Expansion into structured academic support and Pragati Career Academy for focused competitive examination preparation.' },
  { title: 'Vacation Learning', body: 'Development of Pragati SSLC Vacation Classes — 50 days of focused academic preparation and stronger foundations.' },
  { title: 'CBSE Expansion', body: 'Launch of Pragati X-CBSE Vacation Classes, extending the vacation learning model to CBSE students.' },
  { title: 'Growing Student Reach', body: 'Pragati\'s Vacation Classes reached approximately 400 students during the April–June 2026 programme.' },
  { title: 'Pragati Vidyapeeth', body: 'The evolution into Pragati Vidyapeeth — bringing together diverse educational pathways under one vision: From First Steps to Future Success.' },
  { title: 'Pragati LearnX', body: 'Development of Pragati LearnX, an AI-powered personalised learning initiative designed to make learning more adaptive and future-ready.' },
];

/* ─── Director ───────────────────────────────────────────── */

export const director = {
  name: 'Mallanagouda Gubbi',
  role: 'Director, Pragati Vidyapeeth',
  qualifications: 'B.Sc., MBA',
  bio: [
    'With 23 years of professional experience, including 15 years in education, Mallanagouda Gubbi brings extensive professional experience and a strong commitment to educational development.',
    'He holds a B.Sc. and MBA and believes that education should prepare learners not only for examinations, but also for the challenges and opportunities of the future.',
    'His vision is to build an educational ecosystem where learners receive the right foundation, guidance, experiences and opportunities at every stage of their journey.',
    'Under his leadership, Pragati Vidyapeeth continues to focus on learning, innovation, academic development and future readiness.',
  ],
};

/* ─── Team (reduced to Director only per client) ─────────── */

export const team = [
  { name: 'Mallanagouda Gubbi', role: 'Director' },
];

/* ─── Admissions Steps ───────────────────────────────────── */

export const steps = [
  { n: '01', title: 'Explore', body: 'Discover the Pragati programme that best matches your learning needs, goals and aspirations.' },
  { n: '02', title: 'Choose', body: 'Select the programme and pathway that is right for you or your child.' },
  { n: '03', title: 'Enquire', body: 'Submit your enquiry online or contact our admissions team for more information.' },
  { n: '04', title: 'Get Guidance', body: 'Our team helps you understand the programme, eligibility, schedule, facilities and next steps.' },
  { n: '05', title: 'Begin', body: 'Complete the admission process and take the first step towards your Pragati journey.' },
];

/* ─── Admissions FAQs ────────────────────────────────────── */

export const admissionsFaqs = [
  { q: 'Is there a separate admission process for each programme?', a: 'Yes. Each programme has its own eligibility, structure and requirements. Our admissions team will guide you to the appropriate pathway.' },
  { q: 'Can I enquire about more than one programme?', a: 'Yes. You can select the programme you are interested in and mention any additional requirements in the enquiry form.' },
  { q: 'Can parents visit the campus before admission?', a: 'Yes. Parents can contact the admissions team to understand the programme and arrange a visit where applicable.' },
  { q: 'Are fees and payment options available during enquiry?', a: 'Yes. The admissions team can provide the applicable programme fee structure and available payment options.' },
  { q: 'Are there any entrance tests or eligibility requirements?', a: 'Requirements vary by programme. Students and parents will be informed about any applicable assessment or eligibility requirements during the admission process.' },
  { q: 'Can I speak to someone before deciding?', a: 'Absolutely. Parents and students are encouraged to discuss their requirements with the admissions team before making a decision.' },
];

/* ─── Pathway Dropdown Options (for enquiry form) ────────── */

export const pathwayOptions = [
  'Pragati Vidyamandir International Preschool',
  'Pragati Career Academy',
  'Pragati SSLC Vacation Classes',
  'Pragati X-CBSE Vacation Classes',
  'Pragati LearnX',
  'General Enquiry',
];

/* ─── About Page — Hero ──────────────────────────────────── */

export const aboutHero = {
  heading: 'Education with a Vision. Progress with Purpose.',
  body: 'Pragati Vidyapeeth is an educational ecosystem committed to nurturing learners at different stages of their journey — from early childhood and academic development to competitive examination preparation and future-ready skills. Our philosophy is rooted in a simple belief: every learner has potential, and the right environment, guidance and opportunities can help that potential grow.',
};

/* ─── About Page — Our Story ─────────────────────────────── */

export const aboutStory = {
  heading: 'The Journey of Pragati Vidyapeeth',
  paragraphs: [
    'Pragati Vidyapeeth has evolved from a deep commitment to education and the belief that learning should continuously move forward.',
    'With 23 years of professional experience and 15 years in education, Director Mallanagouda Gubbi envisioned creating an educational ecosystem that could serve learners at different stages rather than limiting education to a single classroom or examination.',
    'Over time, this vision has expanded into a group of educational initiatives addressing early education, academic learning, competitive examinations, vacation learning and emerging AI and technology skills.',
    'Today, Pragati Vidyapeeth continues to grow with the same purpose — to provide meaningful education, strong foundations and opportunities that help learners progress with confidence.',
  ],
};

/* ─── About Page — Vision ────────────────────────────────── */

export const aboutVision = 'To build a progressive educational ecosystem that nurtures potential, develops capabilities and prepares learners for a changing world. We envision an institution where education is not restricted to marks or examinations, but becomes a foundation for knowledge, confidence, creativity, critical thinking and lifelong growth.';

/* ─── About Page — Mission ───────────────────────────────── */

export const aboutMission = [
  'Provide strong educational foundations at every stage of learning.',
  'Encourage curiosity, creativity and independent thinking.',
  'Combine academic learning with practical and experiential experiences.',
  'Provide structured guidance for academic and competitive excellence.',
  'Introduce learners to technology, AI and future-ready skills.',
  'Create a supportive environment where every learner can discover and develop their potential.',
  'Continuously improve our teaching methods, learning experiences and educational initiatives.',
];

/* ─── About Page — Philosophy ────────────────────────────── */

export const aboutPhilosophy = {
  heading: 'We Believe Education Should Do More Than Teach',
  body: 'At Pragati Vidyapeeth, we believe true education should help a learner understand, question, apply and grow.',
  pillars: [
    { title: 'Learn', body: 'Build knowledge and strong conceptual foundations.' },
    { title: 'Grow', body: 'Develop confidence, discipline, curiosity and essential skills.' },
    { title: 'Achieve', body: 'Apply learning effectively and move towards meaningful goals.' },
    { title: 'Adapt', body: 'Stay prepared for changing opportunities, technology and the future.' },
  ],
};

/* ─── About Page — What Makes Us Different ───────────────── */

export const aboutDifferentiators = [
  { title: 'Early Education', body: 'Building strong foundations during the formative years.' },
  { title: 'Academic Development', body: 'Strengthening concepts, learning habits and academic confidence.' },
  { title: 'Competitive Exam Prep', body: 'Structured preparation, guidance and disciplined learning for competitive goals.' },
  { title: 'Vacation Learning', body: 'Using school breaks for meaningful academic, creative and experiential learning.' },
  { title: 'AI & Future Skills', body: 'Preparing learners to understand and engage with emerging technologies and the changing world.' },
];

/* ─── About Page — Values ────────────────────────────────── */

export const aboutValues = [
  { title: 'Excellence', body: 'We continuously strive to improve the quality of learning and educational experiences.' },
  { title: 'Integrity', body: 'We believe education must be built on honesty, responsibility and trust.' },
  { title: 'Learner First', body: 'Every decision should ultimately contribute to the learner\'s growth.' },
  { title: 'Innovation', body: 'We remain open to new ideas, technologies and better ways of learning.' },
  { title: 'Inclusiveness', body: 'Every learner deserves encouragement, opportunity and respect.' },
  { title: 'Continuous Growth', body: 'We believe progress is a continuous journey — for students, educators and the institution.' },
];

/* ─── Per-programme data ─────────────────────────────────── */

export interface ProgramInfo {
  pathway: string;
  title: string;
  heroSub: string;
  stats: { fig: string; label: string }[];
  intro: string;
  whoFor: string[];
  objectives: { n: string; text: string }[];
  features: { title: string; body: string }[];
  curriculum: { term: string; title: string; body: string }[];
  faqs: { q: string; a: string }[];
  ctaEyebrow: string;
  ctaHeading: string;
  ctaBody: string;
}

export const programData: Record<string, ProgramInfo> = {

  /* ── Pragati Vidyamandir International Preschool ──────── */

  'preschool': {
    pathway: '01',
    title: 'Pragati Vidyamandir International Preschool',
    heroSub: 'Where Little Minds Begin to Discover, Learn and Grow',
    stats: [
      { fig: '5+', label: 'Years Nurturing Young Learners' },
      { fig: '2–6', label: 'Age Group' },
      { fig: '4', label: 'Learning Stages' },
    ],
    intro: 'Pragati Vidyamandir International Preschool is a nurturing early-learning environment for children aged 2–6, where learning begins through curiosity, play, exploration and meaningful experiences. For the past five years, we have focused on creating joyful learning experiences that support children\'s cognitive, language, physical, social and emotional development. Rather than simply asking children to listen and remember, we encourage them to see, explore, experience, understand and express. Our aim is to give every child a strong foundation of confidence, curiosity, communication, independence and a lasting love for learning.',
    whoFor: [
      'Children aged 2–6 years beginning their early educational journey.',
      'Parents looking for a nurturing and joyful preschool environment.',
      'Families who value learning through play, activities and real experiences.',
      'Parents who want their child to develop confidence, communication and independence along with early academic foundations.',
      'Families looking for a balanced approach to cognitive, physical, social and emotional development.',
    ],
    objectives: [
      { n: '01', text: 'Build strong early foundations — develop age-appropriate skills in language, early numeracy, thinking and understanding.' },
      { n: '02', text: 'Nurture curiosity and creativity — encourage children to question, explore, imagine, experiment and discover.' },
      { n: '03', text: 'Develop confidence and independence — create opportunities for children to communicate, participate, make choices and grow.' },
      { n: '04', text: 'Develop the whole child — support cognitive, language, physical, social and emotional growth through meaningful experiences.' },
    ],
    features: [
      { title: 'Learning Through Play', body: 'Children learn naturally through enjoyable play experiences that encourage imagination and understanding.' },
      { title: 'Hands-On Experiences', body: 'Art, stories, music, movement, sensory activities and practical experiences make learning active and meaningful.' },
      { title: 'Learning Through Exploration', body: 'Children are encouraged to observe, question, experiment and discover rather than simply memorise.' },
      { title: 'Concept-Based Learning', body: 'Activities are designed to help children understand concepts according to their age and developmental stage.' },
      { title: 'Whole-Child Development', body: 'The programme supports cognitive, language, physical, social and emotional development.' },
      { title: 'Confidence & Expression', body: 'Children get opportunities to communicate, participate, make choices and express their thoughts and ideas.' },
    ],
    curriculum: [
      { term: 'Playgroup', title: 'Ages 2–3 · Discovering the World', body: 'A gentle introduction to school life through play, sensory experiences, movement, stories, music and interaction. The focus is on comfort, communication, exploration and developing basic independence.' },
      { term: 'Nursery', title: 'Ages 3–4 · Exploring & Expressing', body: 'Children develop language, early numeracy, motor skills and social interaction through stories, activities, creative experiences and hands-on exploration.' },
      { term: 'LKG', title: 'Ages 4–5 · Understanding & Building', body: 'Children begin developing stronger language, early literacy, numeracy, thinking and problem-solving abilities through activity-based and concept-oriented learning.' },
      { term: 'UKG', title: 'Ages 5–6 · Preparing for the Next Step', body: 'Children strengthen communication, literacy, numeracy, reasoning, confidence and independence while developing readiness for formal education.' },
    ],
    faqs: [
      { q: 'What is the admission age?', a: 'Pragati Vidyamandir International Preschool welcomes children in the 2–6 year age group, across Playgroup, Nursery, LKG and UKG, subject to the applicable admission criteria.' },
      { q: 'How do children learn at Pragati Vidyamandir?', a: 'Children learn through play, exploration, hands-on activities, stories, music, movement and meaningful experiences, supported by age-appropriate learning experiences.' },
      { q: 'Does the preschool focus only on academics?', a: 'No. We focus on the whole child — cognitive, language, physical, social and emotional development — along with confidence, communication and independence.' },
      { q: 'How does the preschool prepare children for formal schooling?', a: 'Children gradually develop early literacy, numeracy, communication, thinking, social skills, confidence and independence so they are better prepared for the next stage of education.' },
      { q: 'Can parents visit the preschool before admission?', a: 'Yes. Parents are encouraged to understand the learning environment and approach before making an admission decision. They can enquire to arrange a visit.' },
    ],
    ctaEyebrow: 'Admissions Open',
    ctaHeading: 'Give Your Child a Joyful Beginning',
    ctaBody: 'Enquire about admissions and discover how Pragati Vidyamandir nurtures your child\'s early learning journey.',
  },

  /* ── Pragati Career Academy ──────────────────────────── */

  'career-academy': {
    pathway: '02',
    title: 'Pragati Career Academy',
    heroSub: 'Prepare with Purpose. Achieve with Pragati.',
    stats: [
      { fig: 'Focused', label: 'Competitive Exam Preparation' },
      { fig: 'Structured', label: 'Concepts · Practice · Assessment' },
      { fig: 'Continuous', label: 'Learn · Improve · Perform' },
    ],
    intro: 'Pragati Career Academy is dedicated to focused preparation for competitive examinations, helping students develop strong conceptual foundations, disciplined study habits, problem-solving ability and examination confidence. Our approach goes beyond simply completing a syllabus — we emphasise understanding, regular practice, assessment, analysis and continuous improvement. Through structured classroom learning and focused guidance, we help students prepare with greater clarity, confidence and purpose.',
    whoFor: [
      'Students preparing for competitive examinations (CET, NEET, JEE, NDA, government exams).',
      'Students who want structured preparation alongside their regular education.',
      'Students looking to strengthen conceptual understanding and examination skills.',
      'Students who need systematic practice, assessment and performance improvement.',
      'Students and parents seeking focused academic guidance for competitive pathways.',
    ],
    objectives: [
      { n: '01', text: 'Build strong conceptual foundations — develop clear understanding of fundamentals required for competitive examinations.' },
      { n: '02', text: 'Develop problem-solving skills — strengthen logical thinking, application, analytical ability and exam-oriented problem solving.' },
      { n: '03', text: 'Build examination confidence — develop accuracy, speed, time management and confidence through systematic practice.' },
      { n: '04', text: 'Encourage disciplined preparation — create consistent study habits through structured learning, practice and assessment.' },
    ],
    features: [
      { title: 'Concept-Focused Teaching', body: 'Strong emphasis on understanding concepts rather than relying only on memorisation.' },
      { title: 'Examination-Oriented Preparation', body: 'Learning is aligned with the nature and demands of the target competitive examination.' },
      { title: 'Regular Practice & Assessment', body: 'Continuous practice and assessments help students identify strengths and areas requiring improvement.' },
      { title: 'Performance Analysis', body: 'Student performance is reviewed to identify learning gaps and guide further preparation.' },
      { title: 'Focused Academic Guidance', body: 'Students receive structured guidance to improve their preparation, consistency and examination confidence.' },
      { title: 'Individual Progress Focus', body: 'Students are encouraged to understand their own learning needs and work progressively towards better performance.' },
    ],
    curriculum: [
      { term: 'Phase 1', title: 'Foundation — Understand the Concepts', body: 'Build the fundamental knowledge and conceptual clarity required for the target examination.' },
      { term: 'Phase 2', title: 'Development — Learn to Apply', body: 'Develop deeper understanding and strengthen application, reasoning and problem-solving skills.' },
      { term: 'Phase 3', title: 'Practice — Practice with Purpose', body: 'Intensive question practice, exercises and examination-oriented problem solving to improve accuracy and confidence.' },
      { term: 'Phase 4', title: 'Assessment — Measure & Improve', body: 'Regular tests and performance analysis help identify gaps, track progress and improve weak areas.' },
      { term: 'Phase 5', title: 'Exam Prep — Perform with Confidence', body: 'Revision, mock examinations, time management and examination strategy prepare students for the final challenge.' },
    ],
    faqs: [
      { q: 'Who can join Pragati Career Academy?', a: 'Students preparing for the competitive examinations and programmes offered by the Academy can enrol according to the eligibility criteria of the respective programme.' },
      { q: 'Does the Academy focus on concepts or only exam practice?', a: 'Both. We focus on conceptual clarity, application, problem solving, practice and examination performance.' },
      { q: 'How is student progress monitored?', a: 'Progress is monitored through regular practice, assessments, tests and performance analysis to identify strengths and areas for improvement.' },
      { q: 'Will students receive examination-oriented guidance?', a: 'Yes. The programme is designed around the requirements of the target examination, with structured preparation, practice and focused guidance.' },
      { q: 'How can I know which programme is suitable?', a: 'Students and parents can contact the Academy for guidance based on the student\'s academic level, target examination and preparation requirements.' },
    ],
    ctaEyebrow: 'Next Batch — Admissions Open',
    ctaHeading: 'Prepare with Purpose',
    ctaBody: 'Choose your target examination. Understand the programme. Take the first step towards your goal.',
  },

  /* ── Pragati SSLC Vacation Classes ───────────────────── */

  'sslc-classes': {
    pathway: '03',
    title: 'Pragati SSLC Vacation Classes',
    heroSub: 'Build Stronger Foundations. Achieve with Confidence.',
    stats: [
      { fig: '50', label: 'Days Intensive Learning' },
      { fig: '4', label: 'Core Subjects' },
      { fig: '40–60', label: 'Students per Batch' },
    ],
    intro: 'Pragati SSLC Classes is a focused academic learning initiative designed to help Karnataka SSLC students strengthen their concepts, improve academic performance and approach their board examinations with confidence. Our approach combines clear concept teaching, regular practice, systematic revision and continuous assessment to help students understand their subjects thoroughly and prepare effectively for the SSLC examination.',
    whoFor: [
      'Students entering Class 10 preparing for SSLC.',
      'Students who want to strengthen academic foundations before the new academic year.',
      'Students who need focused support in Mathematics, Science, English and Social Science.',
      'Students who want structured practice, revision and regular assessment.',
      'Students who want to develop greater confidence and readiness for board examinations.',
    ],
    objectives: [
      { n: '01', text: 'Strengthen conceptual understanding — help students understand important concepts instead of relying only on memorisation.' },
      { n: '02', text: 'Build academic foundations — strengthen knowledge and skills required for the next academic level and SSLC preparation.' },
      { n: '03', text: 'Develop examination skills — improve problem-solving, answer writing, accuracy, speed and time management.' },
      { n: '04', text: 'Build confidence — use structured practice, revision and assessment to help students approach examinations with confidence.' },
    ],
    features: [
      { title: '50-Day Intensive Programme', body: 'A structured vacation programme providing concentrated academic learning during the summer.' },
      { title: 'Concept-Based Teaching', body: 'Teachers focus on clear explanations and meaningful understanding of difficult concepts.' },
      { title: 'Regular Practice & Assessment', body: 'Students receive continuous opportunities to practise, test their understanding and improve.' },
      { title: 'Systematic Revision', body: 'Planned revision helps strengthen learning and improve retention.' },
      { title: 'Focused Learning Environment', body: 'A structured environment helps students maintain academic discipline and concentration.' },
      { title: 'Residential Learning Experience', body: 'Hostel facilities allow students to stay within a focused academic environment throughout the programme.' },
    ],
    curriculum: [
      { term: 'Class 6–8', title: 'Foundation Building', body: 'Strengthen fundamental concepts in Mathematics, Science, English and Social Science while developing better study habits, understanding and confidence.' },
      { term: 'Class 9', title: 'Pre-SSLC Foundation', body: 'Build stronger subject foundations and develop the conceptual and examination skills needed for the transition towards Class 10.' },
      { term: 'Class 10', title: 'SSLC Intensive Preparation', body: 'Focused preparation for the SSLC examination through comprehensive syllabus coverage, concept clarification, question practice, revision and exam-oriented preparation.' },
      { term: '50-Day Programme', title: 'Learn → Practise → Revise → Perform', body: 'The vacation programme provides concentrated academic preparation before the new academic year, helping students enter the next class with stronger foundations and greater confidence.' },
    ],
    faqs: [
      { q: 'Who can join Pragati SSLC Vacation Classes?', a: 'The programme is designed for students progressing through Classes 6–10, with Class 10 receiving focused SSLC preparation.' },
      { q: 'Is this only for students who are weak in studies?', a: 'No. The programme is designed for students at different learning levels — strengthening foundations for those who need support and helping stronger learners move towards higher achievement.' },
      { q: 'What makes the programme different from regular tuition?', a: 'The 50-day programme provides a structured, intensive learning environment combining concept teaching, practice, revision and assessment rather than routine tuition.' },
      { q: 'Is the programme residential?', a: 'Yes. The flagship programme is designed as a 50-day residential academic programme with hostel facilities.' },
      { q: 'Does Pragati follow the Karnataka State Board syllabus?', a: 'Yes. The SSLC programme is designed for students preparing for the Karnataka SSLC curriculum.' },
    ],
    ctaEyebrow: 'Admissions Open — 2027 Intake',
    ctaHeading: 'Build the Foundation for SSLC Success',
    ctaBody: 'Give your child 50 days of focused learning, practice and confidence-building.',
  },

  /* ── Pragati X-CBSE Vacation Classes ─────────────────── */

  'x-cbse-classes': {
    pathway: '04',
    title: 'Pragati X-CBSE Vacation Classes',
    heroSub: 'Understand Better. Prepare with Confidence.',
    stats: [
      { fig: '50', label: 'Days Focused Vacation Learning' },
      { fig: '4', label: 'Core Subjects' },
      { fig: '4–10', label: 'Classes Served' },
    ],
    intro: 'Pragati X-CBSE Vacation Classes is a focused academic programme designed to help CBSE students strengthen their foundations and prepare confidently for the next academic year. Our approach emphasises conceptual understanding, application, guided practice, revision and continuous assessment rather than learning through memorisation alone. Through a structured 50-day learning environment, students get the opportunity to revisit important concepts, address learning gaps and develop greater academic confidence.',
    whoFor: [
      'CBSE students progressing through Classes 4–10.',
      'Students who want stronger conceptual foundations before the new academic year.',
      'Students who need additional support in Mathematics, Science, English or Social Science.',
      'Students who want structured practice, revision and academic assessment during vacation.',
      'Students who want to enter the next academic year with greater confidence and preparedness.',
    ],
    objectives: [
      { n: '01', text: 'Strengthen conceptual understanding — help students understand CBSE concepts clearly instead of depending only on memorisation.' },
      { n: '02', text: 'Address learning gaps — identify areas where students need additional support and provide focused academic practice.' },
      { n: '03', text: 'Develop application skills — help students apply concepts through questions, problem-solving and practical learning experiences.' },
      { n: '04', text: 'Build academic confidence — develop stronger study habits, practice, revision and assessment skills for the year ahead.' },
    ],
    features: [
      { title: 'Concept-Focused Teaching', body: 'Lessons emphasise understanding the "why" and "how" behind concepts.' },
      { title: '50-Day Intensive Programme', body: 'A structured vacation programme providing concentrated academic preparation before the new academic year.' },
      { title: 'Activity & Application-Based Learning', body: 'Where appropriate, students connect concepts with activities, examples, experiments and practical situations.' },
      { title: 'Regular Practice & Assessment', body: 'Students practise regularly and are assessed to understand their progress and learning needs.' },
      { title: 'Systematic Revision', body: 'Important concepts are revisited to strengthen understanding and retention.' },
      { title: 'Residential Learning Environment', body: 'Hostel facilities provide students with a focused environment for learning throughout the programme.' },
    ],
    curriculum: [
      { term: 'Classes 4–5', title: 'Foundation Learning', body: 'Strengthen basic concepts, language, numeracy, scientific thinking and learning habits required for the next academic stage.' },
      { term: 'Classes 6–8', title: 'Concept & Skill Development', body: 'Develop deeper understanding in core subjects while strengthening application, reasoning, problem-solving and independent learning.' },
      { term: 'Class 9', title: 'Secondary-Level Foundation', body: 'Strengthen subject concepts and academic discipline while preparing students for the increased demands of secondary education.' },
      { term: 'Class 10', title: 'CBSE Academic Preparation', body: 'Focused preparation to strengthen subject understanding, application, practice, revision and examination readiness.' },
    ],
    faqs: [
      { q: 'Is the programme only for academically weak students?', a: 'No. The programme is designed for students at different learning levels. Students who need support can strengthen their foundations, while stronger learners can deepen their understanding.' },
      { q: 'Does Pragati focus on CBSE concepts or only textbook completion?', a: 'Our emphasis is on conceptual understanding, application, practice and academic confidence, rather than simply completing chapters.' },
      { q: 'Which classes can join the programme?', a: 'The current vacation programme is designed for CBSE students progressing through Classes 4–10.' },
      { q: 'Is the programme residential?', a: 'Yes. The flagship programme is a 50-day residential academic programme with hostel facilities.' },
      { q: 'Will students be assessed during the programme?', a: 'Yes. Practice and assessment are an important part of the learning process, helping identify areas of strength and areas that require further improvement.' },
    ],
    ctaEyebrow: 'Admissions Open — 2027 Intake',
    ctaHeading: 'Understand Better. Prepare with Confidence.',
    ctaBody: 'Give your child 50 days of focused CBSE learning, stronger foundations and a confident start to the new academic year.',
  },

  /* ── Pragati LearnX ──────────────────────────────────── */

  'learnx': {
    pathway: '05',
    title: 'Pragati LearnX',
    heroSub: 'Intelligent Learning. Personalised for You.',
    stats: [
      { fig: 'Personalised', label: 'Learning Based on Individual Needs' },
      { fig: 'AI-Powered', label: 'Technology Supporting Smarter Learning' },
      { fig: 'Learner-Centred', label: 'Designed Around Student Progress' },
    ],
    intro: 'Pragati LearnX was conceived from a simple observation: every student learns differently, yet traditional classrooms often have limited time to respond to every learner\'s individual needs. LearnX is being developed to complement classroom teaching by helping identify learning needs, provide personalised academic support and encourage students to learn, practise and improve at their own pace. By combining educational expertise with artificial intelligence and learning data, Pragati LearnX aims to make learning more personalised, accessible and meaningful.',
    whoFor: [
      'Students enrolled in any Pragati Vidyapeeth programme.',
      'Students who benefit from personalised learning support alongside classroom teaching.',
      'Learners who want to revisit concepts and practise at their own pace.',
      'Students who need help identifying and addressing specific learning gaps.',
    ],
    objectives: [
      { n: '01', text: 'Provide personalised learning support — adapt learning according to the student\'s individual needs and progress.' },
      { n: '02', text: 'Identify learning gaps — use assessments and learning interactions to surface areas of strength and areas needing targeted support.' },
      { n: '03', text: 'Support bilingual learning — initial development focuses on Kannada and English to make learning more accessible.' },
      { n: '04', text: 'Complement classroom teaching — combine AI-powered technology with human guidance, not replace teachers.' },
    ],
    features: [
      { title: 'Personalised Learning', body: 'Learning support is adapted according to the student\'s individual learning needs and progress.' },
      { title: 'AI-Powered Academic Support', body: 'AI helps students explore concepts, ask questions, practise and receive guided learning support.' },
      { title: 'Learning Gap Identification', body: 'The system is designed to help identify areas where a student needs additional understanding or practice.' },
      { title: 'Learn at Your Own Pace', body: 'Students can revisit concepts, practise and seek support according to their individual learning journey.' },
      { title: 'Bilingual Learning Support', body: 'Initial development focuses on Kannada and English to make learning more accessible.' },
      { title: 'Human + AI Learning', body: 'LearnX is designed to complement teachers, not replace them — combining technology with human guidance.' },
    ],
    curriculum: [
      { term: 'Step 1', title: 'Enrol with Pragati', body: 'Pragati LearnX access is provided through your Pragati programme. Complete the required onboarding and initial assessment.' },
      { term: 'Step 2', title: 'Identify Learning Needs', body: 'An initial assessment creates your learner profile, identifying areas of strength and areas needing focused support.' },
      { term: 'Step 3', title: 'Personalised Learning Support', body: 'Receive AI-powered guidance tailored to your learning needs — explore concepts, ask questions, practise and improve at your own pace.' },
      { term: 'Step 4', title: 'Progress Tracking', body: 'Progress and learning-gap information supports teacher and parent intervention, enabling more targeted classroom support.' },
    ],
    faqs: [
      { q: 'Is Pragati LearnX a replacement for teachers?', a: 'No. LearnX is designed to complement classroom teaching by providing additional personalised learning support. The teacher remains central to the student\'s educational journey.' },
      { q: 'How is LearnX different from a normal AI chatbot?', a: 'LearnX is being developed specifically around the educational needs of Pragati learners, with emphasis on learning needs, practice, progress and personalised academic support.' },
      { q: 'Can LearnX identify where a student needs help?', a: 'The system is designed to use assessments and learning interactions to help identify areas of strength and learning gaps, enabling more targeted support.' },
      { q: 'Can students learn at their own pace?', a: 'Yes. Students can revisit concepts, ask questions, practise and receive learning support according to their individual needs.' },
      { q: 'Will parents and teachers see student progress?', a: 'The broader vision includes progress and learning-gap information that can support teacher and parent intervention. The exact features will depend on the final platform implementation.' },
    ],
    ctaEyebrow: 'Coming Soon',
    ctaHeading: 'Make Learning More Personal',
    ctaBody: 'Discover how Pragati LearnX can support your child\'s individual learning journey.',
  },
};
