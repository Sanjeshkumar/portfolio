import React from "react";
import ProjectCard from "../sub/ProjectCard";

const Projects = () => {
  return (
    <div
      className="flex flex-col items-center justify-center py-20"
      id="projects"
    >
      <h1 className="text-[40px] font-semibold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500 py-20">
        My Projects
      </h1>
       <span className="text-[20px] sm:text-[20px] text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-sky-400 sm-from-purple-900 to-sky-900 mb-5">
         Web Development Projects
         </span>
      <div className="h-full w-full flex flex-col md:flex-row gap-10 px-10 mb-7 ">
        <ProjectCard
          src="/RoyalStamp.png"
          title="Royal Stamp"
          description="Royal Stamp is an online document signing platform where I worked as a Front-End Developer. My role involved building responsive and dynamic user interfaces using React and Chakra UI. I developed reusable components, implemented form validations, and ensured cross-device compatibility. I was also responsible for manual testing and bug fixing to maintain a smooth user experience."
        />
        <ProjectCard
          src="/superparty.png"
          title="Super Party"
          description="Super Party is an event management application where I contributed as a Full Stack Developer. I designed and developed both the front end using React and the backend using Node.js and MongoDB. My work included creating event listing interfaces, building RESTful APIs, and managing user authentication with role-based access control. This project allowed me to implement complete end-to-end functionality."
        />
          <ProjectCard
          src="/ChillBaby.png"
          title="Chill Baby"
          description="Contributed to the Chill Baby application by supporting the development of user-friendly web interfaces, incorporating data visualization with R charts, and implementing small but impactful functionalities to enhance the overall user experience."/>
      </div>
      <span className="text-2xl sm:text-xl text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-sky-400 sm-from-purple-900 to-sky-900 mb-5">
         Data Analytics Projects
         </span>
<div className="h-full w-full flex flex-col md:flex-row gap-10 px-10">
  
        <ProjectCard
          src="/DataAnalyst.jpeg"
          title="Global Export Analysis"
          description="In the Global Export Analysis project, I analyzed multi-regional sales data, performing data mining, cleaning, and
  transformation from diverse sources. Using Power BI and DAX, I built dashboards to track trends, highlight top markets, and forecast sales, delivering insights that enhanced strategies, optimized distribution, and supported data-driven decisions.
"/>
<ProjectCard
          src="/revenue.png"
          title="Revenue And Cost Analysis"
          description="Worked on the Revenue and Cost Analysis project, performing data mining, cleaning,
           and visualization in Power BI. Used DAX functions for Year-over-Year and Month-to-Month analysis,
           delivering insights to track trends, identify cost drivers, and support strategic decisions."
/>
</div>
    </div>
  );
};

export default Projects;
