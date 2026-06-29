
import React from "react";

const FAQ = () => {
    return (
        <div className="mt-5">
            <h2 className="text-center fw-bold mb-4">
                Frequently Asked Questions
            </h2>

            <div className="accordion" id="faqAccordion">

                {/* Question 1 */}
                <div className="accordion-item">
                    <h2 className="accordion-header" id="headingOne">
                        <button
                            className="accordion-button"
                            type="button"
                            data-bs-toggle="collapse"
                            data-bs-target="#collapseOne"
                            aria-expanded="true"
                            aria-controls="collapseOne"
                        >
                            Can I track my order?
                        </button>
                    </h2>

                    <div
                        id="collapseOne"
                        className="accordion-collapse collapse show"
                        aria-labelledby="headingOne"
                        data-bs-parent="#faqAccordion"
                    >
                        <div className="accordion-body">
                            Yes. After your order has been shipped, you'll receive
                            an email containing your tracking number so you can
                            monitor the delivery status.
                        </div>
                    </div>
                </div>

                {/* Question 2 */}
                <div className="accordion-item">
                    <h2 className="accordion-header" id="headingTwo">
                        <button
                            className="accordion-button collapsed"
                            type="button"
                            data-bs-toggle="collapse"
                            data-bs-target="#collapseTwo"
                            aria-expanded="false"
                            aria-controls="collapseTwo"
                        >
                            How do I return a product?
                        </button>
                    </h2>

                    <div
                        id="collapseTwo"
                        className="accordion-collapse collapse"
                        aria-labelledby="headingTwo"
                        data-bs-parent="#faqAccordion"
                    >
                        <div className="accordion-body">
                            Simply contact our customer support team with your order
                            number. We'll guide you through the return process.
                        </div>
                    </div>
                </div>

                {/* Question 3 */}
                <div className="accordion-item">
                    <h2 className="accordion-header" id="headingThree">
                        <button
                            className="accordion-button collapsed"
                            type="button"
                            data-bs-toggle="collapse"
                            data-bs-target="#collapseThree"
                            aria-expanded="false"
                            aria-controls="collapseThree"
                        >
                            When will I receive my refund?
                        </button>
                    </h2>

                    <div
                        id="collapseThree"
                        className="accordion-collapse collapse"
                        aria-labelledby="headingThree"
                        data-bs-parent="#faqAccordion"
                    >
                        <div className="accordion-body">
                            Refunds are typically processed within 5–7 business days
                            after we receive and inspect the returned product.
                        </div>
                    </div>
                </div>

                {/* Question 4 */}
                <div className="accordion-item">
                    <h2 className="accordion-header" id="headingFour">
                        <button
                            className="accordion-button collapsed"
                            type="button"
                            data-bs-toggle="collapse"
                            data-bs-target="#collapseFour"
                            aria-expanded="false"
                            aria-controls="collapseFour"
                        >
                            What if my order arrives damaged?
                        </button>
                    </h2>

                    <div
                        id="collapseFour"
                        className="accordion-collapse collapse"
                        aria-labelledby="headingFour"
                        data-bs-parent="#faqAccordion"
                    >
                        <div className="accordion-body">
                            If your product arrives damaged or defective, contact us
                            within 48 hours with photos of the item and packaging.
                            We'll arrange a replacement or refund.
                        </div>
                    </div>
                </div>

                {/* Question 5 */}
                <div className="accordion-item">
                    <h2 className="accordion-header" id="headingFive">
                        <button
                            className="accordion-button collapsed"
                            type="button"
                            data-bs-toggle="collapse"
                            data-bs-target="#collapseFive"
                            aria-expanded="false"
                            aria-controls="collapseFive"
                        >
                            Do you offer international shipping?
                        </button>
                    </h2>

                    <div
                        id="collapseFive"
                        className="accordion-collapse collapse"
                        aria-labelledby="headingFive"
                        data-bs-parent="#faqAccordion"
                    >
                        <div className="accordion-body">
                            Currently, ShopIT ships within selected regions. We are
                            working to expand our international shipping options in
                            the future.
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default FAQ;