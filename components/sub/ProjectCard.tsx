import Image from "next/image";
import React from "react";

interface Props {
  src: string;
  title: string;
  description: string;
}

const ProjectCard = ({ src, title, description }: Props) => {
  return (
    <div className="relative w-full sm:w-[full] md:w-[350px] h-[450px] overflow-hidden rounded-lg shadow-lg border border-[#2A0E61] bg-[#1A1A2E]">
     
  <Image
    src={src}
    alt={title}
    width={1000}
    height={1000}
    className="w-full h-[200px] object-cover"
  />

  <div className="relative p-4 h-[250px] overflow-hidden ">
    <h1 className="text-xl font-semibold text-white">{title}</h1>
    <p className="mt-2 text-gray-300 text-sm cursor-pointer">{description}</p>
  </div>
</div>

  );
};

export default ProjectCard;
