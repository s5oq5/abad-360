import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ChevronLeft,
  Phone,
  Mail,
  MapPin,
  Clock3,
  MessageCircle,
  Building2,
  type LucideIcon,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { useToast } from "@/hooks/use-toast";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

type FormState = {
  name: string;
  phone: string;
  email: string;
  interest: string;
  nationality: string;
  message: string;
};

const createInitialForm = (): FormState => ({
  name: "",
  phone: "",
  email: "",
  interest: "شراء شقة سكنية",
  nationality: "",
  message: "",
});

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.45 },
};

const quickContacts: {
  icon: LucideIcon;
  title: string;
  value: string;
  href: string;
  hint: string;
}[] = [
  {
    icon: Phone,
    title: "اتصال مباشر",
    value: "+90 212 123 45 67",
    href: "tel:+902121234567",
    hint: "للاستشارات العاجلة",
  },
  {
    icon: MessageCircle,
    title: "واتساب",
    value: "+90 533 555 99 88",
    href: "https://wa.me/905335559988",
    hint: "رد سريع خلال دقائق",
  },
  {
    icon: Mail,
    title: "البريد الإلكتروني",
    value: "info@abad-realestate.com",
    href: "mailto:info@abad-realestate.com",
    hint: "للعروض والتفاصيل",
  },
];

