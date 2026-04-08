import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Phone,
  MapPin,
  Maximize,
  DollarSign,
  BedDouble,
  ChevronLeft,
  Heart,
  Share2,
  Building2,
  CalendarCheck,
  Ruler,
  CheckCircle2,
  MessageCircle,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { projects } from "@/data/projects";
import { useState } from "react";

const ProjectDetail = () => {
  const { id } = useParams();
  const project = projects.find((p) => p.id === id);
  const [formData, setFormData] = useState({ name: "", phone: "", message: "" });
  const [activeImage, setActiveImage] = useState(0);
  const [isFav, setIsFav] = useState(false);

  if (!project) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <p className="text-lg text-muted-foreground">المشروع غير موجود</p>
      </div>
    );
  }

  // Simulate multiple images from the same source
  const images = [project.image, project.image, project.image, project.image];

  const relatedProjects = projects.filter((p) => p.id !== project.id).slice(0, 3);

  const specs = [
    { icon: MapPin, label: "الموقع", value: project.location },
    { icon: Building2, label: "نوع المشروع", value: project.type },
    { icon: CalendarCheck, label: "حالة المشروع", value: project.status },
    { icon: Ruler, label: "المساحة", value: project.area },
    { icon: DollarSign, label: "السعر يبدأ من", value: project.price },
    { icon: BedDouble, label: "الغرف", value: project.rooms },
  ];

  const features = [
    "مسابح داخلية وخارجية",
    "مركز لياقة بدنية",
    "حدائق ومساحات خضراء",
    "مواقف سيارات مغلقة",
    "أمن وحراسة 24/7",
    "ملاعب أطفال",
    "ساونا وحمام تركي",
    "قاعة اجتماعات",
  ];

  return (
    <div className="min-h-screen bg-background font-cairo">
      <Navbar />

      <main className="container mx-auto px-4">
        {/* Breadcrumb */}
        <div className="flex items-center gap-1.5 py-4 text-xs text-muted-foreground">
          <Link to="/" className="transition-colors hover:text-accent">الرئيسية</Link>
          <ChevronLeft className="h-3 w-3" />
          <Link to="/" className="transition-colors hover:text-accent">مشاريع 360</Link>
          <ChevronLeft className="h-3 w-3" />
          <span className="text-foreground">{project.title}</span>
        </div>

        {/* Title Bar */}
        <div className="mb-5 flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="text-xl font-bold text-foreground md:text-2xl">{project.title}</h1>
            <div className="mt-1.5 flex items-center gap-2 text-sm text-muted-foreground">
              <MapPin className="h-3.5 w-3.5 text-accent" />
              <span>{project.location}</span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsFav(!isFav)}
              className="flex items-center gap-1.5 rounded-lg border border-border px-3 py-2 text-xs transition-colors hover:border-accent/50"
            >
              <Heart className={`h-3.5 w-3.5 ${isFav ? "fill-destructive text-destructive" : "text-muted-foreground"}`} />
              حفظ
            </button>
            <button className="flex items-center gap-1.5 rounded-lg border border-border px-3 py-2 text-xs transition-colors hover:border-accent/50">
              <Share2 className="h-3.5 w-3.5 text-muted-foreground" />
              مشاركة
            </button>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Main Content - 2 cols */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              {/* Image Gallery */}
              <div className="mb-6 overflow-hidden rounded-xl border border-border bg-card">
                {/* Main Image */}
                <div className="relative aspect-[16/9] overflow-hidden">
                  <img
                    src={images[activeImage]}
                    alt={project.title}
                    className="h-full w-full object-cover transition-transform duration-500"
                  />
                  {/* 360 Badge */}
                  <div className="absolute left-4 top-4 flex items-center gap-1.5 rounded-full gold-gradient px-3 py-1.5 text-xs font-bold text-accent-foreground shadow-lg">
                    <span>360°</span>
                    <span>جولة افتراضية</span>
                  </div>
                  {/* Status Badge */}
                  <div className="absolute right-4 top-4 rounded-full bg-background/90 px-3 py-1.5 text-xs font-medium text-foreground backdrop-blur-sm">
                    {project.status}
                  </div>
                  {/* Image counter */}
                  <div className="absolute bottom-4 left-4 rounded-full bg-foreground/60 px-3 py-1 text-xs text-primary-foreground backdrop-blur-sm">
                    {activeImage + 1} / {images.length}
                  </div>
                </div>
                {/* Thumbnails */}
                <div className="flex gap-1 p-2">
                  {images.map((img, i) => (
                    <button
                      key={i}
                      onClick={() => setActiveImage(i)}
                      className={`relative h-16 flex-1 overflow-hidden rounded-md transition-all ${
                        activeImage === i ? "ring-2 ring-accent" : "opacity-60 hover:opacity-100"
                      }`}
                    >
                      <img src={img} alt="" className="h-full w-full object-cover" />
                    </button>
                  ))}
                </div>
              </div>

              {/* Quick Specs Bar */}
              <div className="mb-6 flex flex-wrap gap-3">
                <div className="flex items-center gap-1.5 rounded-lg border border-border bg-card px-3 py-2 text-xs">
                  <Maximize className="h-3.5 w-3.5 text-accent" />
                  <span className="text-muted-foreground">المساحة:</span>
                  <span className="font-semibold text-foreground">{project.area}</span>
                </div>
                <div className="flex items-center gap-1.5 rounded-lg border border-border bg-card px-3 py-2 text-xs">
                  <DollarSign className="h-3.5 w-3.5 text-accent" />
                  <span className="text-muted-foreground">السعر:</span>
                  <span className="font-semibold text-foreground">{project.price}</span>
                </div>
                <div className="flex items-center gap-1.5 rounded-lg border border-border bg-card px-3 py-2 text-xs">
                  <BedDouble className="h-3.5 w-3.5 text-accent" />
                  <span className="text-muted-foreground">الغرف:</span>
                  <span className="font-semibold text-foreground">{project.rooms}</span>
                </div>
              </div>

              {/* Description */}
              <div className="mb-6 rounded-xl border border-border bg-card p-5">
                <h3 className="mb-3 text-base font-bold text-foreground">عن المشروع</h3>
                <p className="text-sm leading-7 text-muted-foreground">{project.description}</p>
                <p className="mt-3 text-sm leading-7 text-muted-foreground">
                  يقع المشروع في موقع استراتيجي متميز يوفر سهولة الوصول إلى أهم المرافق والخدمات في المنطقة.
                  يتميز بتصاميم عصرية وإطلالات ساحرة تضمن تجربة سكنية فاخرة ومريحة لجميع السكان.
                </p>
              </div>

              {/* Specs Table */}
              <div className="mb-6 overflow-hidden rounded-xl border border-border bg-card">
                <div className="border-b border-border p-4">
                  <h3 className="text-base font-bold text-foreground">مواصفات المشروع</h3>
                </div>
                <div className="divide-y divide-border">
                  {specs.map((spec) => (
                    <div key={spec.label} className="flex items-center gap-3 px-5 py-3.5">
                      <spec.icon className="h-4 w-4 shrink-0 text-accent" />
                      <span className="w-32 shrink-0 text-sm text-muted-foreground">{spec.label}</span>
                      <span className="text-sm font-medium text-foreground">{spec.value}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Features */}
              <div className="mb-6 rounded-xl border border-border bg-card p-5">
                <h3 className="mb-4 text-base font-bold text-foreground">المرافق والخدمات</h3>
                <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
                  {features.map((feature) => (
                    <div key={feature} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-accent" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Location Map Placeholder */}
              <div className="mb-6 overflow-hidden rounded-xl border border-border bg-card">
                <div className="border-b border-border p-4">
                  <h3 className="text-base font-bold text-foreground">موقع المشروع</h3>
                </div>
                <div className="flex aspect-[16/7] items-center justify-center bg-muted">
                  <div className="text-center">
                    <MapPin className="mx-auto mb-2 h-8 w-8 text-accent" />
                    <p className="text-sm text-muted-foreground">{project.location}</p>
                    <p className="mt-1 text-xs text-muted-foreground/60">خريطة الموقع</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: 0.15 }}
              className="sticky top-4 space-y-4"
            >
              {/* Price Card */}
              <div className="rounded-xl navy-gradient p-5 text-center">
                <p className="text-xs text-primary-foreground/70">السعر يبدأ من</p>
                <p className="mt-1 text-2xl font-bold text-accent">{project.price}</p>
                <p className="mt-1 text-xs text-primary-foreground/50">شامل ضريبة القيمة المضافة</p>
              </div>

              {/* Request Info Form */}
              <div className="rounded-xl border border-border bg-card p-5">
                <h3 className="mb-1 text-base font-bold text-foreground">اطلب معلومات إضافية</h3>
                <p className="mb-4 text-xs text-muted-foreground">مستشارونا العقاريون جاهزون لمساعدتك</p>
                <form className="space-y-3" onSubmit={(e) => e.preventDefault()}>
                  <input
                    type="text"
                    placeholder="الاسم الكامل"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm outline-none transition-colors focus:border-accent"
                  />
                  <input
                    type="tel"
                    placeholder="رقم الهاتف"
                    dir="ltr"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm outline-none transition-colors focus:border-accent"
                  />
                  <textarea
                    placeholder="رسالتك أو استفسارك..."
                    rows={3}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full resize-none rounded-lg border border-border bg-background px-4 py-2.5 text-sm outline-none transition-colors focus:border-accent"
                  />
                  <button
                    type="submit"
                    className="w-full rounded-lg gold-gradient py-2.5 text-sm font-bold text-accent-foreground transition-opacity hover:opacity-90"
                  >
                    إرسال الطلب
                  </button>
                </form>
              </div>

              {/* Call / WhatsApp */}
              <div className="grid grid-cols-2 gap-3">
                <a
                  href="tel:+902121234567"
                  className="flex items-center justify-center gap-1.5 rounded-lg border border-border bg-card py-3 text-xs font-medium text-foreground transition-colors hover:border-accent/50"
                >
                  <Phone className="h-3.5 w-3.5 text-accent" />
                  اتصل بنا
                </a>
                <a
                  href="https://wa.me/902121234567"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-1.5 rounded-lg py-3 text-xs font-medium text-primary-foreground transition-opacity hover:opacity-90"
                  style={{ backgroundColor: "#25D366" }}
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  واتساب
                </a>
              </div>

              {/* Consultant Card */}
              <div className="rounded-xl border border-border bg-card p-5 text-center">
                <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-muted">
                  <Phone className="h-6 w-6 text-accent" />
                </div>
                <p className="text-sm font-bold text-foreground">تحدث مع مستشارنا العقاري</p>
                <p className="mt-1 text-xs text-muted-foreground">متاح على مدار الساعة</p>
                <a
                  href="tel:+902121234567"
                  className="mt-3 inline-block text-base font-bold text-accent"
                  dir="ltr"
                >
                  +90 212 123 45 67
                </a>
              </div>

              {/* Back link */}
              <Link
                to="/"
                className="flex items-center justify-center gap-2 rounded-lg border border-border bg-card px-4 py-2.5 text-xs font-medium text-foreground transition-colors hover:bg-muted"
              >
                <ArrowRight className="h-3.5 w-3.5" />
                العودة إلى المشاريع
              </Link>
            </motion.div>
          </div>
        </div>

        {/* Related Projects */}
        <div className="border-t border-border py-10">
          <h3 className="mb-6 text-center text-xl font-bold text-foreground">مشاريع مشابهة</h3>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {relatedProjects.map((p) => (
              <Link
                key={p.id}
                to={`/project/${p.id}`}
                className="group overflow-hidden rounded-xl border border-border bg-card transition-shadow hover:shadow-md"
              >
                <div className="card-hover-zoom aspect-[16/10] overflow-hidden">
                  <img src={p.image} alt={p.title} className="h-full w-full object-cover" />
                </div>
                <div className="p-4">
                  <h4 className="text-sm font-bold text-foreground group-hover:text-accent transition-colors">{p.title}</h4>
                  <div className="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
                    <MapPin className="h-3 w-3 text-accent" />
                    {p.location}
                  </div>
                  <div className="mt-2 flex items-center justify-between text-xs">
                    <span className="font-semibold text-accent">{p.price}</span>
                    <span className="text-muted-foreground">{p.rooms}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </main>

      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default ProjectDetail;
