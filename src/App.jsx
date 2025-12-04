import "./App.css";
import { Route, Routes } from "react-router-dom";
import HomePage from "./pages/home/HomePage";
import CartPage from "./pages/cart/CartPage";
import AboutPage from "./pages/about/AboutPage";
import NavBar from "./components/navbar/Navbar";
import NotFound from "./pages/404/NotFound";
import { useEffect } from "react";
import { useSelector } from "react-redux";

function App() {
  const { theme } = useSelector((store) => store.global);

  // we use useEffect for change background of body section by theme state in global file.
  useEffect(() => {
    document.body.classList.toggle("dark");
  }, [theme]);
  return (
    <>
      <NavBar />

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/*" element={<NotFound />} />
      </Routes>
    </>
  );
}

export default App;
