import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Menu, X } from "lucide-react";

const navItems = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Admissions", path: "/admissions" },
  { name: "Events Gallery", path: "/events-gallery" },
  { name: "Infrastructure", path: "/infrastructure" },
  { name: "Code of Conduct", path: "/code-of-conduct" },
  { name: "Contact", path: "/contact" },
  { name: "Vacancies", path: "/vacancies-page" },
  { name: "Mandatory Disclosure", path: "/mandatory-disclosure" },
];

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const router = useRouter();
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [router.pathname]);

  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setIsMobileMenuOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isMobileMenuOpen]);

  return (
    <header
      className="sticky top-0 z-40 bg-blue-700/95 backdrop-blur-md text-white border-b border-blue-800/40 shadow-sm"
      style={{ paddingTop: "env(safe-area-inset-top)" }}
    >
      <nav
        aria-label="Primary navigation"
        className="container mx-auto flex items-center justify-between px-4 py-2"
      >
        <Link
          href="/"
          className="flex items-center gap-3 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
        >
          <Image
            src="/logo.jpg"
            alt="D.A.V. Subathu emblem"
            width={52}
            height={52}
            className="h-12 w-12 rounded-full object-cover border-2 border-white/25 bg-white shrink-0"
            priority
          />
          <div className="leading-tight">
            <span className="block text-sm sm:text-base font-bold tracking-tight text-white whitespace-nowrap">
              D.A.V. Subathu
            </span>
            <span className="hidden sm:block lg:hidden xl:block text-[11px] font-medium text-blue-100/90 whitespace-nowrap">
              CBSE Affiliation No. 630374
            </span>
          </div>
        </Link>

        {/* Mobile Menu Button */}
        <button
          type="button"
          className="btn-press lg:hidden inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/10 px-3 py-2 text-sm font-semibold text-white hover:bg-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
          onClick={() => setIsMobileMenuOpen((prev) => !prev)}
          aria-expanded={isMobileMenuOpen}
          aria-controls="mobile-nav-menu"
          aria-label={isMobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
        >
          {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          <span>{isMobileMenuOpen ? "Close" : "Menu"}</span>
        </button>

        {/* Desktop Navigation */}
        <ul className="hidden lg:flex items-center gap-0.5 xl:gap-1.5 text-[13px] xl:text-sm font-medium">
          {navItems.map((item) => {
            const isActive = router.pathname === item.path;
            return (
              <li key={item.path}>
                <Link
                  href={item.path}
                  aria-current={isActive ? "page" : undefined}
                  className={`btn-press relative inline-flex items-center whitespace-nowrap rounded-lg px-2 xl:px-2.5 py-1.5 transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 ${
                    isActive
                      ? "bg-white text-blue-800 font-semibold shadow-sm"
                      : "text-white/95 hover:bg-white/15 hover:text-white"
                  }`}
                >
                  {item.name}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Mobile Navigation */}
      <AnimatePresence initial={false}>
        {isMobileMenuOpen && (
          <motion.div
            id="mobile-nav-menu"
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
            transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}
            className="lg:hidden border-t border-blue-600/60 bg-blue-800/95 backdrop-blur-md"
          >
            <ul className="container mx-auto flex flex-col gap-1.5 px-4 py-3 text-base font-medium">
              {navItems.map((item) => {
                const isActive = router.pathname === item.path;
                return (
                  <li key={item.path}>
                    <Link
                      href={item.path}
                      aria-current={isActive ? "page" : undefined}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className={`btn-press block w-full rounded-lg px-4 py-2.5 transition-colors duration-150 ${
                        isActive
                          ? "bg-white text-blue-900 font-semibold"
                          : "text-white hover:bg-white/15"
                      }`}
                    >
                      {item.name}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
