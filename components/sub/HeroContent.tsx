"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  slideInFromLeft,
  slideInFromRight,
  slideInFromTop,
} from "@/utils/motion";
import { SparklesIcon } from "@heroicons/react/24/solid";
import Image from "next/image";
import Sanju from '../../public/Sanjeshsanju.jpg'
import Whatsapp from '../../public/Whatsapp.png'
import Sanju1 from '../../public/sanju1.jpg'
import { EyeIcon, ArrowDownTrayIcon } from '@heroicons/react/24/outline';





const HeroContent = () => {
const waLink = 'https://wa.me/7093702471';

  return (
   
    <motion.div
  initial="hidden"
  animate="visible"
  className="flex flex-col md:flex-row items-center justify-center px-4 md:px-20 mt-16 md:mt-40 w-full z-[20]"
>
  <div className="h-full w-full max-w-full md:max-w-[600px] flex flex-col gap-5 justify-center m-auto text-start">
    

<div className="flex flex-col md:flex-row items-center justify-center gap-6 mt-46 md:mt-0 
 ">


  <div className="relative  mt-6 ">
    <div
      className="w-[150px] h-[150px] rounded-full border-4 border-white overflow-hidden shadow-[0_0_10px_10px_#7f00ff,0_0_60px_30px_#000000,0_0_0_4px_#fff_inset] animate-float"
    >
      <Image
        src={Sanju1}
        alt="Cosmic"
        className="w-full h-full object-cover rounded-full"
        style={{ pointerEvents: 'none' }}
      />
    </div>
  </div>
</div>


    <motion.div
      variants={slideInFromLeft(0.5)}
      className="flex flex-col gap-6 mt-4 sm:mt-6 text-2xl sm:text-3xl md:text-5xl font-bold text-white max-w-full md:max-w-[600px]"
    >
      <span>
        Hello! I am
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500 sm-from-purple-900 to-cyan-900
">
          {" "}Sanjesh Kumar {" "}
        </span>
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-sky-400 sm-from-purple-900 to-sky-900">
         Narepalem
         </span>
      </span>
    </motion.div>

    <motion.p
      variants={slideInFromLeft(0.8)}
      className="text-base sm:text-lg text-gray-400 my-4 sm:my-5 max-w-full md:max-w-[600px]"
    >
     I&apos;m a Full Stack Developer with 2 years of experience in building responsive web apps using React, 
         Node.js, and MongoDB. Skilled in data analysis with Power BI and SQL, and experienced in ServiceNow administration
           and Linux system management. I deliver end-to-end solutions with a blend of development,
         analytics, and system expertise.
    </motion.p>

   
  </div>
  
  <div className="flex flex-col sm:items-center lg:items-end  justify-center gap-6 ">
  <motion.div
    variants={slideInFromTop}
    className="Welcome-box py-2 px-3 border border-[#7042f88b] opacity-90 flex items-center"
  >
    <SparklesIcon className="text-[#b49bff] mr-2 h-5 w-5" />
    <h1 className="Welcome-text text-base sm:text-sm font-semibold text-cyan-300 sm:text-[#b49bff] opacity-70 sm:opacity-100">
      Connect With Me
    </h1>

    <div className="relative ml-4 group">
      <a
        href={waLink}
        target="_blank"
        rel="noopener noreferrer"
        className="block w-8 h-8 rounded-full overflow-hidden border-2 border-cyan-400 shadow-lg relative"
      >
        <Image
          src={Whatsapp}
          alt="WhatsApp"
          className="w-full h-full object-cover absolute inset-0 transition-opacity duration-500 group-hover:opacity-0"
        />
        <Image
          src={Sanju}
          alt="Profile"
          className="w-full h-full object-cover absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{ pointerEvents: 'none' }}
        />
      </a>
    </div>

  </motion.div>
<motion.div
  variants={slideInFromRight(0.8)}
  className="flex items-center gap-4 border border-[#7042f88b] px-6 py-2 rounded-full shadow-md"
>
  <h2 className="text-lg font-semibold text-white">My Resume</h2>

 
  <a
    href="/SanjeshKumarResume.pdf"
    target="_blank"
    rel="noopener noreferrer"
    className="text-cyan-300 hover:text-white transition-colors duration-300"
    title="View Resume"
  >
    <EyeIcon className="w-6 h-6" />
  </a>

  <a
    href="/SanjeshKumarResume.pdf"
    download
    className="text-cyan-300 hover:text-white transition-colors duration-300"
    title="Download Resume"
  >
    <ArrowDownTrayIcon className="w-6 h-6" />
  </a>
</motion.div>
  <motion.div
    variants={slideInFromRight(0.8)}
    className="w-full md:w-auto h-auto flex justify-center items-center"
  >
    <Image
      src="/mainIconsdark.svg"
      alt="work icons"
      height={350}
      width={350}
      className="w-[200px] sm:w-[300px] md:w-[350px] lg:w-[500px]"
    />
  </motion.div>
</div>

</motion.div>

  );
};

export default HeroContent;
