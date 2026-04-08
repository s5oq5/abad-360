import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, CalendarDays, ChevronLeft, UserRound } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import project1 from "@/assets/project-1.jpg";
import project2 from "@/assets/project-2.jpg";
import project3 from "@/assets/project-3.jpg";
import project4 from "@/assets/project-4.jpg";

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.45 },
};

const categories = ["السوق العقاري", "الاستثمار", "الجنسية التركية", "نصائح الشراء", "قوانين"];

const posts = [
  {
    id: "blog-1",
    title: "5 مؤشرات تحدد أفضل وقت لشراء عقار في إسطنبول",
    excerpt:
      "تعرف على أهم إشارات السوق التي تساعدك في اتخاذ قرار شراء ذكي يوازن بين العائد الاستثماري والاستقرار السكني.",
    date: "3 مارس 2026",
    author: "فريق أبعاد",
    category: "السوق العقاري",
    readTime: "4 دقائق",
    image: project1,
  },
  {
    id: "blog-2",
    title: "كيف تختار مشروعًا مناسبًا للجنسية التركية؟",
    excerpt:
      "الخطوات العملية لتقييم المشروع العقاري من حيث القيمة القانونية، سرعة الإجراءات، وإمكانية إعادة البيع لاحقًا.",
    date: "1 مارس 2026",
    author: "أحمد الحسيني",
    category: "الجنسية التركية",
    readTime: "6 دقائق",
    image: project2,
  },
  {
    id: "blog-3",
    title: "الفرق بين الاستثمار في الشقق السكنية والتجارية",
    excerpt:
      "مقارنة مباشرة بين العائد والمخاطر والسيولة لمساعدتك في اختيار نوع العقار الأنسب لأهدافك المالية.",
    date: "25 فبراير 2026",
    author: "سارة المحمد",
    category: "الاستثمار",
    readTime: "5 دقائق",
    image: project3,
  },
  {
    id: "blog-4",
    title: "أخطاء شائعة يقع فيها المشترون لأول مرة في تركيا",
    excerpt:
      "قائمة بالأخطاء الأكثر تكرارًا أثناء الشراء وكيف تتجنبها عبر التخطيط الصحيح والاستشارة المهنية.",
    date: "19 فبراير 2026",
    author: "خالد العمري",
    category: "نصائح الشراء",
    readTime: "4 دقائق",
    image: project4,
  },
];

const Blog = () => {
  const featured = posts[0];
  const latest = posts.slice(1);

  return (
    <div className="min-h-screen bg-background font-cairo">
      <Navbar />

      <main>
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-1.5 py-4 text-xs text-muted-foreground">
            <Link to="/" className="transition-colors hover:text-accent">الرئيسية</Link>
            <ChevronLeft className="h-3 w-3" />
            <span className="text-foreground">المدونة</span>
          </div>
        </div>

        <section className="navy-gradient py-14 md:py-20">
          <div className="container mx-auto px-4 text-center">
            <motion.div {...fadeUp} className="mx-auto max-w-3xl">
              <p className="mb-2 text-xs font-semibold tracking-[0.2em] text-accent">ABAD BLOG</p>
              <h1 className="text-3xl font-bold text-primary-foreground md:text-4xl">مدونة أبعاد العقارية</h1>
              <p className="mt-4 text-sm leading-7 text-primary-foreground/75 md:text-base">
                تحليلات واتجاهات السوق العقاري التركي، ونصائح عملية للمشترين والمستثمرين العرب.
              </p>
            </motion.div>
          </div>
        </section>

        <section className="-mt-6 pb-10">
          <div className="container mx-auto px-4">
            <motion.div {...fadeUp} className="rounded-2xl border border-border bg-card p-4 md:p-6">
              <div className="mb-4 flex flex-wrap gap-2">
                {categories.map((category) => (
                  <button
                    key={category}
                    className="rounded-full border border-border px-4 py-1.5 text-xs font-medium text-foreground transition-colors hover:border-accent hover:text-accent"
                  >
                    {category}
                  </button>
                ))}
              </div>

              <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
                <div className="overflow-hidden rounded-xl border border-border card-hover-zoom">
                  <img src={featured.image} alt={featured.title} className="h-full w-full object-cover" />
                </div>
                <div className="flex flex-col justify-center">
                  <span className="mb-2 inline-flex w-fit rounded-full bg-accent/10 px-3 py-1 text-xs font-semibold text-accent">
                    {featured.category}
                  </span>
                  <h2 className="text-2xl font-bold leading-9 text-foreground">{featured.title}</h2>
                  <p className="mt-3 text-sm leading-7 text-muted-foreground">{featured.excerpt}</p>

                  <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
                    <span className="inline-flex items-center gap-1.5">
                      <CalendarDays className="h-4 w-4" />
                      {featured.date}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <UserRound className="h-4 w-4" />
                      {featured.author}
                    </span>
                    <span>{featured.readTime}</span>
                  </div>

                  <button className="mt-6 inline-flex w-fit items-center gap-1 rounded-lg bg-accent px-4 py-2 text-sm font-bold text-accent-foreground transition-opacity hover:opacity-90">
                    اقرأ المقال
                    <ArrowLeft className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        <section className="pb-12">
          <div className="container mx-auto px-4">
            <motion.div {...fadeUp} className="mb-6 flex items-center justify-between">
              <h3 className="text-2xl font-bold text-foreground">أحدث المقالات</h3>
              <span className="text-xs text-muted-foreground">{posts.length} مقالات</span>
            </motion.div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {latest.map((post, i) => (
                <motion.article
                  key={post.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  className="overflow-hidden rounded-xl border border-border bg-card transition-shadow hover:shadow-md"
                >
                  <div className="card-hover-zoom h-48 overflow-hidden">
                    <img src={post.image} alt={post.title} className="h-full w-full object-cover" />
                  </div>
                  <div className="p-5">
                    <span className="inline-flex rounded-full bg-accent/10 px-2.5 py-1 text-[11px] font-semibold text-accent">
                      {post.category}
                    </span>
                    <h4 className="mt-3 text-lg font-bold leading-8 text-foreground">{post.title}</h4>
                    <p className="mt-2 text-sm leading-7 text-muted-foreground">{post.excerpt}</p>

                    <div className="mt-4 flex items-center justify-between text-xs text-muted-foreground">
                      <span className="inline-flex items-center gap-1">
                        <CalendarDays className="h-3.5 w-3.5" />
                        {post.date}
                      </span>
                      <span>{post.readTime}</span>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        <section className="border-y border-border bg-card py-14">
          <div className="container mx-auto px-4">
            <motion.div {...fadeUp} className="mx-auto max-w-3xl text-center">
              <h3 className="text-2xl font-bold text-foreground md:text-3xl">تحتاج استشارة عقارية مباشرة؟</h3>
              <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-muted-foreground">
                إذا كان لديك استفسار عن شراء عقار أو الاستثمار في تركيا، فريقنا جاهز لمساعدتك عبر صفحة التواصل.
              </p>
              <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                <Link
                  to="/contact"
                  className="rounded-lg gold-gradient px-6 py-2.5 text-sm font-bold text-accent-foreground transition-opacity hover:opacity-90"
                >
                  انتقل إلى اتصل بنا
                </Link>
                <a
                  href="https://wa.me/905335559988"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg border border-border px-6 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-muted"
                >
                  مراسلة واتساب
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

export default Blog;