const Contact = () => {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState<FormState>(createInitialForm);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      setFormData(createInitialForm());
      toast({
        title: "تم إرسال طلبك بنجاح",
        description: "سيتواصل معك أحد مستشارينا خلال وقت قصير.",
      });
    }, 900);
  };

  const mapSrc = "https://www.google.com/maps?q=Maslak%20Sariyer%20Istanbul&z=14&output=embed";

  return (
    <div className="min-h-screen bg-background font-cairo">
      <Navbar />

      <main>
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-1.5 py-4 text-xs text-muted-foreground">
            <Link to="/" className="transition-colors hover:text-accent">الرئيسية</Link>
            <ChevronLeft className="h-3 w-3" />
            <span className="text-foreground">اتصل بنا</span>
          </div>
        </div>

        <section className="relative overflow-hidden navy-gradient py-14 md:py-20">
          <div className="absolute -top-16 right-[-80px] h-56 w-56 rounded-full bg-accent/20 blur-3xl" />
          <div className="absolute -bottom-20 left-[-90px] h-64 w-64 rounded-full bg-white/10 blur-3xl" />

          <div className="container relative z-10 mx-auto px-4">
            <motion.div {...fadeUp} className="mx-auto max-w-3xl text-center">
              <p className="mb-3 text-xs font-semibold tracking-[0.22em] text-accent">CONTACT ABAD</p>
              <h1 className="text-3xl font-bold text-primary-foreground md:text-4xl lg:text-5xl">
                اتصل بفريق أبعاد العقارية
              </h1>
              <p className="mt-4 text-sm leading-7 text-primary-foreground/80 md:text-base">
                جاهزون لمساعدتك في اختيار العقار المناسب للسكن أو الاستثمار في تركيا، مع استشارة
                مجانية ومتابعة كاملة حتى استلام العقار.
              </p>
              <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                <a
                  href="tel:+902121234567"
                  className="rounded-lg gold-gradient px-6 py-2.5 text-sm font-bold text-accent-foreground transition-opacity hover:opacity-90"
                >
                  اتصل الآن
                </a>
                <a
                  href="https://wa.me/905335559988"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg border border-primary-foreground/20 px-6 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary-foreground/10"
                >
                  تواصل عبر واتساب
                </a>
              </div>
            </motion.div>
          </div>
        </section>

        <section className="-mt-8 pb-10">
          <div className="container mx-auto px-4">
            <div className="grid gap-4 md:grid-cols-3">
              {quickContacts.map((item, i) => (
                <motion.a
                  key={item.title}
                  href={item.href}
                  target={item.href.startsWith("http") ? "_blank" : undefined}
                  rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  className="rounded-xl border border-border bg-card p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:border-accent/40 hover:shadow-md"
                >
                  <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-lg bg-accent/10">
                    <item.icon className="h-5 w-5 text-accent" />
                  </div>
                  <p className="text-xs font-semibold text-muted-foreground">{item.title}</p>
                  <p className="mt-1 text-sm font-bold text-foreground">{item.value}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{item.hint}</p>
                </motion.a>
              ))}
            </div>
          </div>
        </section>

        <section className="pb-12">
          <div className="container mx-auto px-4">
            <div className="grid gap-6 lg:grid-cols-[1.25fr_0.75fr]">
              <motion.div {...fadeUp} className="rounded-2xl border border-border bg-card p-6 md:p-8">
                <div className="mb-6">
                  <p className="mb-2 text-xs font-semibold text-accent">نموذج التواصل</p>
                  <h2 className="text-2xl font-bold text-foreground">أرسل استفسارك الآن</h2>
                  <p className="mt-2 text-sm text-muted-foreground">
                    عبّئ البيانات التالية وسيتصل بك مستشار عقاري خلال 15 - 30 دقيقة.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className="mb-1.5 block text-xs font-medium text-muted-foreground">
                      الاسم الكامل
                    </label>
                    <Input
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={(event) => setFormData((prev) => ({ ...prev, name: event.target.value }))}
                      placeholder="الاسم كما في جواز السفر"
                    />
                  </div>

                  <div>
                    <label htmlFor="phone" className="mb-1.5 block text-xs font-medium text-muted-foreground">
                      رقم الهاتف
                    </label>
                    <Input
                      id="phone"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={(event) => setFormData((prev) => ({ ...prev, phone: event.target.value }))}
                      placeholder="+90 ___ ___ __ __"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="mb-1.5 block text-xs font-medium text-muted-foreground">
                      البريد الإلكتروني
                    </label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={(event) => setFormData((prev) => ({ ...prev, email: event.target.value }))}
                      placeholder="name@email.com"
                    />
                  </div>

                  <div>
                    <label htmlFor="interest" className="mb-1.5 block text-xs font-medium text-muted-foreground">
                      نوع الطلب
                    </label>
                    <select
                      id="interest"
                      name="interest"
                      value={formData.interest}
                      onChange={(event) => setFormData((prev) => ({ ...prev, interest: event.target.value }))}
                      className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                    >
                      <option value="شراء شقة سكنية">شراء شقة سكنية</option>
                      <option value="شراء فيلا">شراء فيلا</option>
                      <option value="استثمار عقاري">استثمار عقاري</option>
                      <option value="الحصول على الجنسية">الحصول على الجنسية التركية</option>
                    </select>
                  </div>

                  <div className="sm:col-span-2">
                    <label htmlFor="nationality" className="mb-1.5 block text-xs font-medium text-muted-foreground">
                      الجنسية
                    </label>
                    <Input
                      id="nationality"
                      name="nationality"
                      value={formData.nationality}
                      onChange={(event) => setFormData((prev) => ({ ...prev, nationality: event.target.value }))}
                      placeholder="مثال: السعودية"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label htmlFor="message" className="mb-1.5 block text-xs font-medium text-muted-foreground">
                      تفاصيل الطلب
                    </label>
                    <Textarea
                      id="message"
                      name="message"
                      required
                      rows={5}
                      value={formData.message}
                      onChange={(event) => setFormData((prev) => ({ ...prev, message: event.target.value }))}
                      placeholder="اكتب متطلباتك (المدينة، الميزانية، عدد الغرف...)"
                    />
                  </div>

                  <div className="sm:col-span-2 flex items-center justify-between gap-3 pt-2">
                    <p className="text-xs text-muted-foreground">
                      بإرسال الطلب، أنت توافق على سياسة الخصوصية ومعالجة البيانات.
                    </p>
                    <button
                      type="submit"
                      disabled={loading}
                      className="rounded-lg gold-gradient px-6 py-2.5 text-sm font-bold text-accent-foreground transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {loading ? "جاري الإرسال..." : "إرسال الطلب"}
                    </button>
                  </div>
                </form>
              </motion.div>

              <motion.aside {...fadeUp} transition={{ duration: 0.45, delay: 0.1 }} className="space-y-5">
                <div className="rounded-2xl border border-border bg-card p-6">
                  <div className="mb-4 flex items-center gap-2">
                    <Building2 className="h-5 w-5 text-accent" />
                    <h3 className="text-base font-bold text-foreground">مكتب أبعاد - إسطنبول</h3>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <MapPin className="mt-0.5 h-4 w-4 text-accent" />
                      <div>
                        <p className="text-xs font-semibold text-muted-foreground">العنوان</p>
                        <p className="text-sm text-foreground">Maslak Mah. Büyükdere Cd. No:245, Sarıyer / Istanbul</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <Phone className="mt-0.5 h-4 w-4 text-accent" />
                      <div>
                        <p className="text-xs font-semibold text-muted-foreground">الهاتف</p>
                        <p className="text-sm text-foreground" dir="ltr">+90 212 123 45 67</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <Mail className="mt-0.5 h-4 w-4 text-accent" />
                      <div>
                        <p className="text-xs font-semibold text-muted-foreground">البريد الإلكتروني</p>
                        <p className="text-sm text-foreground">info@abad-realestate.com</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <Clock3 className="mt-0.5 h-4 w-4 text-accent" />
                      <div>
                        <p className="text-xs font-semibold text-muted-foreground">ساعات العمل</p>
                        <p className="text-sm text-foreground">الإثنين - السبت: 9:00 ص - 7:00 م</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="rounded-2xl border border-accent/25 bg-accent/5 p-6">
                  <h4 className="text-sm font-bold text-foreground">خدمة استشارة مجانية</h4>
                  <p className="mt-2 text-xs leading-6 text-muted-foreground">
                    يمكنك حجز مكالمة تعريفية لمناقشة أهدافك الاستثمارية واقتراح أفضل المشاريع المتاحة.
                  </p>
                  <a
                    href="https://wa.me/905335559988"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex rounded-md bg-accent px-4 py-2 text-xs font-bold text-accent-foreground transition-opacity hover:opacity-90"
                  >
                    احجز عبر واتساب
                  </a>
                </div>
              </motion.aside>
            </div>
          </div>
        </section>

        <section className="border-y border-border bg-card py-12">
          <div className="container mx-auto px-4">
            <motion.div {...fadeUp} className="mb-5">
              <p className="mb-2 text-xs font-semibold text-accent">موقع المكتب</p>
              <h3 className="text-2xl font-bold text-foreground">زورنا في إسطنبول</h3>
            </motion.div>

            <motion.div
              {...fadeUp}
              transition={{ duration: 0.45, delay: 0.1 }}
              className="overflow-hidden rounded-2xl border border-border"
            >
              <iframe
                title="abad-office-map"
                className="h-[380px] w-full md:h-[440px]"
                loading="lazy"
                src={mapSrc}
                referrerPolicy="no-referrer-when-downgrade"
              />
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default Contact;
