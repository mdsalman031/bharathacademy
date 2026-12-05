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
  { src: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=80', alt: 'Students collaborating around a table', label: 'Sample study environment' },
  { src: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=1200&q=80', alt: 'Open notebook and study materials', label: 'Sample study environment' },
  { src: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80', alt: 'Student working on a laptop', label: 'Sample learning image' },
  { src: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1200&q=80', alt: 'Teacher guiding a class', label: 'Sample learning image' },
  { src: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80', alt: 'Learners studying together', label: 'Sample study environment' },
  { src: 'https://images.unsplash.com/photo-1513258496099-48168024aec0?auto=format&fit=crop&w=1200&q=80', alt: 'Classroom learning setup', label: 'Sample classroom image' },
]

export const iconFor = (title: string) => title === 'Technology-supported learning' ? Atom : BookOpenCheck
