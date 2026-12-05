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
    <nav
      className={`navbar sticky top-0 z-40 flex flex-col sm:flex-row items-center justify-between gap-3 px-4 rounded-b-2xl transition-all
      ${scrolled ? "py-3 bg-zinc-800/80 backdrop-blur-md shadow-lg" : "py-7"}`}
    >
      <p className="text-2xl sm:text-3xl font-bold">Portfolio</p>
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
  );
};

export default Navbar;
