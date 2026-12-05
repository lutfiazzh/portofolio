import { useState, useEffect } from "react";
import { navLinks } from "../data";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* Not sticky: scrolls away with the page */}
      <p className="text-3xl font-bold text-center pt-4 sm:pt-0 sm:absolute sm:left-4 sm:top-3">Portfolio</p>
      <nav
        className={`navbar sticky top-0 z-40 flex justify-center sm:justify-end px-4 py-4 rounded-b-2xl transition-colors
        ${scrolled ? "bg-zinc-800/80 backdrop-blur-md shadow-lg" : ""}`}
      >
        <ul className="menu flex items-center sm:gap-10 gap-5">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="sm:text-lg text-base font-medium hover:text-violet-400">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
};

export default Navbar;
