import "./Navbar.css";
import { Link, NavLink } from "react-router-dom";
import { BsCart } from "react-icons/bs";
import { MdOutlineDarkMode, MdOutlineLightMode } from "react-icons/md";
import { useDispatch, useSelector } from "react-redux";
import { toggleTheme } from "../../Redux/slices/global";

function NavBar() {
  const { theme } = useSelector((store) => store.global);
  const { addedToCart } = useSelector((store) => store.cart);
  const dispatch = useDispatch();
  // changeTheme func
  //   this dispatch method send our data better say that our payload to reducer in slices/global.
  const changeTheme = () => {
    dispatch(toggleTheme(theme));
  };

  return (
    <div className={`navbarContainer ${theme}`}>
      <div className="navbar container">
        <ul>
          <li>
            <NavLink to="/">Main page</NavLink>
          </li>
          <li>
            <NavLink to="/about">About us</NavLink>
          </li>
          <li>
            <NavLink to="/contact">Contact us</NavLink>
          </li>
        </ul>
        <div className="icons">
          <span className="cartIcon">
            <Link to="/cart">
              <BsCart size="25px" />
            </Link>
            {/* if addedToCart bigger than zero show the number of that */}
            {addedToCart > 0 ? <span>{addedToCart}</span> : ''}
          </span>
          <span className="darkModeIcon" onClick={changeTheme}>
            {theme === "light" ? (
              <MdOutlineDarkMode size="25px" />
            ) : (
              <MdOutlineLightMode size="25px" />
            )}
          </span>
        </div>
      </div>
    </div>
  );
}

export default NavBar;
