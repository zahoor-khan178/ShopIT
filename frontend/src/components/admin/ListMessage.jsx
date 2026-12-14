import { useEffect, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import {
    MDBTable,
    MDBTableHead,
    MDBTableBody
} from "mdb-react-ui-kit";

import toast from "react-hot-toast";

import Loader from "../layout/Loader";
import MetaData from "../layout/MetaData";
import AdminLayout from "../layout/AdminLayout";
import CustomPagination from "../layout/CustomPagination";

import {
    useGetAdminContactsQuery,
    useDeleteContactMutation,
} from "../../redux/API/contactApi";

const ListMessage = () => {

    const navigate = useNavigate();
    const [searchParams] = useSearchParams();

    const page = searchParams.get("page") || "1";
    const keyword = searchParams.get("keyword") || "";

    const [search, setSearch] = useState(keyword);

    useEffect(() => {
        setSearch(keyword);
    }, [keyword]);

    // isFetching is true on the first load AND on every search, page change or refetch after a delete
    const {
        data,
        isFetching,
        error
    } = useGetAdminContactsQuery({
        page,
        keyword,
    });

    const [
        deleteContact,
        {
            isLoading: isDeleteLoading,
            error: deleteError,
            isSuccess,
        },
    ] = useDeleteContactMutation();

    useEffect(() => {

        if (error) {
            toast.error(error?.data?.message || "Something went wrong");
        }

        if (deleteError) {
            toast.error(deleteError?.data?.message || "Failed to delete message");
        }

        if (isSuccess) {
            toast.success("Message Deleted Successfully");
        }

    }, [error, deleteError, isSuccess]);

    const handleSearchSubmit = (e) => {
        e.preventDefault();

        if (search.trim()) {
            navigate(
                `/admin/messages?keyword=${encodeURIComponent(
                    search.trim()
                )}&page=1`
            );
        } else {
            navigate("/admin/messages?page=1");
        }
    };

    const deleteMessageHandler = (id) => {

        toast((t) => (
            <div>

                <p
                    className="mb-3"
                    style={{
                        fontSize: "14px",
                        fontWeight: "600",
                    }}
                >
                    Are you sure you want to delete this message?
                </p>

                <div className="d-flex justify-content-end gap-2">

                    <button
                        className="btn btn-light btn-sm"
                        onClick={() => toast.dismiss(t.id)}
                    >
                        Cancel
                    </button>

                    <button
                        className="btn btn-danger btn-sm"
                        onClick={() => {
                            toast.dismiss(t.id);
                            deleteContact(id);
                        }}
                    >
                        Delete
                    </button>

                </div>

            </div>
        ), {
            duration: Infinity,
            position: "top-center",
        });

    };

    const messages = data?.contacts || [];

    return (

        <AdminLayout>

            <MetaData title={"Contact Messages"} />

            <div className="container">

                <h3 className="my-4">
                    Contact Messages
                </h3>

                <div className="row align-items-center mb-3 gy-2">

                    <div className="col-md-3">
                        <h6 className="mb-0">
                            Total Entries :{" "}
                            {data?.filteredContactsCount || messages.length}
                        </h6>
                    </div>

                    <div className="col-md-6">

                        <form onSubmit={handleSearchSubmit}>

                            <div className="input-group">

                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="Search messages..."
                                    value={search}
                                    onChange={(e) =>
                                        setSearch(e.target.value)
                                    }
                                />

                                <button
                                    className="btn btn-primary btn-sm"
                                    type="submit"
                                >
                                    <i className="fa fa-search"></i>
                                </button>

                            </div>

                        </form>

                    </div>

                </div>

                {/* Loader replaces only the table and pagination, so the admin sidebar and search bar stay in place */}
                {isFetching ? (
                    <Loader />
                ) : (
                    <>
                        <MDBTable
                            bordered
                            striped
                            hover
                            responsive
                            className="align-middle"
                        >

                            <MDBTableHead>

                                <tr>

                                    <th>Name</th>

                                    <th>Email</th>

                                    <th>Subject</th>

                                    <th>Status</th>

                                    <th>Date</th>

                                    <th>Actions</th>

                                </tr>

                            </MDBTableHead>

                            <MDBTableBody>

                                {messages.length > 0 ? (

                                    messages.map((message) => (

                                        <tr key={message._id}>

                                            <td>
                                                {message.name}
                                            </td>

                                            <td
                                                style={{
                                                    wordBreak: "break-word",
                                                    minWidth: "180px",
                                                }}
                                            >
                                                {message.email}
                                            </td>

                                            <td>
                                                {message.subject}
                                            </td>

                                            <td>

                                                <span
                                                    className={
                                                        message.status === "Resolved"
                                                            ? "text-success fw-bold"
                                                            : message.status ===
                                                              "In Progress"
                                                            ? "text-primary fw-bold"
                                                            : "text-warning fw-bold"
                                                    }
                                                >
                                                    {message.status}
                                                </span>

                                            </td>

                                            <td>
                                                {new Date(
                                                    message.createdAt
                                                ).toLocaleDateString()}
                                            </td>

                                            <td>

                                                <div className="d-flex flex-nowrap gap-2">

                                                    <Link
                                                        to={`/admin/message/${message._id}`}
                                                        className="btn btn-outline-primary btn-sm"
                                                    >
                                                        <i className="fa fa-eye"></i>
                                                    </Link>

                                                    <button
                                                        className="btn btn-outline-danger btn-sm"
                                                        disabled={isDeleteLoading}
                                                        onClick={() =>
                                                            deleteMessageHandler(
                                                                message._id
                                                            )
                                                        }
                                                    >
                                                        <i className="fa fa-trash"></i>
                                                    </button>

                                                </div>

                                            </td>

                                        </tr>

                                    ))

                                ) : (

                                    <tr>

                                        <td
                                            colSpan="6"
                                            className="text-center text-muted py-3"
                                        >
                                            No Messages Found
                                        </td>

                                    </tr>

                                )}

                            </MDBTableBody>

                        </MDBTable>

                        <div className="d-flex justify-content-center mt-5">

                            <CustomPagination
                                resperpage={data?.resperpage}
                                filteredProductsCount={
                                    data?.filteredContactsCount
                                }
                            />

                        </div>
                    </>
                )}

            </div>

        </AdminLayout>

    );

};

export default ListMessage;
