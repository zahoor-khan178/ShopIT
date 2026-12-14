import { useState } from "react";
import AdminLayout from "../layout/AdminLayout";
import DatePicker from 'react-date-picker';
import SalesChart from "../charts/SalesChart";
import 'react-date-picker/dist/DatePicker.css';
import 'react-calendar/dist/Calendar.css';
import { useLazyGetDashboardSalesQuery } from "../../redux/API/orderApi";
import MetaData from "../layout/MetaData";
import { useEffect } from "react";
import toast from "react-hot-toast";
import Loader from "../layout/Loader.jsx";


const Dashboard = () => {

    const formatDateString = (dateInstance) => {
    if (!dateInstance || !(dateInstance instanceof Date)) return "";
    const year = dateInstance.getFullYear();
    const month = String(dateInstance.getMonth() + 1).padStart(2, '0');
    const day = String(dateInstance.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`; // Always returns "2026-06-03"
};
    // 1. Initialize Start Date from localStorage, fallback to 1st of current month
    const [startDate, setStartDate] = useState(() => {
        const savedStart = localStorage.getItem("dashboard_startDate");
        if (savedStart) {
            const parsedDate = new Date(savedStart);
            if (!isNaN(parsedDate)) return parsedDate; // Ensure it's a valid date
        }
        const defaultDate = new Date();
        defaultDate.setDate(1);
        return defaultDate;
    });

    // 2. Initialize End Date from localStorage, fallback to today
    const [endDate, setEndDate] = useState(() => {
        const savedEnd = localStorage.getItem("dashboard_endDate");
        if (savedEnd) {
            const parsedDate = new Date(savedEnd);
            if (!isNaN(parsedDate)) return parsedDate;
        }
        return new Date();
    });

    // 3. Keep localStorage updated when startDate changes
    const handleStartDateChange = (date) => {
        setStartDate(date);
        if (date instanceof Date) {
            localStorage.setItem("dashboard_startDate", date.toISOString());
        } else {
            localStorage.removeItem("dashboard_startDate");
        }
    };

    // 4. Keep localStorage updated when endDate changes
    const handleEndDateChange = (date) => {
        setEndDate(date);
        if (date instanceof Date) {
            localStorage.setItem("dashboard_endDate", date.toISOString());
        } else {
            localStorage.removeItem("dashboard_endDate");
        }
    };

    // isFetching is true on the first load AND every time "Fetch" is clicked with new dates
    const [getDashboardSales, { isFetching, error, data }] = useLazyGetDashboardSalesQuery();

    // 1. Get the main array (this contains your 9 days of data)
const graphData = data?.salesData || [];



    useEffect(() => {
        if (error) {
            toast.error(error?.data?.message || "something went wrong");
        }

        if (startDate && endDate && !data) {
            getDashboardSales({
                startDate: formatDateString(startDate),
            endDate: formatDateString(endDate)
            })
        }
    }, [error, data, startDate, endDate, getDashboardSales]);

    console.log("dashboard sales data=", data);

    const handleFetchData = () => {



        getDashboardSales({
          startDate: formatDateString(startDate),
            endDate: formatDateString(endDate)
        })


    };


    return (
        <>
            <AdminLayout>
                <MetaData title={"Admin Dashboard"} />
                {/* Date Controls */}
                <div className="d-flex justify-content-start align-items-center flex-wrap g-3">
                    {/* Start Date Picker */}
                    <div className="mb-3 me-4">
                        <label className="form-label d-block">Start Date</label>
                        <DatePicker
                            onChange={handleStartDateChange} // Updated handler
                            value={startDate}
                            className="form-control"
                            clearIcon={null}
                        />
                    </div>

                    {/* End Date Picker */}
                    <div className="mb-3 me-4">
                        <label className="form-label d-block">End Date</label>
                        <DatePicker
                            onChange={handleEndDateChange} // Updated handler
                            value={endDate}
                            minDate={startDate instanceof Date ? startDate : undefined}
                            className="form-control"
                            clearIcon={null}
                        />
                    </div>

                    <button
                        className="btn btn-primary fetch-btn mt-3 px-5"
                        onClick={handleFetchData}
                        disabled={isFetching}
                    // onClick={submitHandler}
                    >
                        Fetch
                    </button>
                </div>

                {/* Loader replaces only the cards and chart, so the date controls stay in place */}
                {isFetching ? (
                    <Loader />
                ) : (
                    <>
                        {/* Dashboard Cards Metrics */}
                        <div className="row pr-4 my-5">
                            <div className="col-xl-6 col-sm-12 mb-3">
                                <div className="card text-white bg-success o-hidden h-100">
                                    <div className="card-body">
                                        <div className="text-center card-font-size">
                                            Sales
                                            <br />
                                            <b>${data?.totalSales.toFixed(2)}</b>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="col-xl-6 col-sm-12 mb-3">
                                <div className="card text-white bg-danger o-hidden h-100">
                                    <div className="card-body">
                                        <div className="text-center card-font-size">
                                            Orders
                                            <br />
                                            <b>{data?.totalnumOrders}</b>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Main Graph Visualization */}
                        <div className="row pr-4">
                            <div className="col-12 mb-5">
                                <SalesChart graphData={graphData}/>
                            </div>
                        </div>
                    </>
                )}

            </AdminLayout>
        </>
    );
};

export default Dashboard;
