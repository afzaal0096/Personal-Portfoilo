import Projects from "./Projects";
import card1 from "../../assets/images/portfolio-images/card-1.png";
import card2 from "../../assets/images/portfolio-images/card-2.png";
import card3 from "../../assets/images/portfolio-images/card-3.png";
import card4 from "../../assets/images/portfolio-images/card-4.png";
import card5 from "../../assets/images/portfolio-images/card-5.png";
import card6 from "../../assets/images/portfolio-images/card-6.png";

const projectData = [
  {
    id: 1,
    image: card1,
    category: "Game Development & C++",
    title: "Core Game Mechanics Development",
    description:
      "Focused on crafting smooth, responsive game mechanics and logic. Applied optimization techniques for practical functionality.",
    link: "#!",
  },
  {
    id: 2,
    image: card2,
    category: "Applied Data Science",
    title: "Player Behavior Data Analysis System",
    description:
      "Designed an intuitive system to analyze player behavior and performance, emphasizing clarity and data-driven insights.",
    link: "#!",
  },
  {
    id: 3,
    image: card3,
    category: "Blockchain & Web Development",
    title: "Full-Stack NFT Marketplace",
    description:
      "Designed and developed a complete NFT Marketplace with minting, buying, and selling features using structured data management.",
    link: "#!",
  },
  {
    id: 4,
    image: card4,
    category: "Blockchain Engineering & Solidity",
    title: "Ethereum/Polygon Smart Contracts",
    description:
      "Built and deployed optimized smart contracts on Ethereum/Polygon, focusing on secure storage and gas optimization.",
    link: "#!",
  },
  {
    id: 5,
    image: card5,
    category: "Web Programmer & Full-Stack",
    title: "Responsive Semester Website",
    description:
      "Built a responsive website using HTML, CSS, and JavaScript. Added interactivity, including form validation and dynamic elements.",
    link: "#!",
  },
  {
    id: 6,
    image: card6,
    category: "Data Science & Integrity",
    title: "Complex Gameplay Dataset Management",
    description:
      "Enhanced data integrity and user experience by managing and organizing complex datasets gathered from gameplay testing.",
    link: "#!",
  },
];

const Portfolio = () => {
  return (
    <div
      className="content mt-10 md:mt-15 xl:mt-25 mb-10 md:mb-25 max-xxl:p-2"
      id="portfolio"
    >
      <div className="xl:mb-17.5 mb-5">
        <div className="max-sm:px-2 text-center mx-auto max-w-144.25">
          <p className="section-title ">Portfolio</p>
          <p className="font-normal text-[18px] max-sm:text-[14px] pt-6 text-gray-400">
            Here's a selection of my recent work, showcasing my skills in
            Game Development, Blockchain Engineering, and Full-Stack Development, and my dedication to creating functional and performance-driven digital experiences.
          </p>
        </div>
      </div>
      <div className="mx-auto flex justify-center">
        <div className="grid xl:grid-cols-3 md:grid-cols-2 gap-6">
          {projectData.map((data, index) => (
            <Projects data={data} key={index} />
          ))}
        </div>
      </div>
      <div className="text-center">
        <a
          href="#!"
          className="btn btn-primary py-3 px-6 mt-12.5 text-center text-[16px] font-semibold"
        >
          More Project
        </a>
      </div>
    </div>
  );
};

export default Portfolio;