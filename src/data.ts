import { Atom, BookOpenCheck, Calculator, Dna, GraduationCap, Medal, type LucideIcon } from 'lucide-react'

export type Program = { slug: string; title: string; short: string; icon: LucideIcon; intro: string; for: string; areas: string[]; faqs: { q: string; a: string }[] }

export const programs: Program[] = [
  { slug: 'jee', title: 'JEE Preparation', short: 'Build a strong foundation for JEE Main and engineering entrance preparation.', icon: Calculator, intro: 'A focused learning pathway for JEE Main aspirants, grounded in concepts, practice and regular reflection.', for: 'Students looking to build confidence in core mathematics, physics and chemistry concepts for JEE preparation.', areas: ['Mathematics foundations', 'Physics problem solving', 'Chemistry concepts', 'Daily practice and weekly exams'], faqs: [{ q: 'Who is this program for?', a: 'It is designed for students preparing for JEE Main. Contact the academy to discuss the appropriate learning pathway.' }, { q: 'Are schedules and fees published?', a: 'Schedules, batches and fees can be confirmed directly with Bharath Academy.' }] },
  { slug: 'neet', title: 'NEET Preparation', short: 'Prepare for medical entrance pathways with structured practice.', icon: Dna, intro: 'A supportive preparation pathway that centres conceptual understanding, daily practice, evaluation and doubt-clearing for NEET aspirants.', for: 'Students preparing for NEET who want a clear framework for biology, physics and chemistry study.', areas: ['Biology understanding', 'Physics fundamentals', 'Chemistry revision', 'Daily practice and weekly exams'], faqs: [{ q: 'Does the program include biology?', a: 'Biology is a core learning area highlighted for NEET preparation.' }, { q: 'Can I enquire about admissions?', a: 'Yes. Use the enquiry form or call the academy to request current admission information.' }] },
  { slug: 'sat', title: 'SAT Preparation', short: 'Develop exam readiness for global academic opportunities.', icon: GraduationCap, intro: 'A considered preparation experience for SAT candidates, combining skill building, practice and guidance.', for: 'Students planning to prepare for the SAT and seeking a focused study environment.', areas: ['Reading and writing skills', 'Mathematical reasoning', 'Practice strategy', 'Progress reflection'], faqs: [{ q: 'Is this only for a specific class level?', a: 'Please connect with Bharath Academy for current eligibility guidance.' }, { q: 'Is online learning available?', a: 'Online and offline classes are advertised; confirm the current format for your program directly.' }] },
  { slug: 'olympiads', title: 'Olympiad Preparation', short: 'Nurture curiosity and deeper problem-solving habits.', icon: Medal, intro: 'An exploration-led preparation pathway for students interested in Olympiad-style learning and thoughtful problem solving.', for: 'Curious learners who want to extend their conceptual understanding and problem-solving approach.', areas: ['Concept exploration', 'Logical reasoning', 'Challenge practice', 'Regular tests and performance tracking'], faqs: [{ q: 'Which Olympiads are covered?', a: 'The academy advertises preparation for Indian and international Olympiad examinations across mathematics, science, English, cyber, general knowledge, robotics and mental arithmetic. Confirm the current subjects directly.' }, { q: 'Will this help with academic foundations?', a: 'The approach emphasizes conceptual learning and practice, which can support stronger academic habits.' }] },
]

export const commonFaqs = [
  { q: 'What programs does Bharath Academy offer?', a: 'The academy advertises JEE Main, NEET, CA Foundation, SAT, Olympiad preparation and foundation classes.' },
  { q: 'Which school levels and boards are supported?', a: 'Foundation classes are advertised for Classes V through X across CBSE, ICSE, IGCSE and State Boards.' },
  { q: 'Are online and offline classes available?', a: 'Yes. The academy advertises online and offline classes. Please enquire to confirm the current format for a chosen program.' },
]

export const galleryImages = [
  { src: '/gallery1.webp', alt: 'Bharath Academy learning environment', label: 'Bharath Academy' },
  { src: '/gallery2.webp', alt: 'Bharath Academy student activity', label: 'Bharath Academy' },
  { src: '/gallery3.webp', alt: 'Bharath Academy classroom moment', label: 'Bharath Academy' },
  { src: '/gallery4.webp', alt: 'Bharath Academy academic activity', label: 'Bharath Academy' },
  { src: '/gallery5.webp', alt: 'Bharath Academy students learning', label: 'Bharath Academy' },
  { src: '/gallery6.webp', alt: 'Bharath Academy campus activity', label: 'Bharath Academy' },
  { src: '/gallery7.webp', alt: 'Bharath Academy learning session', label: 'Bharath Academy' },
  { src: '/gallery8.webp', alt: 'Bharath Academy student experience', label: 'Bharath Academy' },
]

export const iconFor = (title: string) => title === 'Technology-supported learning' ? Atom : BookOpenCheck
