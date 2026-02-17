import React from "react";
import { motion } from "framer-motion";
import {
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  Mail,
  Phone,
  MapPin,
  ArrowRight,
} from "lucide-react";
import { Link } from "react-router";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = [
    {
      title: "Company",
      links: [
        { name: "About Us", path: "/about" },
        { name: "Our Team", path: "/" },
        { name: "Careers", path: "/" },
        { name: "Contact", path: "/" },
      ],
    },
    {
      title: "Resources",
      links: [
        { name: "Trading Guide", path: "/" },
        { name: "Market News", path: "/" },
        { name: "Help Center", path: "/" },
        { name: "Privacy Policy", path: "/" },
      ],
    },
  ];

  const socialIcons = [
    { Icon: Facebook, link: "#" },
    { Icon: Twitter, link: "#" },
    { Icon: Instagram, link: "#" },
    { Icon: Linkedin, link: "#" },
  ];

  return (
    <footer className="bg-[#010a2a] border-t border-white/10 pt-16 pb-8 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[200px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand Section */}
          <div className="space-y-6">
            <Link
              to="/"
              className="text-2xl font-black text-white italic tracking-tighter"
            >
              ZENITH<span className="text-primary font-black">X</span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
              ZenithX is the world's most secure and fast crypto trading
              platform. Start your journey with us today.
            </p>
            <div className="flex gap-4">
              {socialIcons.map(({ Icon, link }, index) => (
                <motion.a
                  key={index}
                  href={link}
                  whileHover={{ y: -3, color: "#FEAB25" }}
                  className="w-10 h-10 rounded-full bg-white/[0.03] border border-white/10 flex items-center justify-center text-gray-400 transition-colors"
                >
                  <Icon size={18} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Dynamic Links */}
          {footerLinks.map((section, idx) => (
            <div key={idx}>
              <h4 className="text-white font-bold mb-6">{section.title}</h4>
              <ul className="space-y-4">
                {section.links.map((link, linkIdx) => (
                  <li key={linkIdx}>
                    <Link
                      to={link.path}
                      className="text-gray-400 hover:text-primary text-sm transition-colors flex items-center group"
                    >
                      <ArrowRight
                        size={12}
                        className="mr-2 opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all"
                      />
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contact & Newsletter */}
          <div>
            <h4 className="text-white font-bold mb-6">Contact Us</h4>
            <div className="space-y-4 mb-6">
              <div className="flex items-start gap-3 text-sm text-gray-400">
                <MapPin size={18} className="text-primary shrink-0" />
                <span>Level 4, Zenith Tower, Dhaka, Bangladesh</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-400">
                <Mail size={18} className="text-primary shrink-0" />
                <span>support@zenithx.com</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-400">
                <Phone size={18} className="text-primary shrink-0" />
                <span>+880 1234 567890</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-center">
          <p className="text-gray-500 text-xs">
            © {currentYear}{" "}
            <span className="text-gray-400 font-semibold">
              ZenithX Global Ltd.
            </span>{" "}
            All rights reserved.
          </p>
          <div className="flex gap-6 text-xs text-gray-500">
            <Link to="/terms" className="hover:text-white transition-colors">
              Terms of Service
            </Link>
            <Link to="/cookies" className="hover:text-white transition-colors">
              Cookies Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
