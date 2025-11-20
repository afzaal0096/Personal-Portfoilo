import {
  faFacebookF,
  faInstagram,
  faLinkedin,
  faGithub, 
} from "@fortawesome/free-brands-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

const socialIcons = [
  // Placeholder links for professional and social media profiles
  { icon: faLinkedin, link: "https://www.linkedin.com/in/afxaal0096" }, 
  { icon: faGithub, link: "https://github.com/afzaal0096" }, 
  { icon: faFacebookF, link: "https://www.facebook.com/YourFacebookID" }, 
  { icon: faInstagram, link: "https://www.instagram.com/YourInstagramID" },
];

const SocialMedia = () => {
  return socialIcons.map((item, index) => (
    <a
      href={item.link}
      // Open link in a new tab for better user experience and security
      target="_blank" 
      rel="noopener noreferrer" 
      className={`text-picto-primary hover:bg-picto-primary p-2 pt-3 xs:p-2.5 xs:pt-3.75 sm:pt-4 md:pt-5 sm:p-3 md:p-3.75 hover:text-white rounded-md`}
      key={index}
    >
      <FontAwesomeIcon
        icon={item.icon}
        className={`text-xl w-4.5 aspect-square`}
      />
    </a>
  ));
};

export default SocialMedia;