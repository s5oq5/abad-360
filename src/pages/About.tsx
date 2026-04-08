import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  ChevronLeft,
  Building2,
  Users,
  Globe2,
  Award,
  Handshake,
  ShieldCheck,
  Eye,
  Target,
  Heart,
  Linkedin,
  Mail,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

const stats = [
  { icon: Building2, value: "1,200+", label: "عقار تم بيعه" },
  { icon: Users, value: "3,500+", label: "عميل سعيد" },
  { icon: Globe2, value: "15+", label: "سنة خبرة" },
  { icon: Award, value: "50+", label: "مشروع حصري" },
];

const values = [
  {
    icon: ShieldCheck,
    title: "الشفافية والمصداقية",
    desc: "نلتزم بتقديم معلومات دقيقة وشفافة لعملائنا في كل مرحلة من مراحل الشراء.",
  },
  {
    icon: Handshake,
    title: "شراكة طويلة الأمد",
    desc: "نبني علاقات مستدامة مع عملائنا تتجاوز مجرد عملية البيع إلى استشارات ودعم مستمر.",
  },
  {
    icon: Eye,
    title: "الابتكار والتميز",
    desc: "نستخدم أحدث التقنيات مثل الجولات الافتراضية 360° لتقديم تجربة عقارية استثنائية.",
  },
  {
    icon: Target,
    title: "التركيز على العميل",
    desc: "نضع احتياجات العميل في صدارة أولوياتنا ونصمم حلولاً عقارية تناسب تطلعاته.",
  },
  {
    icon: Heart,
    title: "الالتزام بالجودة",
    desc: "نختار بعناية أفضل المشاريع العقارية التي تلبي أعلى معايير الجودة والرفاهية.",
  },
  {
    icon: Globe2,
    title: "الانتشار العالمي",
    desc: "نخدم عملاء من جميع أنحاء العالم ونوفر لهم فرصاً استثمارية متميزة في تركيا.",
  },
];

const team = [
  { name: "أحمد الحسيني", role: "المدير التنفيذي", initials: "أح" },
  { name: "سارة المحمد", role: "مديرة المبيعات", initials: "سم" },
  { name: "خالد العمري", role: "مستشار عقاري أول", initials: "خع" },
  { name: "ليلى حسن", role: "مديرة التسويق", initials: "له" },
  { name: "عمر الشريف", role: "مستشار قانوني", initials: "عش" },
  { name: "نور الدين", role: "مدير العلاقات الدولية", initials: "ند" },
];

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5 },
};

