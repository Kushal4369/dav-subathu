import { motion, useReducedMotion } from "framer-motion";
import { FaFacebook, FaWhatsapp } from "react-icons/fa";
import { FaYoutube } from "react-icons/fa6";

const socialLinks = [
  {
    id: "facebook",
    label: "Visit D.A.V. Subathu on Facebook",
    icon: <FaFacebook className="w-4 h-4" />,
    url: "https://www.facebook.com/share/1HgF1Wd8VF/",
    hoverClass: "hover:bg-blue-600",
  },
  {
    id: "whatsapp",
    label: "Message D.A.V. Subathu on WhatsApp",
    icon: <FaWhatsapp className="w-4 h-4" />,
    url: "https://wa.me/919317427672?text=Hello%2C%20I%20am%20interested%20in%20admissions%20at%20D.A.V.%20Subathu.",
    hoverClass: "hover:bg-emerald-600",
  },
  {
    id: "youtube",
    label: "Watch D.A.V. Subathu on YouTube",
    icon: <FaYoutube className="w-4 h-4" />,
    url: "https://youtube.com/@devbhoomiadarshvidyalaya",
    hoverClass: "hover:bg-red-600",
  },
];

const FloatingSidebar = () => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.aside
      aria-label="Quick social links"
      className="hidden sm:flex fixed right-0 top-1/3 flex-col gap-1.5 p-1.5 bg-slate-900/90 backdrop-blur-md border border-r-0 border-white/15 rounded-l-2xl shadow-lg z-30"
      initial={prefersReducedMotion ? false : { x: 16, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
    >
      {socialLinks.map((item) => (
        <a
          key={item.id}
          href={item.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={item.label}
          title={item.label}
          className={`btn-press flex items-center justify-center w-9 h-9 text-white rounded-xl transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 ${item.hoverClass}`}
        >
          {item.icon}
        </a>
      ))}
    </motion.aside>
  );
};

export default FloatingSidebar;
