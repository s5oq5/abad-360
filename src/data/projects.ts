import project1 from "@/assets/project-1.jpg";
import project2 from "@/assets/project-2.jpg";
import project3 from "@/assets/project-3.jpg";
import project4 from "@/assets/project-4.jpg";
import project5 from "@/assets/project-5.jpg";
import project6 from "@/assets/project-6.jpg";

export interface Project {
  id: string;
  title: string;
  location: string;
  city: string;
  type: string;
  status: string;
  image: string;
  area: string;
  price: string;
  rooms: string;
  description: string;
}

export const projects: Project[] = [
  {
    id: "1",
    title: "مشروع أبراج الأفق",
    location: "إسطنبول - بيليك دوزو",
    city: "إسطنبول",
    type: "سكني",
    status: "جاهز للسكن",
    image: project1,
    area: "120 - 250 م²",
    price: "من 185,000 $",
    rooms: "2+1 / 3+1 / 4+1",
    description: "مشروع سكني فاخر يتميز بإطلالات بانورامية على بحر مرمرة، يضم مرافق متكاملة تشمل مسابح ومراكز لياقة وحدائق خضراء.",
  },
  {
    id: "2",
    title: "فلل البوسفور الذهبية",
    location: "إسطنبول - ساريير",
    city: "إسطنبول",
    type: "فلل",
    status: "قيد الإنشاء",
    image: project2,
    area: "300 - 500 م²",
    price: "من 750,000 $",
    rooms: "4+1 / 5+2",
    description: "فلل فاخرة بتصميم عصري مع حدائق خاصة ومسابح، تقع في أرقى أحياء إسطنبول مع إطلالة على مضيق البوسفور.",
  },
  {
    id: "3",
    title: "برج الياقوت البحري",
    location: "طرابزون - يومرا",
    city: "طرابزون",
    type: "سكني",
    status: "جاهز للسكن",
    image: project3,
    area: "90 - 200 م²",
    price: "من 95,000 $",
    rooms: "1+1 / 2+1 / 3+1",
    description: "برج سكني أنيق يطل على البحر الأسود مباشرة، يوفر حياة هادئة ومرافق عصرية في قلب طرابزون.",
  },
  {
    id: "4",
    title: "مجمع حدائق الأناضول",
    location: "أنطاليا - كونيالتي",
    city: "أنطاليا",
    type: "سكني",
    status: "قيد الإنشاء",
    image: project4,
    area: "80 - 180 م²",
    price: "من 120,000 $",
    rooms: "1+1 / 2+1 / 3+1",
    description: "مجمع سكني متكامل محاط بالحدائق الخضراء، قريب من شاطئ كونيالتي الشهير ومركز المدينة.",
  },
  {
    id: "5",
    title: "أبراج النخبة السكنية",
    location: "إسطنبول - باشاك شهير",
    city: "إسطنبول",
    type: "تجاري",
    status: "جاهز للسكن",
    image: project5,
    area: "60 - 150 م²",
    price: "من 145,000 $",
    rooms: "1+1 / 2+1",
    description: "مشروع متعدد الاستخدامات في قلب باشاك شهير، يجمع بين الوحدات السكنية والمكاتب التجارية.",
  },
  {
    id: "6",
    title: "مساكن الريفييرا",
    location: "بورصة - مودانيا",
    city: "بورصة",
    type: "فلل",
    status: "قيد الإنشاء",
    image: project6,
    area: "200 - 400 م²",
    price: "من 320,000 $",
    rooms: "3+1 / 4+2",
    description: "مساكن فاخرة على ساحل بحر مرمرة في مودانيا، تجمع بين الهدوء والرفاهية مع إطلالات بحرية خلابة.",
  },
];

export const cities = ["الكل", "إسطنبول", "طرابزون", "أنطاليا", "بورصة"];
export const types = ["الكل", "سكني", "فلل", "تجاري"];
export const statuses = ["الكل", "جاهز للسكن", "قيد الإنشاء"];
