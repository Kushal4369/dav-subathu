import React from "react";
import Link from "next/link";
import { FaFacebookF } from "react-icons/fa";
import { FaWhatsapp, FaYoutube } from "react-icons/fa6";
import { MapPin, Phone, Mail } from "lucide-react";

const SchoolFooter = () => {
  return (
    <footer className="relative w-full text-white overflow-hidden bg-slate-950">
      {/* Authentic Campus Background Image */}
      <div className="absolute inset-0">
        <img
          src="/DAV_School.jpg"
          alt=""
          aria-hidden="true"
          className="w-full h-full object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/85 via-slate-900/80 to-slate-950/95" />
      </div>

      {/* Foreground Content */}
      <div className="relative z-10 container mx-auto flex flex-col justify-center items-center text-center px-4 py-14 md:py-16">
        <p className="text-xs font-semibold uppercase tracking-wider text-amber-300 mb-2">
          CBSE Affiliation No. 630374 · Est. 2023
        </p>

        <h2 className="text-2xl md:text-4xl font-bold tracking-tight mb-3">
          Shaping Bright Futures at D.A.V. Subathu
        </h2>
        <p className="max-w-2xl text-sm md:text-base text-slate-200 mb-6 leading-relaxed">
          Devbhoomi Adarsh Vidyalaya empowers students with strong academics,
          Vedic values, discipline, and practical life skills in Subathu,
          Distt. Solan (H.P.).
        </p>

        {/* Contact Details Row */}
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs md:text-sm text-slate-300 mb-7">
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="w-4 h-4 text-amber-400 shrink-0" />
            Vill. Kalyan (Near Kainchi Mod), P.O. Subathu, Solan, HP-173206
          </span>
          <a
            href="tel:+919317427672"
            className="inline-flex items-center gap-1.5 hover:text-amber-300 transition-colors"
          >
            <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
            01792-292310 / +91 93174-27672
          </a>
          <a
            href="mailto:davsubathu@gmail.com"
            className="inline-flex items-center gap-1.5 hover:text-amber-300 transition-colors"
          >
            <Mail className="w-4 h-4 text-blue-400 shrink-0" />
            davsubathu@gmail.com
          </a>
        </div>

        {/* Contact Us Link Button */}
        <Link
          href="/contact"
          className="btn-press inline-flex items-center justify-center rounded-full bg-amber-400 hover:bg-amber-300 text-slate-950 font-semibold py-2.5 px-7 shadow-md mb-6 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          Contact School
        </Link>

        {/* Quick Policy & Info Links */}
        <nav
          aria-label="Footer links"
          className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs sm:text-sm text-slate-300 mb-6"
        >
          <Link href="/admissions" className="hover:text-amber-300 transition-colors">
            Admissions
          </Link>
          <Link href="/code-of-conduct" className="hover:text-amber-300 transition-colors">
            Code of Conduct &amp; Anti-Tobacco
          </Link>
          <Link href="/mandatory-disclosure" className="hover:text-amber-300 transition-colors">
            Mandatory Disclosure
          </Link>
          <Link href="/vacancies-page" className="hover:text-amber-300 transition-colors">
            Vacancies
          </Link>
        </nav>

        {/* Social Media Icons */}
        <div className="flex items-center space-x-5">
          <a
            href="https://www.facebook.com/share/1HgF1Wd8VF/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook"
            className="btn-press p-2.5 rounded-full bg-white/10 hover:bg-blue-600 text-white transition-colors"
          >
            <FaFacebookF size={18} />
          </a>
          <a
            href="https://wa.me/919317427672?text=Hello%2C%20I%20am%20interested%20in%20admissions%20at%20D.A.V.%20Subathu."
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp"
            className="btn-press p-2.5 rounded-full bg-white/10 hover:bg-emerald-600 text-white transition-colors"
          >
            <FaWhatsapp size={18} />
          </a>
          <a
            href="https://youtube.com/@devbhoomiadarshvidyalaya"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="YouTube"
            className="btn-press p-2.5 rounded-full bg-white/10 hover:bg-red-600 text-white transition-colors"
          >
            <FaYoutube size={18} />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default SchoolFooter;
