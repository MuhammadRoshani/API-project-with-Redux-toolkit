import "./CoursesIcons.css";
import { FaReact, FaNodeJs, FaBootstrap } from "react-icons/fa";
import { SiNextdotjs } from "react-icons/si";
import { IoLogoJavascript } from "react-icons/io";
import { RiTailwindCssFill } from "react-icons/ri";
import { SiMongodb, SiMysql } from "react-icons/si";
import { useSelector } from "react-redux";

function CoursesIcons() {
  const { theme } = useSelector((store) => store.global);
  return (
    <div className={`coursesIconContainer ${theme}`}>
      {/* max width 1200 px : */}
      <div className="container">
        <h2>What education are you looking for?</h2>
        <div className="courseIconsList">
          {/* first icon  */}
          <div className="courseIcon">
            <FaReact />
          </div>
          {/* second icon  */}
          <div className="courseIcon">
            <FaNodeJs />
          </div>
          {/* third icon  */}
          <div className="courseIcon">
            <SiNextdotjs />
          </div>
          {/* forth icon  */}
          <div className="courseIcon">
            <IoLogoJavascript />
          </div>
          {/* fifth icon  */}
          <div className="courseIcon">
            <FaBootstrap />
          </div>
          {/* sixth icon  */}
          <div className="courseIcon">
            <RiTailwindCssFill />
          </div>
          {/* seventh icon  */}
          <div className="courseIcon">
            <SiMongodb />
          </div>
          {/* eighth icon  */}
          <div className="courseIcon">
            <SiMysql />
          </div>
        </div>
      </div>
    </div>
  );
}

export default CoursesIcons;
