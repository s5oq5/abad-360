import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { ChevronLeft, Map } from "lucide-react";
import Navbar from "@/components/Navbar";
import FilterBar from "@/components/FilterBar";
import ProjectCard from "@/components/ProjectCard";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { projects } from "@/data/projects";

const Index = () => {
  const [city, setCity] = useState("الكل");
  const [type, setType] = useState("الكل");
  const [status, setStatus] = useState("الكل");

  const filtered = useMemo(() => {
    return projects.filter((p) => {
      if (city !== "الكل" && p.city !== city) return false;
      if (type !== "الكل" && p.type !== type) return false;
      if (status !== "الكل" && p.status !== status) return false;
      return true;
    });
  }, [city, type, status]);

  return (
    <div className="min-h-screen bg-background font-cairo">
      <Navbar />

      <main className="container mx-auto px-4">
        {/* Filter Bar */}
        <div className="py-4">
          <FilterBar
            city={city}
            type={type}
            status={status}
            onCityChange={setCity}
            onTypeChange={setType}
            onStatusChange={setStatus}
          />
        </div>

        {/* Breadcrumb */}
        <div className="flex items-center gap-1.5 py-3 text-xs text-muted-foreground">
          <Link to="/" className="hover:text-accent transition-colors">الرئيسية</Link>
          <ChevronLeft className="h-3 w-3" />
          <Link to="/" className="hover:text-accent transition-colors">كل العقارات</Link>
          <ChevronLeft className="h-3 w-3" />
          <span className="text-foreground">مشاريع 360 للبيع في تركيا</span>
        </div>

        {/* Page Title */}
        <div className="pb-6 text-center">
          <h2 className="text-2xl font-bold text-foreground md:text-3xl">
            مشاريع 360° للبيع في تركيا
          </h2>

          {/* Related Tags */}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
            {["إسطنبول", "طرابزون", "أنطاليا", "بورصة", "فرص استثمارية"].map((tag) => (
              <button
                key={tag}
                onClick={() => {
                  if (["إسطنبول", "طرابزون", "أنطاليا", "بورصة"].includes(tag)) {
                    setCity(tag);
                  }
                }}
                className="flex items-center gap-1.5 rounded-full border border-border px-4 py-1.5 text-xs font-medium text-foreground transition-colors hover:border-accent hover:text-accent"
              >
                {tag}
              </button>
            ))}
          </div>
        </div>

        {/* Results Bar */}
        <div className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button className="flex items-center gap-1.5 rounded-lg border border-border px-3 py-2 text-xs text-foreground hover:border-accent/50 transition-colors">
              <Map className="h-3.5 w-3.5" />
              الخريطة
            </button>
            <span className="text-xs text-muted-foreground">
              {filtered.length} نتيجة
            </span>
          </div>
          <div className="text-xs text-muted-foreground">
            ترتيب حسب: <span className="font-medium text-foreground cursor-pointer">الأحدث</span>
          </div>
        </div>

        {/* Project Grid */}
        {filtered.length > 0 ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 pb-12">
            {filtered.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} />
            ))}
          </div>
        ) : (
          <div className="my-8 rounded-xl border border-border bg-destructive/5 p-8 text-center">
            <div className="mb-3 text-3xl">ℹ️</div>
            <p className="mb-4 text-lg font-medium text-foreground">لم يتم العثور على نتائج</p>
            <div className="flex items-center justify-center gap-3">
              <button
                onClick={() => { setCity("الكل"); setType("الكل"); setStatus("الكل"); }}
                className="rounded-lg border border-border px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-muted"
              >
                إعادة ضبط الفلاتر
              </button>
              <button className="rounded-lg bg-accent px-5 py-2.5 text-sm font-medium text-accent-foreground transition-opacity hover:opacity-90">
                ابحث لي عن العقارات
              </button>
            </div>
          </div>
        )}

        {/* Latest Projects Section (like Imtilak's "آخر مشاريعنا") */}
        <div className="border-t border-border py-10">
          <h3 className="mb-6 text-center text-xl font-bold text-foreground">آخر مشاريعنا</h3>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {projects.slice(0, 3).map((project, i) => (
              <ProjectCard key={`latest-${project.id}`} project={project} index={i} />
            ))}
          </div>
        </div>
      </main>

      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default Index;
