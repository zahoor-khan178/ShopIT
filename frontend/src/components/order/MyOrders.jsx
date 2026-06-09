import { useEffect, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { useMyOrdersQuery } from "../../redux/API/orderApi";
import {
  MDBTable,
  MDBTableHead,
  MDBTableBody
} from "mdb-react-ui-kit";
import Loader from "../layout/Loader";
import toast from "react-hot-toast";
import MetaData from "../layout/MetaData";
import { useDispatch } from "react-redux";
import { clearCart } from "../../redux/features/cartSlice";

const MyOrders = () => {
  const { data, isLoading, error } = useMyOrdersQuery();

  const [search, setSearch] = useState("");
  const [sortOrder, setSortOrder] = useState("asc");

  const [searchParams]=useSearchParams();
  const orderSuccess=searchParams.get("order_success");
  const dispatch=useDispatch();
  const navigate=useNavigate();

  useEffect(() => {
    if (error) {
      toast.error(error?.data?.message || "Something went wrong");
    }

    if(orderSuccess)
    {
             dispatch(clearCart());
             navigate("/me/order");
    }
  }, [error, orderSuccess, dispatch, navigate]);

  if (isLoading) return <Loader />;

  // Search across all columns
const filteredOrders =
  data?.orders?.filter((order) => {
    const searchText = search.toLowerCase();

    const searchableData = `
      ${order?._id}
      ${order?.totalAmount}
      ${order?.paymentInfo?.status}
      ${order?.orderStatus}
    `.toLowerCase();

    return searchableData.includes(searchText);
  }) || [];

  // Sort by Amount
  const sortedOrders = [...filteredOrders].sort((a, b) => {
    if (sortOrder === "asc") {
      return a.totalAmount - b.totalAmount;
    }
    return b.totalAmount - a.totalAmount;
  });

  return (

    <>
    <MetaData title={"My Orders"}/>
    <div className="container">
      <h3 className="my-4">
        My Orders
      </h3>

      {/* Search + Entries + Sort */}
      <div className="row align-items-center mb-3">
        
        {/* Total Entries */}
        <div className="col-md-3">
          <h6 className="mb-0">
            Total Entries: {sortedOrders.length}
          </h6>
        </div>

        {/* Search */}
        <div className="col-md-6">
          <input
            type="text"
            className="form-control"
            placeholder="Search orders..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* Sort */}
        <div className="col-md-3 text-md-end mt-2 mt-md-0">
          <button
            className="btn btn-primary"
            onClick={() =>
              setSortOrder(
                sortOrder === "asc" ? "desc" : "asc"
              )
            }
          >
            Sort Amount {sortOrder === "asc" ? "↑" : "↓"}
          </button>
        </div>
      </div>

      <MDBTable bordered striped hover responsive>
        <MDBTableHead>
          <tr>
            <th>Order ID</th>

            <th
              style={{ cursor: "pointer" }}
              onClick={() =>
                setSortOrder(
                  sortOrder === "asc" ? "desc" : "asc"
                )
              }
            >
              Amount {sortOrder === "asc" ? "↑" : "↓"}
            </th>

            <th>Payment Status</th>
            <th>Order Status</th>
            <th>Actions</th>
          </tr>
        </MDBTableHead>

        <MDBTableBody>
          {sortedOrders.length > 0 ? (
            sortedOrders.map((order) => (
              <tr key={order?._id}>
                <td>{order?._id}</td>

                <td>${order?.totalAmount}</td>

                <td>
                  <span
                    className={
                      order?.paymentInfo?.status === "paid"
                        ? "text-success fw-bold"
                        : "text-danger fw-bold"
                    }
                  >
                    {order?.paymentInfo?.status?.toUpperCase()}
                  </span>
                </td>

                <td>
                  <span
                    className={
                      order?.orderStatus === "Delivered"
                        ? "text-success fw-bold"
                        : "text-danger fw-bold"
                    }
                  >
                    {order?.orderStatus}
                  </span>
                </td>

                <td>
                  <Link
                    to={`/me/order/${order?._id}`}
                    className="btn btn-primary btn-sm"
                  >
                    <i className="fa fa-eye"></i>
                  </Link>

                  <Link
                    to={`/invoice/order/${order?._id}`}
                    className="btn btn-success btn-sm ms-2"
                  >
                    <i className="fa fa-print"></i>
                  </Link>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5" className="text-center">
                No Orders Found
              </td>
            </tr>
          )}
        </MDBTableBody>
      </MDBTable>
    </div>
    </>
  );
};

export default MyOrders;