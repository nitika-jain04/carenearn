import React from "react";
import { Link } from "react-router-dom";
import { FaTwitter, FaYoutube, FaFacebook, FaLinkedinIn } from "react-icons/fa6";
import { RiInstagramFill } from "react-icons/ri";
import { FiPhone, FiMail, FiMapPin, FiArrowUpRight, FiHeart } from "react-icons/fi";

const exploreLinks = [
  { label: "Home", to: "/" },
  { label: "About Us", to: "/about-us" },
  { label: "For Everyone", to: "/for-everyone" },
  { label: "Contact Us", to: "/contact-us" },
];

const serviceLinks = [
  { label: "Find Care", to: "/find-care" },
  { label: "Find Opportunities", to: "/find-job" },
  { label: "Join CareNearn", to: "/register" },
];

const socialLinks = [
  // { icon: FaLinkedinIn, label: "LinkedIn", href: "#" },
  { icon: RiInstagramFill, label: "Instagram", href: "https://www.instagram.com/carenearn/" },
  // { icon: FaTwitter, label: "Twitter", href: "#" },
  { icon: FaFacebook, label: "Facebook", href: "https://www.facebook.com/carenearn/" },
  // { icon: FaYoutube, label: "YouTube", href: "#" },
];

const Footer = () => {
  return (
    <footer className="mt-16 bg-gradient-to-b from-[#FAF7F5] to-rose-50/60 border-t border-rose-100 text-slate-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-14 pt-12 pb-8">
        {/* Main Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand Column */}
          <div className="sm:col-span-2 lg:col-span-4 flex flex-col gap-4">
            <Link to="/" className="inline-flex items-center w-fit">
              <img
                src="/logo-navbar.png"
                alt="CareNearn Logo"
                className="h-12 w-auto object-contain"
              />
            </Link>

            <p className="text-sm text-slate-600 leading-relaxed max-w-sm">
              Connecting families with trusted, local people for childcare,
              senior companionship, learning support, and meaningful everyday
              care.
            </p>

            <p className="font-serif-display italic text-sm font-semibold text-[#E8436E]">
              “Care that connects, Work that matters.”
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-2.5 pt-1">
              {socialLinks.map(({ icon: Icon, label, href }) => {
                const isExternal = href.startsWith("http");
                return (
                  <a
                    key={label}
                    href={href}
                    target={isExternal ? "_blank" : undefined}
                    rel={isExternal ? "noopener noreferrer" : undefined}
                    aria-label={label}
                    className="w-9 h-9 rounded-full bg-white border border-rose-100 text-slate-600 flex items-center justify-center shadow-2xs hover:bg-rose-500 hover:text-white hover:border-rose-500 hover:-translate-y-0.5 transition-all duration-200"
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Explore Links */}
          <div className="lg:col-span-2 flex flex-col gap-3">
            <h3 className="text-xs font-extrabold tracking-[0.18em] uppercase text-[#112540]">
              Explore
            </h3>
            <ul className="flex flex-col gap-2.5">
              {exploreLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="group inline-flex items-center gap-1 text-sm text-slate-600 hover:text-rose-500 transition-colors"
                  >
                    <span>{link.label}</span>
                    <FiArrowUpRight className="w-3.5 h-3.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Get Started Links */}
          <div className="lg:col-span-3 flex flex-col gap-3">
            <h3 className="text-xs font-extrabold tracking-[0.18em] uppercase text-[#112540]">
              Get Started
            </h3>
            <ul className="flex flex-col gap-2.5">
              {serviceLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="group inline-flex items-center gap-1 text-sm text-slate-600 hover:text-rose-500 transition-colors"
                  >
                    <span>{link.label}</span>
                    <FiArrowUpRight className="w-3.5 h-3.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-3 flex flex-col gap-3">
            <h3 className="text-xs font-extrabold tracking-[0.18em] uppercase text-[#112540]">
              Contact
            </h3>
            <ul className="flex flex-col gap-3 text-sm text-slate-600">
              <li>
                <a
                  href="tel:+919818559427"
                  className="inline-flex items-center gap-2.5 hover:text-rose-500 transition-colors"
                >
                  <span className="w-8 h-8 rounded-full bg-rose-100/70 text-rose-500 flex items-center justify-center shrink-0">
                    <FiPhone className="w-3.5 h-3.5" />
                  </span>
                  <span>+91 9818559427</span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:carenearn1@gmail.com"
                  className="inline-flex items-center gap-2.5 hover:text-rose-500 transition-colors"
                >
                  <span className="w-8 h-8 rounded-full bg-rose-100/70 text-rose-500 flex items-center justify-center shrink-0">
                    <FiMail className="w-3.5 h-3.5" />
                  </span>
                  <span>carenearn1@gmail.com</span>
                </a>
              </li>
              <li className="inline-flex items-start gap-2.5">
                <span className="w-8 h-8 rounded-full bg-rose-100/70 text-rose-500 flex items-center justify-center shrink-0">
                  <FiMapPin className="w-3.5 h-3.5" />
                </span>
                <span className="pt-1">1502, TOWER 1 UNITECH VERVE; GREATER NOIDA Pradesh, India</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-10 pt-6 border-t border-rose-200/60 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <p>
            &copy; {new Date().getFullYear()} CareNearn India Pvt. Ltd. All
            rights reserved.
          </p>
          <p className="inline-flex items-center gap-1.5 text-slate-500">
            <span>Made with</span>
            <FiHeart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
            <span>for families &amp; caregivers</span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
