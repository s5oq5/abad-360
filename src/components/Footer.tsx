import { Link } from "react-router-dom";
import { Phone, Mail, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="navy-gradient text-primary-foreground">
      <div className="container mx-auto px-4 py-12">
        <div className="grid gap-8 md:grid-cols-3">
          {/* Brand */}
          <div>
            <div className="mb-4 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg gold-gradient">
                <span className="text-lg font-bold text-accent-foreground">أ</span>
              </div>
              <h3 className="text-xl font-bold">أبعاد العقارية</h3>
            </div>
            <p className="text-sm leading-relaxed opacity-70">
              شريكك الموثوق في عالم العقارات التركية. نقدم لك أفضل المشاريع العقارية مع جولات افتراضية 360° لتجربة استثنائية.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="mb-4 text-sm font-bold gold-text">روابط سريعة</h4>
            <div className="flex flex-col gap-2 text-sm opacity-70">
              <Link to="/" className="transition-colors hover:text-gold-light">الرئيسية</Link>
              <Link to="/" className="transition-colors hover:text-gold-light">مشاريع 360</Link>
              <Link to="/about" className="transition-colors hover:text-gold-light">عن الشركة</Link>
              <Link to="/blog" className="transition-colors hover:text-gold-light">المدونة</Link>
              <Link to="/contact" className="transition-colors hover:text-gold-light">اتصل بنا</Link>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="mb-4 text-sm font-bold gold-text">تواصل معنا</h4>
            <div className="flex flex-col gap-3 text-sm opacity-70">
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-gold" />
                <span dir="ltr">+90 212 123 45 67</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-gold" />
                <span>info@abad-realestate.com</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-gold" />
                <span>إسطنبول، تركيا</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-primary-foreground/10 pt-6 text-center text-xs opacity-50">
          © 2026 أبعاد العقارية. جميع الحقوق محفوظة.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
