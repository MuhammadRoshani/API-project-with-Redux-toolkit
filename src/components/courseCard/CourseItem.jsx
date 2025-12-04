import { FaRegSmile, FaUsers } from "react-icons/fa";
import "./CourseItem.css";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../../Redux/slices/cart";
import toast, { Toaster } from "react-hot-toast";
import { fetchCourseById } from "../../Redux/slices/course";

function CourseItem({
  id,
  title,
  image,
  teacher,
  price,
  studentCount,
  description,
}) {
  const { theme } = useSelector((store) => store.global);
  const { data } = useSelector((store) => store.courses);
  const { addedProducts } = useSelector((store) => store.cart);
  const dispatch = useDispatch();

  // addToCartHandler func :
  const addToCartHandler = () => {
    if (isProductExistInCart()) {
      toast.error("The course has already been added to the cart");
    } else {
      toast.success("The course has been successfully added to the cart");
      const courseInfo = data.find((course) => course.id === id);
      dispatch(addToCart(courseInfo));
    }
  };

  // isProductExistInCart func :
  // this func below return true or false if product exist in addedProduct return true if not return false.
  const isProductExistInCart = () => {
    return addedProducts.some((product) => product.id === id);
  };

  // getCourseInfoHandler func :
  const getCourseInfoHandler = () => {
    dispatch(fetchCourseById(id))
  };

  return (
    <>
      <Toaster position="top-center" />
      <div className={`courseCard ${theme}`}>
        <div className="cardHeader">
          <img src={image} onClick={getCourseInfoHandler} />
        </div>
        <div className="cardBody">
          <h4 className="courseTitle">{title}</h4>
          <p className="courseDesc">{description}</p>
          <div className="courseInfo">
            <div className="courseTeacher">
              <span>
                <FaRegSmile />
              </span>
              <p>{teacher}</p>
            </div>
            <div className="courseStudent">
              <p>{studentCount}</p>
              <span>
                <FaUsers />
              </span>
            </div>
          </div>
        </div>
        <div className="cardFooter">
          <button onClick={addToCartHandler}>Registration</button>
          <span className="price">{price.toLocaleString()}</span>
        </div>
      </div>
    </>
  );
}
export default CourseItem;
