import { useState } from "react";
import {
    FaMapMarkerAlt,
    FaPhoneAlt,
    FaEnvelope,
    FaClock
} from "react-icons/fa";
import { useSendMessageMutation } from "../../redux/API/contactApi";
import toast from "react-hot-toast";
import Loader from "../layout/Loader"; // 1) add this import

const Contact = () => {

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [subject, setSubject] = useState("");
    const [message, setMessage] = useState("");

    const [sendMessage, { isLoading }] = useSendMessageMutation();

    const submitHandler = async (e) => {
        e.preventDefault();

        try {

            await sendMessage({
                name,
                email,
                subject,
                message
            }).unwrap();

            toast.success("Message sent successfully!");

            // Clear form
            setName("");
            setEmail("");
            setSubject("");
            setMessage("");

        } catch (error) {


            toast.error(error?.data?.message || "Message not sent");
        }
    };

    if (isLoading) return <Loader />;
    return (
        <div className="container py-5">

            {/* Heading */}
            <div className="text-center mb-5">
                <h1 className="fw-bold text-primary">Contact Us</h1>

                <p className="text-muted fs-5">
                    We'd love to hear from you! Whether you have a question
                    about your order, shipping, warranty, or products,
                    our team is here to help.
                </p>
            </div>

            <div className="row g-4">

                {/* Contact Information */}
                <div className="col-lg-5">

                    <div className="card shadow-sm border-0 h-100">

                        <div className="card-body">

                            <h3 className="mb-4">
                                Get in Touch
                            </h3>

                            <div className="d-flex mb-4">

                                <FaMapMarkerAlt
                                    className="text-primary me-3 mt-1"
                                    size={24}
                                />

                                <div>

                                    <h5>Address</h5>

                                    <p className="text-muted mb-0">
                                        123 Tech Avenue,
                                        Lahore, Pakistan
                                    </p>

                                </div>

                            </div>

                            <div className="d-flex mb-4">

                                <FaPhoneAlt
                                    className="text-success me-3 mt-1"
                                    size={22}
                                />

                                <div>

                                    <h5>Phone</h5>

                                    <p className="text-muted mb-0">
                                        +92 300 1234567
                                    </p>

                                </div>

                            </div>

                            <div className="d-flex mb-4">

                                <FaEnvelope
                                    className="text-danger me-3 mt-1"
                                    size={22}
                                />

                                <div>

                                    <h5>Email</h5>

                                    <p className="text-muted mb-0">
                                        support@shopit.com
                                    </p>

                                </div>

                            </div>

                            <div className="d-flex">

                                <FaClock
                                    className="text-warning me-3 mt-1"
                                    size={22}
                                />

                                <div>

                                    <h5>Business Hours</h5>

                                    <p className="text-muted mb-0">
                                        Monday - Friday
                                    </p>

                                    <p className="text-muted mb-0">
                                        9:00 AM - 6:00 PM
                                    </p>

                                </div>

                            </div>

                        </div>

                    </div>

                </div>

                {/* Contact Form */}
                <div className="col-lg-7">

                    <div className="card shadow-sm border-0">

                        <div className="card-body">

                            <h3 className="mb-4">
                                Send us a Message
                            </h3>

                            <form onSubmit={submitHandler}>

                                <div className="row">

                                    <div className="col-md-6 mb-3">

                                        <label className="form-label">
                                            Full Name
                                        </label>

                                        <input
                                            type="text"
                                            className="form-control"
                                            placeholder="Enter your name"
                                            value={name}
                                            onChange={(e) =>
                                                setName(e.target.value)
                                            }
                                            required
                                        />

                                    </div>

                                    <div className="col-md-6 mb-3">

                                        <label className="form-label">
                                            Email
                                        </label>

                                        <input
                                            type="email"
                                            className="form-control"
                                            placeholder="Enter your email"
                                            value={email}
                                            onChange={(e) =>
                                                setEmail(e.target.value)
                                            }
                                            required
                                        />

                                    </div>

                                </div>

                                <div className="mb-3">

                                    <label className="form-label">
                                        Subject
                                    </label>

                                    <input
                                        type="text"
                                        className="form-control"
                                        placeholder="Subject"
                                        value={subject}
                                        onChange={(e) =>
                                            setSubject(e.target.value)
                                        }
                                        required
                                    />

                                </div>

                                <div className="mb-4">

                                    <label className="form-label">
                                        Message
                                    </label>

                                    <textarea
                                        rows="6"
                                        className="form-control"
                                        placeholder="Write your message..."
                                        value={message}
                                        onChange={(e) =>
                                            setMessage(e.target.value)
                                        }
                                        required
                                    />

                                </div>

                                <button
                                    type="submit"
                                    className="btn btn-primary px-5"
                                    disabled={isLoading}
                                >
                                    {isLoading
                                        ? "Sending..."
                                        : "Send Message"}
                                </button>

                            </form>

                        </div>

                    </div>

                </div>

            </div>

        </div>
    );
};

export default Contact;