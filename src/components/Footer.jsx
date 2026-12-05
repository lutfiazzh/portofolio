import Icon from "./Icon";
import { navLinks, socialLinks } from "../data";

const Footer = () => {
  return (
    <footer className="mt-32 p-4 flex md:flex-row flex-col gap-6 md:gap-0 justify-between items-center">
      <p className="text-2xl font-bold">Portfolio</p>
      <div className="flex gap-7">
        {navLinks
          .filter((link) => link.href !== "#kontak")
          .map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
      </div>
      <div className="flex items-center gap-3">
        {socialLinks.map((social) => (
          <a key={social.icon} href={social.href} target="_blank" rel="noopener noreferrer" aria-label={social.label}>
            <Icon name={social.icon} className="w-8 h-8" />
          </a>
        ))}
      </div>
    </footer>
  );
};

export default Footer;
