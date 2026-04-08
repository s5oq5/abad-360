import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X, Search, User, Heart, Globe, ChevronDown } from "lucide-react";
import Logo from "@/components/Logo";
import { motion, AnimatePresence } from "framer-motion";

const navItems = [
  { label: "العقارات", path: "/", hasDropdown: true },
  { label: "آخر العروض", path: "#" },
  { label: "فرص استثمارية", path: "#" },
  { label: "اكتشف أبعاد", path: "/about", hasDropdown: true },
  { label: "قناة أبعاد", path: "#", hasDropdown: true },
  { label: "المدونة", path: "/blog", hasDropdown: true },
  { label: "تواصل معنا", path: "/contact" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Top utility bar */}
      <div className="border-b border-border bg-card">
        <div className="container mx-auto flex items-center justify-between px-4 py-2 text-xs text-muted-foreground">
          <div className="flex items-center gap-4">
            <span className="cursor-pointer hover:text-foreground">تحقق من مستشار</span>
            <span className="cursor-pointer hover:text-foreground">العملة (USD)</span>
            <span className="cursor-pointer hover:text-foreground flex items-center gap-1">
              وحدة (متر مربع)
              <ChevronDown className="h-3 w-3" />
            </span>
          </div>
          <div className="flex items-center gap-3">
            <button className="flex items-center gap-1 rounded-full border border-accent px-3 py-1 text-accent text-xs hover:bg-accent/5 transition-colors">
              <span>+</span>
              إضافة عقار
            </button>
            <Heart className="h-4 w-4 cursor-pointer hover:text-accent transition-colors" />
            <User className="h-4 w-4 cursor-pointer hover:text-accent transition-colors" />
          </div>
        </div>
      </div>

      {/* Main Nav */}
      <nav className="sticky top-0 z-50 border-b border-border bg-card shadow-sm">
        <div className="container mx-auto flex items-center justify-between px-4 py-3">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <Logo />
          </Link>

          {/* Desktop Nav */}
          <div className="hidden items-center gap-0 lg:flex">
            {navItems.map((item) => (
              <Link
                key={item.label}
                to={item.path}
                className="flex items-center gap-1 px-3 py-2 text-sm font-medium text-foreground/80 transition-colors hover:text-accent"
              >
                {item.hasDropdown && <ChevronDown className="h-3 w-3" />}
                {item.label}
              </Link>
            ))}
          </div>

          {/* Right side */}
          <div className="flex items-center gap-3">
            <div className="hidden items-center gap-2 sm:flex">
              <button className="flex items-center gap-1 text-sm text-foreground/70 hover:text-foreground">
                <Globe className="h-4 w-4" />
                AR
              </button>
            </div>
            <button className="rounded-full p-2 hover:bg-muted transition-colors">
              <Search className="h-5 w-5 text-foreground/70" />
            </button>
            <button className="lg:hidden text-foreground" onClick={() => setOpen(!open)}>
              {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden border-t border-border lg:hidden"
            >
              <div className="flex flex-col gap-1 p-4">
                {navItems.map((item) => (
                  <Link
                    key={item.label}
                    to={item.path}
                    onClick={() => setOpen(false)}
                    className="rounded-md px-4 py-3 text-sm font-medium transition-colors hover:bg-muted"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </>
  );
};

export default Navbar;
