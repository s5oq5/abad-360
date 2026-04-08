import { Phone, Mail } from "lucide-react";

const TopBar = () => {
  return (
    <div className="navy-gradient py-2 text-primary-foreground">
      <div className="container mx-auto flex items-center justify-between px-4 text-sm">
        <div className="flex items-center gap-6">
          <a href="tel:+902121234567" className="flex items-center gap-2 transition-colors hover:text-gold">
            <Phone className="h-3.5 w-3.5" />
            <span dir="ltr">+90 212 123 45 67</span>
          </a>
          <a href="mailto:info@abad.com" className="hidden items-center gap-2 transition-colors hover:text-gold sm:flex">
            <Mail className="h-3.5 w-3.5" />
            <span>info@abad-realestate.com</span>
          </a>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-3">
            {["فيسبوك", "إنستغرام", "يوتيوب"].map((name) => (
              <a key={name} href="#" className="transition-colors hover:text-gold text-xs opacity-80 hover:opacity-100">
                {name}
              </a>
            ))}
          </div>
          <div className="mr-4 border-r border-primary-foreground/20 pr-4">
            <select className="bg-transparent text-xs outline-none cursor-pointer" defaultValue="ar">
              <option value="ar" className="text-foreground">العربية</option>
              <option value="en" className="text-foreground">English</option>
              <option value="tr" className="text-foreground">Türkçe</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TopBar;
