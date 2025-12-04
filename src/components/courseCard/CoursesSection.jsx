import "./CoursesSection.css";
import CourseItem from "./CourseItem";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { fetchCourses } from "../../Redux/slices/courses";

function CoursesSection() {
  const { theme } = useSelector((store) => store.global);
  const { data, loading, errorMessage } = useSelector((store) => store.courses);
  const dispatch = useDispatch();

  // useEffect
  useEffect(() => {
    dispatch(fetchCourses());
  }, []);
  return (
    <div className="coursesSectionContainer">
      {/* max width 1200px : */}
      <div className="container">
        <h2 className={`newestCourses ${theme}`}>
          The latest training courses
        </h2>
        <div className="row">
          {loading ? (
            <h2>Loading...</h2>
          ) : errorMessage ? (
            <h2>{errorMessage}</h2>
          ) : (
            data.map((course) => (
              <div className="col" key={course.id}>
                <CourseItem {...course} />
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default CoursesSection;
