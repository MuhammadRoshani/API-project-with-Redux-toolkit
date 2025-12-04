import { useSelector } from "react-redux";
import "./Feature.css";

function Feature({ icon, title, description }) {
  const { theme } = useSelector((store) => store.global);
  return (
    <div className={`featureContainer ${theme}`}>
      <p className="icon">{icon}</p>
      <h2>{title}</h2>
      <p>{description}</p>
    </div>
  );
}

export default Feature;
