import { BookOpen, MessageCircle, Handshake, Heart } from "lucide-react"

const steps = [
  {
    icon: BookOpen,
    title: "ابحث عن كتابك",
    description: "تصفح الكتب المتاحة حسب الصف والمادة، أو اطلب كتاب محدد",
  },
  {
    icon: MessageCircle,
    title: "تواصل مع المتبرع",
    description: "تواصل مباشرة عبر واتساب أو الهاتف مع صاحب الكتاب",
  },
  {
    icon: Handshake,
    title: "استلم كتابك",
    description: "اتفق على موعد ومكان الاستلام المناسب للطرفين",
  },
  {
    icon: Heart,
    title: "مرر الخير",
    description: "بعد انتهائك من الكتاب، تبرع به لطالب آخر محتاج",
  },
]

export function HowItWorks() {
  return (
    <section className="py-12 md:py-16 bg-muted/50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">كيف تعمل المنصة؟</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">خطوات بسيطة تربط بين من يملك الكتاب ومن يحتاجه</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              <div className="bg-card rounded-2xl p-6 border border-border h-full hover:shadow-lg transition-shadow">
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                  <step.icon className="w-7 h-7 text-primary" />
                </div>
                <div className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-sm">
                  {index + 1}
                </div>
                <h3 className="text-lg font-bold text-foreground mb-2">{step.title}</h3>
                <p className="text-muted-foreground text-sm">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
