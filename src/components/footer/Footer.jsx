import { useSelector } from "react-redux";
import "./Footer.css";

function Footer() {
  const { theme } = useSelector((store) => store.global);
  return (
    <>
      <div className={`footer ${theme}`}>
        <p>
          developed by <strong>Muhammad Roshani ❤️</strong>
        </p>
        <p>www.topcoder.com</p>
      </div>
    </>
  );
}

export default Footer;
