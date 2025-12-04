import "./FeatureList.css";
import Feature from "./Feature";
import { BiSupport } from "react-icons/bi";
import { RxUpdate } from "react-icons/rx";
import { FaRegFaceSmileBeam } from "react-icons/fa6";
import { useSelector } from "react-redux";

// our features information :
const featureList = [
  {
    id: 1,
    title: "Strong support",
    icon: <BiSupport />,
    description:
      "Strong support dolor sit amet consectetur adipisicing elit. Odio liberoeius optio ex neque et veritatis ullam, similique dicta, asperiores maxime laudantium officia autem animi, ratione aut ducimus dolores! Id.",
  },
  {
    id: 2,
    title: "Student satisfaction",
    icon: <FaRegFaceSmileBeam />,
    description:
      "Student satisfaction dolor sit amet consectetur adipisicing elit. Odio liberoeius optio ex neque et veritatis ullam, similique dicta, asperiores maxime laudantium officia autem animi, ratione aut ducimus dolores! Id.",
  },
  {
    id: 3,
    title: "Updates",
    icon: <RxUpdate />,
    description:
      "Updates ipsum dolor sit amet consectetur adipisicing elit. Odio liberoeius optio ex neque et veritatis ullam, similique dicta, asperiores maxime laudantium officia autem animi, ratione aut ducimus dolores! Id.",
  },
];

function FeatureList() {
  const { theme } = useSelector((store) => store.global);
  return (
    <div className={`featureListContainer ${theme}`}>
      {/* container class is for 1200px max width : */}
      <div className="container">
        <h2>Why topCoder?</h2>
        <div className="featuresList">
          {featureList.map((feature) => (
            <Feature key={feature.id} {...feature} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default FeatureList;
