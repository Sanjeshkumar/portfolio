"use client";

import { Socials } from "@/constants";
import Image from "next/image";
import React, { useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="w-full h-[65px] fixed top-0 shadow-lg shadow-[#2A0E61]/50 bg-[#03001417] backdrop-blur-md z-50 px-4 sm:px-6 md:px-10">
      <div className="max-w-[1280px] m-auto w-full h-full flex items-center justify-between px-2">
        
       
        <a href="#about-me" className="flex items-center gap-2">
          <Image
            src="/Mainlogo.png"
            alt="logo"
            width={50}
            height={50}
            className="cursor-pointer hover:animate-slowspin"
          />
          <span className="font-bold text-sm sm:text-base md:text-lg text-gray-300 hidden sm:block text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500">
            Sanjesh Kumar Narepalem
          </span>
        </a>

        <div className="hidden md:flex items-center justify-between border border-[#7042f861] bg-[#0300145e] px-5 py-2 rounded-full text-sm text-gray-200 gap-6">
          <a href="#about-me" className="cursor-pointer hover:text-white">About me</a>
          <a href="#skills" className="cursor-pointer hover:text-white">Skills</a>
          <a href="#projects" className="cursor-pointer hover:text-white">Projects</a>
        </div>

   
        <div className="md:hidden">
          <button onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <FiX size={24} color="white" /> : <FiMenu size={24} color="white" />}
          </button>
        </div>

     
        <div className="hidden sm:flex flex-row gap-3">
          {Socials.map((social) => (
            <a key={social.name} href={social.link} target="_blank" rel="noopener noreferrer">
              <Image
                src={social.src}
                alt={social.name}
                width={22}
                height={22}
                className="rounded-full"
              />
            </a>
          ))}
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {menuOpen && (
        <div className="md:hidden absolute top-[65px] left-0 w-full bg-[#030014ef] backdrop-blur-sm text-gray-200 flex flex-col items-center gap-4 py-4 z-40">
          <a href="#about-me" onClick={() => setMenuOpen(false)}>About me</a>
          <a href="#skills" onClick={() => setMenuOpen(false)}>Skills</a>
          <a href="#projects" onClick={() => setMenuOpen(false)}>Projects</a>
        </div>
      )}
    </div>
  );
};

export default Navbar;
