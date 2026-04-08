import { MessageCircle } from "lucide-react";

const WhatsAppButton = () => {
  return (
    <a
      href="https://wa.me/902121234567"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 left-6 z-50 flex h-14 w-14 items-center justify-center rounded-full shadow-lg transition-transform hover:scale-110"
      style={{ backgroundColor: "#25D366" }}
      aria-label="تواصل عبر واتساب"
    >
      <MessageCircle className="h-7 w-7 text-accent-foreground" />
    </a>
  );
};

export default WhatsAppButton;