const About = () => {
  return (
    <div className="min-h-screen bg-background font-cairo">
      <Navbar />

      <main>
        {/* Breadcrumb */}
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-1.5 py-4 text-xs text-muted-foreground">
            <Link to="/" className="transition-colors hover:text-accent">الرئيسية</Link>
            <ChevronLeft className="h-3 w-3" />
            <span className="text-foreground">عن الشركة</span>
          </div>
        </div>

        {/* Hero */}
        <section className="navy-gradient py-16 md:py-24">
          <div className="container mx-auto px-4 text-center">
            <motion.div {...fadeUp}>
              <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-accent">ABAD REAL ESTATE</p>
              <h1 className="text-3xl font-bold text-primary-foreground md:text-4xl lg:text-5xl">
                أبعاد العقارية
              </h1>
              <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-primary-foreground/70 md:text-base">
                شريكك الموثوق في سوق العقارات التركية منذ أكثر من 15 عاماً. نجمع بين الخبرة المحلية
                والمعايير العالمية لنقدم لعملائنا تجربة عقارية لا مثيل لها.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Stats */}
        <section className="-mt-10 relative z-10">
          <div className="container mx-auto px-4">
            <motion.div
              {...fadeUp}
              className="grid grid-cols-2 gap-4 md:grid-cols-4"
            >
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl border border-border bg-card p-6 text-center shadow-sm"
                >
                  <stat.icon className="mx-auto mb-3 h-7 w-7 text-accent" />
                  <p className="text-2xl font-bold text-foreground md:text-3xl">{stat.value}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{stat.label}</p>
                </div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* About Story */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="grid items-center gap-10 lg:grid-cols-2">
              <motion.div {...fadeUp}>
                <p className="mb-2 text-xs font-semibold text-accent">من نحن</p>
                <h2 className="text-2xl font-bold text-foreground md:text-3xl">
                  رؤيتنا تصنع الفرق في سوق العقارات
                </h2>
                <p className="mt-4 text-sm leading-7 text-muted-foreground">
                  تأسست أبعاد العقارية بهدف تقديم تجربة عقارية متكاملة ومبتكرة في السوق التركية.
                  بدأنا رحلتنا برؤية واضحة: أن نكون الجسر الموثوق بين المستثمرين العرب وأفضل الفرص
                  العقارية في تركيا.
                </p>
                <p className="mt-3 text-sm leading-7 text-muted-foreground">
                  على مدار سنوات من العمل الدؤوب، بنينا شبكة واسعة من العلاقات مع أبرز شركات التطوير
                  العقاري، مما يتيح لنا تقديم عروض حصرية وأسعار تنافسية لعملائنا. نفخر بأننا ساعدنا
                  آلاف العائلات في العثور على منازل أحلامهم واستثمارات ناجحة.
                </p>
              </motion.div>
              <motion.div
                {...fadeUp}
                transition={{ duration: 0.5, delay: 0.15 }}
                className="grid grid-cols-2 gap-4"
              >
                <div className="space-y-4">
                  <div className="flex aspect-square items-center justify-center rounded-xl navy-gradient p-6 text-center">
                    <div>
                      <p className="text-3xl font-bold text-accent">15+</p>
                      <p className="mt-1 text-xs text-primary-foreground/70">سنة خبرة</p>
                    </div>
                  </div>
                  <div className="flex aspect-[4/3] items-center justify-center rounded-xl bg-muted">
                    <Building2 className="h-12 w-12 text-muted-foreground/30" />
                  </div>
                </div>
                <div className="mt-8 space-y-4">
                  <div className="flex aspect-[4/3] items-center justify-center rounded-xl bg-muted">
                    <Globe2 className="h-12 w-12 text-muted-foreground/30" />
                  </div>
                  <div className="flex aspect-square items-center justify-center rounded-xl gold-gradient p-6 text-center">
                    <div>
                      <p className="text-3xl font-bold text-accent-foreground">3500+</p>
                      <p className="mt-1 text-xs text-accent-foreground/80">عميل سعيد</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="border-y border-border bg-card py-16">
          <div className="container mx-auto px-4">
            <motion.div {...fadeUp} className="mb-10 text-center">
              <p className="mb-2 text-xs font-semibold text-accent">لماذا أبعاد</p>
              <h2 className="text-2xl font-bold text-foreground md:text-3xl">قيمنا ومبادئنا</h2>
              <p className="mx-auto mt-3 max-w-xl text-sm text-muted-foreground">
                نؤمن بأن النجاح الحقيقي يُبنى على أسس متينة من القيم والمبادئ الراسخة
              </p>
            </motion.div>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {values.map((v, i) => (
                <motion.div
                  key={v.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  className="rounded-xl border border-border bg-background p-6 transition-shadow hover:shadow-md"
                >
                  <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10">
                    <v.icon className="h-5 w-5 text-accent" />
                  </div>
                  <h3 className="mb-2 text-sm font-bold text-foreground">{v.title}</h3>
                  <p className="text-xs leading-6 text-muted-foreground">{v.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Team */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <motion.div {...fadeUp} className="mb-10 text-center">
              <p className="mb-2 text-xs font-semibold text-accent">الفريق</p>
              <h2 className="text-2xl font-bold text-foreground md:text-3xl">فريقنا المتميز</h2>
              <p className="mx-auto mt-3 max-w-xl text-sm text-muted-foreground">
                نخبة من المتخصصين في مجال العقارات يعملون بشغف لتحقيق أهدافك
              </p>
            </motion.div>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {team.map((member, i) => (
                <motion.div
                  key={member.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  className="group rounded-xl border border-border bg-card p-6 text-center transition-shadow hover:shadow-md"
                >
                  <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full navy-gradient text-xl font-bold text-accent">
                    {member.initials}
                  </div>
                  <h4 className="text-sm font-bold text-foreground">{member.name}</h4>
                  <p className="mt-1 text-xs text-muted-foreground">{member.role}</p>
                  <div className="mt-4 flex items-center justify-center gap-3">
                    <button className="rounded-full p-1.5 text-muted-foreground transition-colors hover:bg-muted hover:text-accent">
                      <Linkedin className="h-4 w-4" />
                    </button>
                    <button className="rounded-full p-1.5 text-muted-foreground transition-colors hover:bg-muted hover:text-accent">
                      <Mail className="h-4 w-4" />
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="navy-gradient py-14">
          <div className="container mx-auto px-4 text-center">
            <motion.div {...fadeUp}>
              <h2 className="text-2xl font-bold text-primary-foreground md:text-3xl">
                هل أنت جاهز للاستثمار؟
              </h2>
              <p className="mx-auto mt-3 max-w-lg text-sm text-primary-foreground/70">
                تواصل مع فريقنا اليوم واحصل على استشارة مجانية حول أفضل الفرص العقارية في تركيا
              </p>
              <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                <Link
                  to="/"
                  className="rounded-lg gold-gradient px-6 py-2.5 text-sm font-bold text-accent-foreground transition-opacity hover:opacity-90"
                >
                  تصفح المشاريع
                </Link>
                <a
                  href="https://wa.me/902121234567"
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
      </main>

      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default About;
