import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import getPriceQueryParams from "../Helper/Helper";
import { Product_CATEGORIES } from "../../constants/constants";
import { FaStar } from "react-icons/fa";
import toast from "react-hot-toast";

const Filter = () => {

    const [min, setMin] = useState("");
    const [max, setMax] = useState("");
    const navigate = useNavigate();
    let [searchParams] = useSearchParams();


    // handle price filter

    const handleButtonClick = (e) => {

        e.preventDefault();

        if (min && max && Number(min) > Number(max)) {
            toast.error("Min cannot be greater than Max");
            return;
        }

        searchParams = getPriceQueryParams(searchParams, "min", min);
        searchParams = getPriceQueryParams(searchParams, "max", max);

        const path = window.location.pathname + "?" + searchParams.toString();
        navigate(path);
    };


    useEffect(() => {

        searchParams.has("min") && setMin(searchParams.get("min"));
        searchParams.has("max") && setMax(searchParams.get("max"));
    }, [searchParams]);

    // handle category and ratings filter

    const handleClick = (checkbox) => {

        const checkboxes = document.getElementsByName(checkbox.name);
        checkboxes.forEach((item) => {

            if (item !== checkbox) {
                item.checked = false;
            }
        });

        if (checkbox.checked === false) {
            if (searchParams.has(checkbox.name)) {
                searchParams.delete(checkbox.name);
                const path = window.location.pathname + "?" + searchParams.toString();
                navigate(path);
            }

        } else {


            // set new filter value if already there

            if (searchParams.has(checkbox.name)) {

                searchParams.set(checkbox.name, checkbox.value);


            } else {

                // append new filter
                searchParams.append(checkbox.name, checkbox.value);
            }


            const path = window.location.pathname + "?" + searchParams.toString();
            navigate(path);


        }
    }


    // default check handler

    const defaultCheckHandler = (checkboxType, checkboxValue) => {

        const value = searchParams.get(checkboxType);
        if (checkboxValue === value) return true;
        return false;
    }

    return (

        <>
            <div className="border p-3 filter">
                <h3>Filters</h3>
                <hr />
                <h5 className="filter-heading mb-3">Price</h5>
                <form
                    id="filter_form"
                    className="px-2"
                    onSubmit={handleButtonClick}
                >
                    <div className="row">
                        <div className="col">
                            <input
                                type="Number"
                                className="form-control"
                                placeholder="Min $"
                                name="min"
                                value={min}
                                onChange={(e) => setMin(e.target.value)}
                            />
                        </div>
                        <div className="col">
                            <input
                                type="Number"
                                className="form-control"
                                placeholder="Max ($)"
                                name="max"
                                value={max}
                                onChange={(e) => setMax(e.target.value)}
                            />
                        </div>
                        <div className="col">
                            <button type="submit" className="btn btn-primary">GO</button>
                        </div>
                    </div>
                </form>
                <hr />
                <h5 className="mb-3">Category</h5>

                {Product_CATEGORIES?.map((category) => (



                    <div className="form-check">
                        <input
                            className="form-check-input"
                            type="checkbox"
                            name="category"
                            id="check4"
                            value={category}
                            defaultChecked={defaultCheckHandler("category", category)}
                            onClick={(e) => handleClick(e.target)}
                        />
                        <label className="form-check-label" for="check4"> {category} </label>
                    </div>
                ))}




                <hr />
                <h5 className="mb-3">Ratings</h5>

                {[5, 4, 3, 2, 1].map((ratings) => (


                    <div className="form-check">
                        <input
                            className="form-check-input"
                            type="checkbox"
                            name="ratings"
                            id="check7"
                            value={ratings}
                            defaultChecked={defaultCheckHandler("ratings", ratings.toString())}
                            onClick={(e) => handleClick(e.target)}
                        />
                        <label className="form-check-label" for="check7">
                            <div className="ratings mt-auto d-flex align-items-center">
                                {[...Array(5)].map((_, i) => (
                                    <FaStar
                                        key={i}
                                        color={i < ratings ? "#ffb829" : "#e4e5e9"}
                                    />
                                ))}
                            </div>
                        </label>
                    </div>
                ))};


            </div>

        </>
    )
};



export default Filter;