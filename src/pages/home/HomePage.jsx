import CoursesSection from "../../components/courseCard/CoursesSection";
import CoursesIcons from "../../components/coursesIcons/CoursesIcons";
import FeatureList from "../../components/features/FeatureList";
import Footer from "../../components/footer/Footer";
import "./HomePage.css";

function HomePage() {
  return (
    <>
      <CoursesIcons />
      <FeatureList />
      <CoursesSection />
      <Footer />
    </>
  );
}

export default HomePage;
