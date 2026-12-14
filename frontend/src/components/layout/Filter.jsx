import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import getPriceQueryParams from "../Helper/Helper";
import { Product_CATEGORIES } from "../../constants/constants";
import { FaStar, FaTimes } from "react-icons/fa";
import toast from "react-hot-toast";

const Filter = () => {
    const [min, setMin] = useState("");
    const [max, setMax] = useState("");
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();

    // Keep the price inputs in sync with the URL
    useEffect(() => {
        setMin(searchParams.get("min") || "");
        setMax(searchParams.get("max") || "");
    }, [searchParams]);

    // Navigate with updated params (always reset to page 1)
    const goTo = (params) => {
        params.delete("page");
        const query = params.toString();
        navigate(query ? `/?${query}` : "/");
    };

    // ---------- Price filter ----------
    const handlePriceSubmit = (e) => {
        e.preventDefault();

        if (min && max && Number(min) > Number(max)) {
            toast.error("Min cannot be greater than Max");
            return;
        }

        let params = new URLSearchParams(searchParams);
        params = getPriceQueryParams(params, "min", min);
        params = getPriceQueryParams(params, "max", max);
        goTo(params);
    };

    // ---------- Category and ratings filter (one value per group) ----------
    const handleCheck = (name, value, checked) => {
        const params = new URLSearchParams(searchParams);

        if (checked) {
            params.set(name, value);
        } else {
            params.delete(name);
        }

        goTo(params);
    };

    // ---------- Clear all filters (keeps the search keyword) ----------
    const clearFilters = () => {
        const params = new URLSearchParams(searchParams);
        ["min", "max", "category", "ratings"].forEach((key) => params.delete(key));
        goTo(params);
    };

    return (
        <div className="border p-3 filter">
            <div className="d-flex justify-content-between align-items-center">
                <h3 className="mb-0">Filters</h3>
                <button
                    type="button"
                    className="clear-btn"
                    onClick={clearFilters}
                >
                    <FaTimes size={11} />
                    Clear all
                </button>
            </div>
            <hr />

            {/* PRICE */}
            <h5 className="filter-heading mb-3">Price</h5>
            <form
                id="filter_form"
                className="px-2"
                onSubmit={handlePriceSubmit}
            >
                <div className="row">
                    <div className="col">
                        <input
                            type="number"
                            className="form-control"
                            placeholder="Min $"
                            name="min"
                            value={min}
                            onChange={(e) => setMin(e.target.value)}
                        />
                    </div>
                    <div className="col">
                        <input
                            type="number"
                            className="form-control"
                            placeholder="Max $"
                            name="max"
                            value={max}
                            onChange={(e) => setMax(e.target.value)}
                        />
                    </div>
                    <div className="col">
                        <button type="submit" className="btn btn-primary">
                            GO
                        </button>
                    </div>
                </div>
            </form>
            <hr />

            {/* CATEGORY */}
            <h5 className="mb-3">Category</h5>
            {Product_CATEGORIES?.map((category) => (
                <div className="form-check" key={category}>
                    <input
                        className="form-check-input"
                        type="checkbox"
                        id={`category-${category}`}
                        checked={searchParams.get("category") === category}
                        onChange={(e) =>
                            handleCheck("category", category, e.target.checked)
                        }
                    />
                    <label
                        className="form-check-label"
                        htmlFor={`category-${category}`}
                    >
                        {category}
                    </label>
                </div>
            ))}
            <hr />

            {/* RATINGS */}
            <h5 className="mb-3">Ratings</h5>
            {[5, 4, 3, 2, 1].map((rating) => (
                <div className="form-check" key={rating}>
                    <input
                        className="form-check-input"
                        type="checkbox"
                        id={`ratings-${rating}`}
                        checked={searchParams.get("ratings") === String(rating)}
                        onChange={(e) =>
                            handleCheck("ratings", rating, e.target.checked)
                        }
                    />
                    <label
                        className="form-check-label"
                        htmlFor={`ratings-${rating}`}
                    >
                        <div className="ratings mt-auto d-flex align-items-center">
                            {[...Array(5)].map((_, i) => (
                                <FaStar
                                    key={i}
                                    color={i < rating ? "#ffb829" : "#e4e5e9"}
                                />
                            ))}
                        </div>
                    </label>
                </div>
            ))}
        </div>
    );
};

export default Filter;
