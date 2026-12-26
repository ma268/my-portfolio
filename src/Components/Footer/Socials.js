import React from "react";
import { FiLinkedin, FiGithub, FiInstagram, FiYoutube } from "react-icons/fi";
import { SiHashnode, SiSubstack } from "react-icons/si";

function Socials() {
  return (
    <div className="flex flex-col items-center gap-8">

      <div className="flex gap-8 text-gray-500 text-xl">
        <a
          href="https://www.linkedin.com/in/michaelasaad/" aria-label="LinkedIn"
          target="_blank"
          rel="noreferrer"
          className="hover:text-accent transition"
        >
          <FiLinkedin />
        </a>

        <a
          href="https://github.com/ma268" aria-label="GitHub"
          target="_blank"
          rel="noreferrer"
          className="hover:text-black transition"
        >
          <FiGithub />
        </a>

        <a
          href="https://michaelasaad.substack.com" aria-label="Substack"
          target="_blank"
          rel="noreferrer"
          className="hover:text-black transition"
        >
          <SiSubstack />
        </a>

        <a
          href="https://simplifyingcode.com/" aria-label="Simplifying Code blog"
          target="_blank"
          rel="noreferrer"
          className="hover:text-black transition"
        >
          <SiHashnode />
        </a>

        <a
          href="https://www.instagram.com/simplifyingcode/" aria-label="Instagram"
          target="_blank"
          rel="noreferrer"
          className="hover:text-black transition"
        >
          <FiInstagram />
        </a>

        <a
          href="https://www.youtube.com/channel/UCKMmJrwjDwGVACckoFE-D3g" aria-label="YouTube"
          target="_blank"
          rel="noreferrer"
          className="hover:text-black transition"
        >
          <FiYoutube />
        </a>
      </div>

    </div>
  );
}

export default Socials;
