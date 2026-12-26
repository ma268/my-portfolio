import React from "react";
import Logo from "../Navbar/Logo";
import Socials from "./Socials";

const Footer = () => {
  return (
    <footer className="border-t border-gray-200 mt-40">
      <div className="max-w-6xl mx-auto px-6 py-16 flex flex-col items-center gap-8">

        <Logo />

        <Socials />

        <div className="flex gap-6 text-sm text-gray-500">
          <a href="#about" className="hover:text-black transition">
            About
          </a>
          <a href="#contact" className="hover:text-black transition">
            Contact
          </a>
          <a href="/legal/#privacy" className="hover:text-black transition">
            Privacy
          </a>
          <a href="/legal/#terms" className="hover:text-black transition">
            Terms
          </a>
        </div>

        <p className="text-sm text-gray-500">
          © {new Date().getFullYear()} Michael Asaad
        </p>

      </div>
    </footer>
  );
};

export default Footer;
