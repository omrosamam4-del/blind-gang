export interface Book {
  id: string
  title: string
  subject: string
  grade: string
  condition: "جديد" | "جيد جداً" | "جيد" | "مقبول"
  type: "تبرع" | "تبادل" | "طلب"
  location: string
  userName: string
  userType: "فرد" | "جمعية"
  image: string
  createdAt: string
  description?: string
  exchangeFor?: string
}

export const books: Book[] = [
  {
    id: "1",
    title: "كتاب اللغة العربية",
    subject: "لغة عربية",
    grade: "الصف الثالث الثانوي",
    condition: "جيد جداً",
    type: "تبرع",
    location: "القاهرة - مدينة نصر",
    userName: "أحمد محمد",
    userType: "فرد",
    image: "/arabic-textbook.jpg",
    createdAt: "منذ ساعتين",
    description: "كتاب نظيف ومحافظ عليه، استخدام سنة واحدة فقط",
  },
  {
    id: "2",
    title: "كتاب الكيمياء",
    subject: "كيمياء",
    grade: "الصف الثاني الثانوي",
    condition: "جديد",
    type: "تبادل",
    location: "الجيزة - الهرم",
    userName: "سارة أحمد",
    userType: "فرد",
    image: "/chemistry-textbook.png",
    createdAt: "منذ 5 ساعات",
    exchangeFor: "كتاب الفيزياء للصف الثاني الثانوي",
  },
  {
    id: "3",
    title: "كتاب الرياضيات",
    subject: "رياضيات",
    grade: "الصف الأول الإعدادي",
    condition: "جيد",
    type: "طلب",
    location: "الإسكندرية - سموحة",
    userName: "محمد علي",
    userType: "فرد",
    image: "/math-textbook.png",
    createdAt: "منذ يوم",
    description: "محتاج الكتاب ضروري قبل بداية الترم",
  },
  {
    id: "4",
    title: "مجموعة كتب ابتدائي",
    subject: "متنوع",
    grade: "الصف الرابع الابتدائي",
    condition: "جيد جداً",
    type: "تبرع",
    location: "القاهرة - المعادي",
    userName: "جمعية رسالة",
    userType: "جمعية",
    image: "/elementary-school-books-stack.jpg",
    createdAt: "منذ 3 أيام",
    description: "نحتاج 50 نسخة من كتب الصف الرابع الابتدائي لتوزيعها على الطلاب المحتاجين",
  },
  {
    id: "5",
    title: "كتاب الفيزياء",
    subject: "فيزياء",
    grade: "الصف الثالث الثانوي",
    condition: "جيد جداً",
    type: "تبرع",
    location: "المنصورة",
    userName: "خالد إبراهيم",
    userType: "فرد",
    image: "/physics-textbook.png",
    createdAt: "منذ 6 ساعات",
  },
  {
    id: "6",
    title: "كتاب اللغة الإنجليزية",
    subject: "لغة إنجليزية",
    grade: "الصف الثاني الإعدادي",
    condition: "جديد",
    type: "تبادل",
    location: "طنطا",
    userName: "نور حسن",
    userType: "فرد",
    image: "/english-textbook.png",
    createdAt: "منذ يومين",
    exchangeFor: "كتاب العلوم للصف الثاني الإعدادي",
  },
]

export const grades = [
  "الصف الأول الابتدائي",
  "الصف الثاني الابتدائي",
  "الصف الثالث الابتدائي",
  "الصف الرابع الابتدائي",
  "الصف الخامس الابتدائي",
  "الصف السادس الابتدائي",
  "الصف الأول الإعدادي",
  "الصف الثاني الإعدادي",
  "الصف الثالث الإعدادي",
  "الصف الأول الثانوي",
  "الصف الثاني الثانوي",
  "الصف الثالث الثانوي",
]

export const subjects = [
  "لغة عربية",
  "لغة إنجليزية",
  "رياضيات",
  "علوم",
  "دراسات اجتماعية",
  "فيزياء",
  "كيمياء",
  "أحياء",
  "جيولوجيا",
  "فلسفة",
  "تاريخ",
  "جغرافيا",
  "متنوع",
]

export const cities = [
  "القاهرة",
  "الجيزة",
  "الإسكندرية",
  "المنصورة",
  "طنطا",
  "الزقازيق",
  "أسيوط",
  "سوهاج",
  "المنيا",
  "الأقصر",
  "أسوان",
]
