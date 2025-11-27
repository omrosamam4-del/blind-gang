export interface Charity {
  id: string
  name: string
  logo: string
  location: string
  description: string
  booksNeeded: number
  booksReceived: number
  neededBooks: {
    grade: string
    subject: string
    quantity: number
  }[]
  phone: string
  email: string
  website?: string
  verified: boolean
}

export const charities: Charity[] = [
  {
    id: "1",
    name: "جمعية رسالة",
    logo: "/resala-charity-logo.jpg",
    location: "القاهرة - المعادي",
    description:
      "جمعية رسالة للأعمال الخيرية تهتم بتوفير التعليم والكتب الدراسية للطلاب المحتاجين في جميع أنحاء مصر. نعمل على جمع وتوزيع الكتب المدرسية للأسر الأكثر احتياجاً.",
    booksNeeded: 150,
    booksReceived: 87,
    neededBooks: [
      { grade: "الصف الرابع الابتدائي", subject: "لغة عربية", quantity: 30 },
      { grade: "الصف الخامس الابتدائي", subject: "رياضيات", quantity: 25 },
      { grade: "الصف السادس الابتدائي", subject: "علوم", quantity: 20 },
      { grade: "الصف الأول الإعدادي", subject: "لغة إنجليزية", quantity: 35 },
      { grade: "الصف الثاني الإعدادي", subject: "دراسات اجتماعية", quantity: 40 },
    ],
    phone: "19450",
    email: "info@resala.org",
    website: "https://resala.org",
    verified: true,
  },
  {
    id: "2",
    name: "مؤسسة مصر الخير",
    logo: "/misr-elkheir-foundation-logo.jpg",
    location: "الجيزة - الدقي",
    description:
      "مؤسسة مصر الخير تعمل على دعم التعليم في القرى والمناطق النائية. نحتاج دائماً كتب دراسية لتوزيعها على الطلاب المحتاجين في الصعيد والدلتا.",
    booksNeeded: 200,
    booksReceived: 123,
    neededBooks: [
      { grade: "الصف الأول الثانوي", subject: "فيزياء", quantity: 40 },
      { grade: "الصف الثاني الثانوي", subject: "كيمياء", quantity: 35 },
      { grade: "الصف الثالث الثانوي", subject: "رياضيات", quantity: 50 },
      { grade: "الصف الثالث الإعدادي", subject: "لغة عربية", quantity: 45 },
      { grade: "الصف الثالث الإعدادي", subject: "علوم", quantity: 30 },
    ],
    phone: "19223",
    email: "contact@misrelkheir.org",
    website: "https://misrelkheir.org",
    verified: true,
  },
  {
    id: "3",
    name: "جمعية الأورمان",
    logo: "/orman-charity-logo.jpg",
    location: "القاهرة - وسط البلد",
    description:
      "جمعية الأورمان الخيرية تدعم آلاف الأسر المصرية سنوياً. برنامجنا التعليمي يهدف لتوفير الكتب والمستلزمات الدراسية لأبناء الأسر المحتاجة.",
    booksNeeded: 100,
    booksReceived: 45,
    neededBooks: [
      { grade: "الصف الأول الابتدائي", subject: "متنوع", quantity: 25 },
      { grade: "الصف الثاني الابتدائي", subject: "متنوع", quantity: 25 },
      { grade: "الصف الثالث الابتدائي", subject: "متنوع", quantity: 25 },
      { grade: "الصف الرابع الابتدائي", subject: "متنوع", quantity: 25 },
    ],
    phone: "19619",
    email: "info@ormaneg.org",
    website: "https://ormaneg.org",
    verified: true,
  },
  {
    id: "4",
    name: "جمعية صناع الحياة",
    logo: "/placeholder.svg?key=lm-makers",
    location: "الإسكندرية",
    description:
      "صناع الحياة هي حركة شبابية تهدف لخدمة المجتمع. نعمل على جمع الكتب المستعملة وإعادة توزيعها على الطلاب المحتاجين في الإسكندرية والمناطق المحيطة.",
    booksNeeded: 80,
    booksReceived: 32,
    neededBooks: [
      { grade: "الصف الأول الإعدادي", subject: "رياضيات", quantity: 20 },
      { grade: "الصف الثاني الإعدادي", subject: "لغة عربية", quantity: 20 },
      { grade: "الصف الثالث الإعدادي", subject: "علوم", quantity: 20 },
      { grade: "الصف الأول الثانوي", subject: "لغة إنجليزية", quantity: 20 },
    ],
    phone: "0123456789",
    email: "info@lifemakers.org",
    verified: true,
  },
]
