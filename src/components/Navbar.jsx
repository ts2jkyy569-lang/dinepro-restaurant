import { useEffect, useState } from "react";
import { FaBars, FaTimes, FaUtensils } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";

const links = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Menu", href: "#menu" },
  { name: "Gallery", href: "#gallery" },
  { name: "Reviews", href: "#testimonials" },
  { name: "Reserve", href: "#reservation" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("#home");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      const sections = links.map((link) =>
        document.querySelector(link.href)
      );

      sections.forEach((section, index) => {
        if (!section) return;

        const top = section.offsetTop - 120;
        const bottom = top + section.offsetHeight;

        if (window.scrollY >= top && window.scrollY < bottom) {
          setActive(links[index].href);
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-black/90 backdrop-blur-xl shadow-lg"
            : "bg-black/40 backdrop-blur-lg"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">

          {/* Logo */}

          <a href="#home" className="flex items-center gap-3">

            <div className="w-12 h-12 rounded-full bg-yellow-400 flex items-center justify-center text-black">
              <FaUtensils />
            </div>

            <div>
              <h1 className="text-2xl font-bold text-white">
                Dine<span className="text-yellow-400">Pro</span>
              </h1>

              <p className="text-[10px] tracking-[4px] text-gray-400 uppercase">
                Luxury Restaurant
              </p>
            </div>

          </a>

          {/* Desktop */}

          <nav className="hidden lg:flex items-center gap-8">

            {links.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`transition duration-300 hover:text-yellow-400 ${
                  active === link.href
                    ? "text-yellow-400"
                    : "text-white"
                }`}
              >
                {link.name}
              </a>
            ))}

            <a
              href="#reservation"
              className="bg-yellow-400 text-black px-6 py-3 rounded-full font-semibold hover:scale-105 hover:bg-yellow-300 transition"
            >
              Book Table
            </a>

          </nav>

          {/* Mobile */}

          <button
            onClick={() => setOpen(true)}
            className="lg:hidden text-white text-2xl"
          >
            <FaBars />
          </button>

        </div>
      </header>

      <AnimatePresence>

        {open && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 bg-black z-[60] flex flex-col justify-center items-center gap-8"
          >

            <button
              onClick={() => setOpen(false)}
              className="absolute top-8 right-8 text-white text-3xl"
            >
              <FaTimes />
            </button>

            {links.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setOpen(false)}
                className="text-3xl text-white hover:text-yellow-400 transition"
              >
                {link.name}
              </a>
            ))}

            <a
              href="#reservation"
              onClick={() => setOpen(false)}
              className="bg-yellow-400 text-black px-8 py-4 rounded-full font-bold hover:bg-yellow-300 transition"
            >
              Reserve Now
            </a>

          </motion.div>
        )}

      </AnimatePresence>
    </>
  );
}