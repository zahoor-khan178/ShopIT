import { FaShippingFast, FaUndoAlt, FaClock, FaBoxOpen } from "react-icons/fa";

const ShippingReturn = () => {
    return (
        <div className="container py-5">
            {/* Header */}
            <div className="text-center mb-5">
                <h1 className="fw-bold text-primary">Shipping & Returns</h1>
                <p className="text-muted fs-5">
                    Everything you need to know about shipping, delivery, and returns at ShopIT.
                </p>
            </div>

            <div className="row g-4">

                {/* Shipping */}
                <div className="col-lg-6">
                    <div className="card shadow-sm h-100 border-0">
                        <div className="card-body">
                            <div className="d-flex align-items-center mb-3">
                                <FaShippingFast className="text-primary fs-2 me-3" />
                                <h3 className="mb-0">Shipping Information</h3>
                            </div>

                            <ul className="list-group list-group-flush">
                                <li className="list-group-item">
                                    ✔ Free shipping on orders over <strong>$100</strong>.
                                </li>

                                <li className="list-group-item">
                                    ✔ Standard delivery: <strong>3-5 Business Days</strong>.
                                </li>

                                <li className="list-group-item">
                                    ✔ Express delivery: <strong>1-2 Business Days</strong>.
                                </li>

                                <li className="list-group-item">
                                    ✔ Tracking information is emailed once your order ships.
                                </li>

                                <li className="list-group-item">
                                    ✔ We currently deliver nationwide.
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>

                {/* Returns */}
                <div className="col-lg-6">
                    <div className="card shadow-sm h-100 border-0">
                        <div className="card-body">
                            <div className="d-flex align-items-center mb-3">
                                <FaUndoAlt className="text-success fs-2 me-3" />
                                <h3 className="mb-0">Return Policy</h3>
                            </div>

                            <ul className="list-group list-group-flush">
                                <li className="list-group-item">
                                    ✔ Return products within <strong>30 days</strong>.
                                </li>

                                <li className="list-group-item">
                                    ✔ Products must be unused and in original packaging.
                                </li>

                                <li className="list-group-item">
                                    ✔ Refunds are processed within <strong>5-7 business days</strong>.
                                </li>

                                <li className="list-group-item">
                                    ✔ Shipping charges are non-refundable unless the product is defective.
                                </li>

                                <li className="list-group-item">
                                    ✔ Damaged or incorrect products are replaced free of charge.
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>

                {/* Order Processing */}
                <div className="col-md-6">
                    <div className="card border-0 shadow-sm h-100">
                        <div className="card-body">
                            <FaClock className="text-warning fs-1 mb-3" />
                            <h4>Order Processing</h4>
                            <p className="text-muted">
                                Orders are processed within 24 hours after payment confirmation.
                                Orders placed on weekends or holidays are processed on the next
                                business day.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Packaging */}
                <div className="col-md-6">
                    <div className="card border-0 shadow-sm h-100">
                        <div className="card-body">
                            <FaBoxOpen className="text-danger fs-1 mb-3" />
                            <h4>Secure Packaging</h4>
                            <p className="text-muted">
                                Every product is securely packaged using premium protective
                                materials to ensure it reaches you safely and in perfect
                                condition.
                            </p>
                        </div>
                    </div>
                </div>

            </div>



        </div>
    );
};

export default ShippingReturn;