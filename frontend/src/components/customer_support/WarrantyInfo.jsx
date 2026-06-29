
import { FaShieldAlt, FaTools, FaUndoAlt, FaHeadset } from "react-icons/fa";

const WarrantyInfo = () => {
    return (
        <div className="mt-5">
            <div className="text-center mb-5">
                <h2 className="fw-bold text-primary">
                    Warranty Information
                </h2>

                <p className="text-muted">
                    Shop with confidence. Every eligible product purchased from
                    ShopIT is backed by our warranty policy and dedicated customer
                    support.
                </p>
            </div>

            <div className="row g-4">

                {/* Warranty Coverage */}
                <div className="col-md-6 col-lg-3">
                    <div className="card shadow-sm border-0 h-100">
                        <div className="card-body text-center">
                            <FaShieldAlt
                                className="text-primary mb-3"
                                size={45}
                            />

                            <h5>Warranty Coverage</h5>

                            <p className="text-muted">
                                Most products include a manufacturer's warranty
                                ranging from 6 months to 2 years depending on the
                                product category.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Repairs */}
                <div className="col-md-6 col-lg-3">
                    <div className="card shadow-sm border-0 h-100">
                        <div className="card-body text-center">
                            <FaTools
                                className="text-success mb-3"
                                size={45}
                            />

                            <h5>Repairs</h5>

                            <p className="text-muted">
                                Eligible products will be repaired or replaced if
                                manufacturing defects occur during the warranty
                                period.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Replacement */}
                <div className="col-md-6 col-lg-3">
                    <div className="card shadow-sm border-0 h-100">
                        <div className="card-body text-center">
                            <FaUndoAlt
                                className="text-warning mb-3"
                                size={45}
                            />

                            <h5>Replacement</h5>

                            <p className="text-muted">
                                If a product cannot be repaired, ShopIT may offer
                                a replacement with the same or equivalent model.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Support */}
                <div className="col-md-6 col-lg-3">
                    <div className="card shadow-sm border-0 h-100">
                        <div className="card-body text-center">
                            <FaHeadset
                                className="text-danger mb-3"
                                size={45}
                            />

                            <h5>Customer Support</h5>

                            <p className="text-muted">
                                Our support team is available to assist you with
                                warranty claims and technical questions.
                            </p>
                        </div>
                    </div>
                </div>

            </div>

            {/* Terms */}

            <div className="card shadow-sm border-0 mt-5">
                <div className="card-body">

                    <h4 className="mb-4">
                        Warranty Terms & Conditions
                    </h4>

                    <ul className="list-group list-group-flush">

                        <li className="list-group-item">
                            ✔ Warranty applies only to manufacturing defects.
                        </li>

                        <li className="list-group-item">
                            ✔ Physical damage, water damage, misuse, or unauthorized repairs are not covered.
                        </li>

                        <li className="list-group-item">
                            ✔ Original purchase receipt is required for all warranty claims.
                        </li>

                        <li className="list-group-item">
                            ✔ Warranty period starts from the date of purchase.
                        </li>

                        <li className="list-group-item">
                            ✔ Some accessories and consumable items may have limited or no warranty.
                        </li>

                    </ul>

                </div>
            </div>
        </div>
    );
};

export default WarrantyInfo;