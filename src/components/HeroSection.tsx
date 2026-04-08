import { motion } from "framer-motion";

const HeroSection = () => {
  return (
    <section className="relative navy-gradient overflow-hidden py-16 md:py-24">
      {/* Decorative elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 h-96 w-96 rounded-full bg-accent blur-[120px]" />
        <div className="absolute bottom-0 right-0 h-64 w-64 rounded-full bg-accent blur-[100px]" />
      </div>

      <div className="container relative mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="mb-4 inline-block rounded-full border border-accent/30 px-4 py-1 text-xs font-medium text-accent">
            جولات افتراضية 360°
          </span>
          <h2 className="mb-4 text-3xl font-bold text-primary-foreground md:text-5xl leading-tight">
            استكشف مشاريعنا العقارية
            <br />
            <span className="gold-text">من أي مكان في العالم</span>
          </h2>
          <p className="mx-auto max-w-2xl text-base text-primary-foreground/70 md:text-lg">
            تجول داخل أفضل المشاريع العقارية في تركيا من خلال تقنية الواقع الافتراضي 360° واختر منزل أحلامك بسهولة
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
