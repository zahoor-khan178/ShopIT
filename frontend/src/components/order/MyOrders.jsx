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
import CustomPagination from "../layout/CustomPagination"; // Added Pagination Import

const MyOrders = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // 1. Read structural tracking flags directly from search bar configurations
  const page = searchParams.get("page") || "1";
  const keyword = searchParams.get("keyword") || "";
  const sortOrder = searchParams.get("sort") || "desc"; // Defers to descending order log view matching ecommerce habits

  // 2. Map structural state inputs directly into your buffered input strings
  const [search, setSearch] = useState(keyword);
  const orderSuccess = searchParams.get("order_success");

  // 3. Keep internal text boxes tracking address updates correctly
  useEffect(() => {
    setSearch(keyword);
  }, [keyword]);

  // 4. Hook navigation conditions clean directly into active API channels
  const { data, isLoading, error } = useMyOrdersQuery({ page, keyword, sort: sortOrder });

  useEffect(() => {
    if (error) {
      toast.error(error?.data?.message || "Something went wrong");
    }

    if (orderSuccess) {
      dispatch(clearCart());
      navigate("/me/order", { replace: true });
    }
  }, [error, orderSuccess, dispatch, navigate]);

  if (isLoading) return <Loader />;

  // 5. Intercept sort modification clicks directly within search parameter settings
  const toggleSortHandler = () => {
    const nextSort = sortOrder === "asc" ? "desc" : "asc";
    setSearchParams({
      page: "1", // Safely fall back to page 1 indices whenever resetting listings sorting hierarchies
      keyword,
      sort: nextSort
    });
  };

  // 6. Explicit text query submissions handling index resetting steps
  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setSearchParams({
      page: "1",
      keyword: search.trim(),
      sort: sortOrder
    });
  };

  const ordersList = data?.orders || [];

  return (
    <>
    <MetaData title={"My Orders"}/>
    <div className="container">
      <h3 className="my-4">My Orders</h3>

      {/* Global Row Wrapper tracking: Filter Strings + Totals + Sort Controls */}
      <div className="row align-items-center mb-3">
        
        {/* Metric Outputs */}
        <div className="col-md-3">
          <h6 className="mb-0">
            Total Entries: {data?.filteredOrdersCount || ordersList.length}
          </h6>
        </div>

        {/* Dynamic Lookup Field Block */}
        <div className="col-md-6">
          <form onSubmit={handleSearchSubmit}>
            <div className="input-group">
              <input
                type="text"
                className="form-control"
                placeholder="Search orders by status, ID, total pricing logs..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              <button className="btn btn-primary btn-sm" type="submit">
                <i className="fa fa-search"></i>
              </button>
            </div>
          </form>
        </div>

        {/* Server Driven Ordering Controls Toggle Button */}
        <div className="col-md-3 text-md-end mt-2 mt-md-0">
          <button className="btn btn-primary" onClick={toggleSortHandler}>
            Sort Amount {sortOrder === "asc" ? "↑" : "↓"}
          </button>
        </div>
      </div>

      <MDBTable bordered striped hover responsive>
        <MDBTableHead>
          <tr>
            <th>Order ID</th>
            <th style={{ cursor: "pointer" }} onClick={toggleSortHandler}>
              Amount {sortOrder === "asc" ? "↑" : "↓"}
            </th>
            <th>Payment Status</th>
            <th>Order Status</th>
            <th>Actions</th>
          </tr>
        </MDBTableHead>

        <MDBTableBody>
          {ordersList.length > 0 ? (
            ordersList.map((order) => (
              <tr key={order?._id}>
                <td>{order?._id}</td>
                <td>${order?.totalAmount}</td>
                <td>
                  <span className={
                    order?.paymentInfo?.status === "paid"
                      ? "text-success fw-bold"
                      : "text-danger fw-bold"
                  }>
                    {order?.paymentInfo?.status?.toUpperCase()}
                  </span>
                </td>
                <td>
                  <span className={
                    order?.orderStatus === "Delivered"
                      ? "text-success fw-bold"
                      : "text-danger fw-bold"
                  }>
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
              <td colSpan="5" className="text-center py-3 text-muted">
                No Orders Matched Selected Parameters
              </td>
            </tr>
          )}
        </MDBTableBody>
      </MDBTable>

      {/* Render matching CustomPagination logs under client orders listing rows */}
      {ordersList.length > 0 && (
        <div className="d-flex justify-content-center mt-5">
          <CustomPagination
            resperpage={data?.resperpage}
            filteredProductsCount={data?.filteredOrdersCount}
          />
        </div>
      )}
    </div>
    </>
  );
};

export default MyOrders;