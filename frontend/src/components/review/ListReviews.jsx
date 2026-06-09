
import { FaStar } from "react-icons/fa";
const ListReviews = ({ reviews }) => {
    return (
        <div className="reviews-container">
            <h3 className="reviews-title">Customer Reviews</h3>

            {reviews?.map((review, index) => (
                <div className="review-card" key={index}>
                    <div className="review-header">
                        <img
                            src={review?.user?.avatar ? review?.user?.avatar?.url : "../images/default_avatar.jpg"}
                            alt={review.name}
                            className="review-avatar"
                        />

                        <div className="review-info">
                            <h5>{review.name}</h5>

                            <div className="star-ratings">
                                {[...Array(5)].map((_, i) => (
                                    <FaStar
                                        key={i}
                                        color={i < review?.ratings ? "#ffb829" : "#e4e5e9"}
                                        size={18}
                                    />
                                ))}
                            </div>
                        </div>
                    </div>

                    <p className="review-comment"><strong>review by {review.user?.name}</strong></p>
                    <p className="review-comment">{review.comment}</p>
                </div>
            ))}
        </div>
    );
};

export default ListReviews;