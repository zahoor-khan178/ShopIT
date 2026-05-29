import { FaStar } from "react-icons/fa";
import { Link } from "react-router-dom";

const ProductItem = ({ product, columnSize }) => {
    
    const rating = product?.ratings || 0;

    return (
        <div className={`col-sm-12 col-md-6 col-lg-${columnSize} my-3`}>
            <div className="card p-3 rounded">
                <img
                    className="card-img-top w-100 img-fluid"
                    src={product?.images[0]?.url}
                    alt={product?.name}
                />

                <div className="card-body d-flex flex-column">
                    <h5 className="card-title">
                        <Link to={`/product/${product?._id}`}>
                            {product?.name}
                        </Link>
                    </h5>

                    <div className="ratings mt-auto d-flex align-items-center">
                        {[...Array(5)].map((_, i) => (
                            <FaStar
                                key={i}
                                color={i < rating ? "#ffb829" : "#e4e5e9"}
                            />
                        ))}

                        <span className="pt-2 ps-2">
                            ({product?.numOfReviews})
                        </span>
                    </div>

                    <p className="card-text mt-2">${product?.price}</p>

                    <Link
                        to={`/product/${product?._id}`}
                        className="btn btn-block"
                        id="view_btn"
                    >
                        View Details
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default ProductItem;