import { useNavigate, useParams } from "react-router-dom";
import { useGetProductDetailsQuery } from "../../redux/API/ProductApi.js";
import { useAddBrowsingHistoryMutation } from "../../redux/API/browsingApi.js";
import Loader from "../layout/Loader.jsx";
import toast from "react-hot-toast";
import { FaStar } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState } from "react";
import { setCartItem } from "../../redux/features/cartSlice.js";
import NewReview from "../review/NewReview.jsx";
import ListReviews from "../review/ListReviews.jsx";
import NotFound from "../layout/NotFound.jsx";

const ProductDetails = () => {

  const [activeImg, setActiveImg] = useState("");
  const [quantity, setQuantity] = useState(1);
  const dispatch = useDispatch();

  const navigate=useNavigate();

  const increaseQty = () => {

    const count = document.querySelector(".count");
    if (count.valueAsNumber >= product?.stock) return;
    const qty = count.valueAsNumber + 1;
    setQuantity(qty);

  };
  const decreaseQty = () => {

    const count = document.querySelector(".count");
    if (count.valueAsNumber <= 1) return;
    const qty = count.valueAsNumber - 1;
    setQuantity(qty);

  };

  const setItemTocart = () => {

    const cartItem = {

      product: product?._id,
      name: product?.name,
      price: product?.price,
      image: product?.images[0]?.url,
      stock: product?.stock,
      quantity,
    }

    dispatch(setCartItem(cartItem));
    toast.success("item added to cart");
    navigate("/cart");
  };


  const { id } = useParams();


  const { data, isLoading, error, isError } =
    useGetProductDetailsQuery(id);

    const [addBrowsingHistory] = useAddBrowsingHistoryMutation();

    const { isAuthenticated } = useSelector((state) => state.user);

  const product = data?.product;
  const rating = product?.ratings || 0;


  useEffect(() => {
    if (product?.images?.length > 0) {
      setActiveImg(product.images[0].url);
    } else {
      setActiveImg("/images/default_product.png");
    }
  }, [product]);


  useEffect(() => {

  if (!isAuthenticated) return;

  if (!product?._id) return;

  const saveHistory = async () => {
    try {

      await addBrowsingHistory({
        productId: product._id,
      }).unwrap();

    } catch (err) {

      console.log("Browsing history error:", err);

    }
  };

  saveHistory();

}, [product, isAuthenticated, addBrowsingHistory]);


  const errorMessage =
    error?.data?.message ||
    error?.error ||
    "Failed to load product";

  const errorStatus = error?.status;

  useEffect(() => {
    if (isError && errorStatus !== 401) {
      toast.error(errorMessage, { id: "product-error" },{duration: 5000,});
    }
  }, [isError, errorMessage, errorStatus]);




  if (isLoading || !product) return <Loader />;

  if(error && error?.status===400)
  {
     return <NotFound/>
  }

  return (
    <div className="row d-flex justify-content-around">


      <div className="col-12 col-lg-5 img-fluid" id="product_image">
        <div className="p-3">
          <img
            className="d-block w-100"
            src={activeImg}
            alt={product?.name}
            width="340"
            height="390"
          />
        </div>

        <div className="row justify-content-start mt-5">
          {product.images.map((img, index) => (
            <div className="col-auto ms-4 mt-2" key={index}>
              <div className="d-flex gap-2">
                <img
                  className={`border rounded p-3 cursor-pointer ${img.url === activeImg ? "border-warning" : ""
                    }`}
                  height="100"
                  width="100"
                  src={img.url}
                  alt={img.url}
                  onClick={() => setActiveImg(img.url)}
                />
              </div>
            </div>
          ))}
        </div>
      </div>


      <div className="col-12 col-lg-5 mt-5">
        <h3>{product.name}</h3>
        <p id="product_id">{product._id}</p>

        <hr />

        <div className="d-flex">
          <div className="star-ratings">
            {[...Array(5)].map((_, i) => (
              <FaStar
                key={i}
                color={i < rating ? "#ffb829" : "#e4e5e9"}
              />
            ))}
          </div>
          <span className="pt-1 ps-2">
            {product.numOfReviews} Reviews
          </span>
        </div>

        <hr />

        <p id="product_price">${product.price}</p>

        <div className="stockCounter d-inline">
          <span className="btn btn-danger minus" onClick={decreaseQty}>-</span>
          <input
            type="number"
            className="form-control count d-inline"
            value={quantity}
            readOnly
          />
          <span className="btn btn-primary plus" onClick={increaseQty}>+</span>
        </div>

        <button
          type="button"
          id="cart_btn"
          className="btn btn-primary d-inline ms-4"
          onClick={setItemTocart}
          disabled={product.stock <= 0}
        >
          Add to Cart
        </button>

        <hr />

        <p>
          Status:{" "}
          <span
            className={
              product.stock > 0 ? "greenColor" : "redColor"
            }
          >
            {product.stock > 0 ? "In Stock" : "Out of Stock"}
          </span>
        </p>

        <hr />

        <h4 className="mt-2">Description:</h4>
        <p>{product.description}</p>

        <hr />

        <p className="mb-3">
          Sold by: <strong>{product.seller}</strong>
        </p>


        {isAuthenticated ? <NewReview productId={product?._id}/> : <div class="alert alert-danger my-5" type="alert">
          Login to post your review.
        </div>}


        {product?.reviews.length>0 && <ListReviews reviews={product?.reviews}/>}

        


      </div>
    </div>
  );
};

export default ProductDetails;