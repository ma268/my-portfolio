import React from "react";
import { FiLinkedin, FiGithub, FiInstagram, FiYoutube } from "react-icons/fi";
// import { RiStackOverflowLine } from "react-icons/ri";
import { SiHashnode, SiSubstack } from "react-icons/si";

function HeaderSocials() {
  return (
    <div
      className="flex flex-col gap-5 align-middle justify-center absolute left-12 invisible lg:visible"
      id="header-socials"
    >
      <a
        href="https://www.linkedin.com/in/michaelasaad/" aria-label="LinkedIn"
        target="_blank"
        rel="noreferrer"
      >
        <FiLinkedin />
      </a>
      <a href="https://github.com/ma268" aria-label="GitHub" target="_blank" rel="noreferrer">
        <FiGithub />
      </a>
      <a
        href="https://michaelasaad.substack.com" aria-label="Substack"
        target="_blank"
        rel="noreferrer"
      >
        <SiSubstack />
      </a>
      <a href="https://simplifyingcode.com/" aria-label="Simplifying Code blog" target="_blank" rel="noreferrer">
        <SiHashnode />
      </a>
      <a
        href="https://www.instagram.com/simplifyingcode/" aria-label="Instagram"
        target="_blank"
        rel="noreferrer"
      >
        <FiInstagram />
      </a>
      {/* <a
        href="https://stackoverflow.com/users/2921450/ma268?tab=profile" aria-label="Stack Overflow"
        target="_blank"
        rel="noreferrer"
      >
        <RiStackOverflowLine />
      </a> */}
      <a
        href="https://www.youtube.com/channel/UCKMmJrwjDwGVACckoFE-D3g" aria-label="YouTube"
        target="_blank"
        rel="noreferrer"
      >
        <FiYoutube />
      </a>
    </div>
  );
}

export default HeaderSocials;
