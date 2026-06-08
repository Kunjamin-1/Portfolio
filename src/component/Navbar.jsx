import { motion, AnimatePresence, defaultEasing } from "motion/react";
import { useState, useEffect } from "react";
import {
  FileTextIcon,
  GithubLogoIcon,
  ListIcon,
  XIcon,
} from "@phosphor-icons/react";
import Button from "./ui/Button";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setMobileMenuOpen(false);
  };

  const navLinks = [
    {
      children: "Home",
      function: () => scrollToSection("home"),
      className: "text-sm text-gray-300 hover:text-white transition-colors",
    },
    {
      children: "Projects",
      function: () => scrollToSection("projects"),
      className: "text-sm text-gray-300 hover:text-white transition-colors",
    },
    {
      children: "Journey",
      function: () => scrollToSection("journey"),
      className: "text-sm text-gray-300 hover:text-white transition-colors",
    },
    {
      children: "Contact",
      function: () => scrollToSection("contact"),
      className: "text-sm text-gray-300 hover:text-white transition-colors",
    },
  ];

  return (
    <>
      {/* Desktop Navigation */}
      <motion.nav
        className={`hidden md:block fixed top-4 left-1/2 -translate-x-1/2 z-50 transition-all duration-300 ${
          scrolled ? "scale-95" : "scale-100"
        }`}
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex items-center gap-8 px-6 py-3 rounded-full bg-[#111827]/80 backdrop-blur-lg border border-white/10">
          <div className="flex gap-6">
            {navLinks.map((navLink) => {
              return (
                <Button
                  key={navLink.children}
                  btnFunction={navLink.function}
                  btnStyle={navLink.className}
                  children={navLink.children}
                />
              );
            })}
          </div>
          <div className="h-4 w-px bg-white/10" />
          <div className="flex items-center gap-3">
            <a
              href="https://github.com/Kunjamin-1"
              target="_blank"
              className="text-gray-300 hover:text-white transition-colors"
              aria-label="GitHub"
            >
              <GithubLogoIcon weight="bold" className="w-4.5 h-4.5" />
            </a>
            {/* <a
                href="#"
                className="text-gray-300 hover:text-white transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a> */}
            <a
              href="../assets/Kunj-Amin-internship.pdf"
              download={"Kunj-Amin-internship.pdf"}
              className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#8B5CF6] hover:bg-[#7C3AED] transition-colors text-sm text-white"
            >
              <FileTextIcon weight="bold" className="w-4 h-4" />
              Resume
            </a>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Navigation */}
      <motion.nav
        className="md:hidden fixed top-4 right-4 z-50"
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="p-3 rounded-full bg-[#111827]/80 backdrop-blur-lg border border-white/10 text-white hover:bg-[#1F2937]/80 transition-colors"
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? (
            <XIcon weight="bold" className="w-5 h-5" />
          ) : (
            <ListIcon weight="bold" className="w-5 h-5" />
          )}
        </button>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden fixed inset-0 z-40 bg-[#050816]/95 backdrop-blur-lg"
            onClick={() => setMobileMenuOpen(false)}
          >
            <motion.div
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="flex flex-col items-center justify-center min-h-screen gap-8 px-6"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex flex-col items-center gap-6 w-full max-w-sm">
                {navLinks.map((link, index) => (
                  <motion.button
                    key={link.children}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    onClick={link?.function}
                    className="text-2xl text-gray-300 hover:text-white transition-colors w-full text-center py-3"
                  >
                    {link.children}
                  </motion.button>
                ))}
              </div>

              <div className="h-px w-24 bg-white/10" />

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="flex items-center gap-6"
              >
                <a
                  href="https://github.com/Kunjamin-1"
                  target="_blank"
                  className="text-gray-300 hover:text-white transition-colors"
                  aria-label="GitHub"
                >
                  <GithubLogoIcon className="w-6 h-6" />
                </a>
                {/* <a
                    href="#"
                    className="text-gray-300 hover:text-white transition-colors"
                    aria-label="LinkedIn"
                  >
                    <Linkedin className="w-6 h-6" />
                  </a> */}
                <a
                  href="../assets/Kunj-Amin-internship.pdf"
                  download={"Kunj-Amin-internship.pdf"}
                  className="flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#8B5CF6] hover:bg-[#7C3AED] transition-colors text-white"
                >
                  <FileTextIcon className="w-4 h-4" />
                  Resume
                </a>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
