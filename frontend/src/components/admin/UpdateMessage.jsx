import { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import toast from "react-hot-toast";

import {
    useGetSingleContactQuery,
    useMarkAsReadMutation,
} from "../../redux/API/contactApi";

const UpdateMessage = () => {

    const { id } = useParams();
    const navigate = useNavigate();

    const {
        data,
        isLoading,
        error,
    } = useGetSingleContactQuery(id);

    const [
        markAsRead,
        {
            isLoading: updating,
            isSuccess,
            error: updateError,
        },
    ] = useMarkAsReadMutation();

    useEffect(() => {

        if (error) {
            toast.error(error?.data?.message || "Failed to load message");
        }

        if (updateError) {
            toast.error(updateError?.data?.message || "Failed to update message");
        }

        if (isSuccess) {
            toast.success("Message marked as read");
            navigate("/admin/messages");
        }

    }, [error, updateError, isSuccess, navigate]);

    const contact = data?.contact;

    const updateHandler = async () => {
        try {
            await markAsRead(id).unwrap();
        } catch (err) {
            console.error(err);
        }
    };

    if (isLoading) {
        return (
            <div className="container text-center my-5">
                <div
                    className="spinner-border text-primary"
                    role="status"
                >
                    <span className="visually-hidden">
                        Loading...
                    </span>
                </div>
            </div>
        );
    }

    return (
        <div className="container py-4">

            <div className="card shadow border-0">

                <div className="px-3 pt-3">
                    <div className="bg-primary text-white rounded py-2">
                        <h3 className="mb-0 text-center">
                            Message Details
                        </h3>
                    </div>
                </div>

                <div className="card-body">

                    <div className="mb-4">
                        <h5>Name</h5>
                        <p>{contact?.name}</p>
                    </div>

                    <div className="mb-4">
                        <h5>Email</h5>
                        <p>{contact?.email}</p>
                    </div>

                    <div className="mb-4">
                        <h5>Subject</h5>
                        <p>{contact?.subject}</p>
                    </div>

                    <div className="mb-4">
                        <h5>Message</h5>

                        <div
                            className="border rounded p-3 bg-light"
                            style={{
                                whiteSpace: "pre-wrap",
                            }}
                        >
                            {contact?.message}
                        </div>

                    </div>

                    <div className="mb-4">

                        <h5>Status</h5>

                        {contact?.status === "Read" ? (

                            <span className="badge bg-success">
                                Read
                            </span>

                        ) : (

                            <span className="badge bg-danger">
                                New
                            </span>

                        )}

                    </div>

                    <div className="d-flex gap-2">

                        {contact?.status !== "Read" && (

                            <button
                                className="btn btn-success"
                                onClick={updateHandler}
                                disabled={updating}
                            >
                                {updating
                                    ? "Updating..."
                                    : "Mark as Read"}
                            </button>

                        )}

                        <button
                            className="btn btn-secondary"
                            onClick={() =>
                                navigate("/admin/messages")
                            }
                        >
                            Back
                        </button>

                    </div>

                </div>

            </div>

        </div>
    );
};

export default UpdateMessage;