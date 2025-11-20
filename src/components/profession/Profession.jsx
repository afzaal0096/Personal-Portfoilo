import Roles from "./Roles";

const rolesData = [
  {
    id: 1,
    title: "Game Design & Development",
    description:
      "I build immersive gaming experiences using Unity and Unreal Engine. I focus on implementing core game mechanics, and designing and developing game assets, characters, and graphics. I also apply data science techniques to analyze player behavior and performance for engaging gameplay loops.",
  },
  {
    id: 2,
    title: "Blockchain & Web3 Solutions",
    description:
      "I engineer secure decentralized applications (dApps) and Smart Contracts. I have experience building Full Stack NFT Marketplaces , deploying on Ethereum/Polygon using Solidity, and performing audits for gas optimization and vulnerability fixes.",
  },
  {
    id: 3,
    title: "Full-Stack Web Development",
    description:
      "I create responsive, high-performance web applications using HTML, CSS, and JavaScript. I am proficient in the full stack, from interactive front-end elements to back-end database management using SQL and MongoDB",
  },
];

const Profession = () => {
  return (
    <div
      className="content grid md:grid-cols-2 max-xxl:px-4 xxl:px-2 py-10 md:py-15 lg:py-37.5"
      id="services"
    >
      <div className="flex flex-col justify-between h-fit md:pe-8 lg:pe-35.75 max-md:text-center my-auto">
        <p className="section-title max-md:text-center">What I do?</p>
        <div className="mt-6 text-[14px]">
          <p className="text-xs sm:text-lg font-normal text-gray-400 mb-4">
            I am a versatile developer specializing in Game Development, Blockchain Engineering, and Full-Stack Web Solutions. 
            I combine strong logic with creative design to build immersive games, secure decentralized applications, and responsive websites. 
          </p>
          <p className="text-xs sm:text-lg font-normal text-gray-400">
            My approach blends data-driven analysis with modern frameworks to build scalable 
            and optimized software, while combining creativity and technical expertise to deliver solutions that are both visually appealing and highly functional for users.
          </p>
        </div>
        <a
          href="#!"
          className="mt-5 md:mt-12.5 btn btn-primary text-white w-fit md:py-3 md:px-6 text-[12px] sm:text-[16px] font-semibold max-md:mx-auto max-md:mb-5"
        >
          Say Hello!
        </a>
      </div>
      <div className="">
        {rolesData.map((role, index) => (
          <Roles role={role} key={index} />
        ))}
      </div>
    </div>
  );
};

export default Profession;
