import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";

const Search = () => {
    const [keyword, setKeyword] = useState("");
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();

    // Keep the input in sync with the URL (e.g. after "Clear all" or back button)
    useEffect(() => {
        setKeyword(searchParams.get("keyword") || "");
    }, [searchParams]);

    const submitHandler = (e) => {
        e.preventDefault();

        // Keep active filters (category, ratings, price) when searching
        const params = new URLSearchParams(searchParams);

        if (keyword.trim()) {
            params.set("keyword", keyword.trim());
        } else {
            params.delete("keyword");
        }

        params.delete("page"); // new search starts at page 1

        const query = params.toString();
        navigate(query ? `/?${query}` : "/");
    };

    return (
        <form onSubmit={submitHandler}>
            <div className="input-group">
                <input
                    type="text"
                    id="search_field"
                    aria-describedby="search_btn"
                    className="form-control"
                    placeholder="Enter Product Name ..."
                    name="keyword"
                    value={keyword}
                    onChange={(e) => setKeyword(e.target.value)}
                />
                <button id="search_btn" className="btn" type="submit">
                    <i className="fa fa-search" aria-hidden="true"></i>
                </button>
            </div>
        </form>
    );
};

export default Search;
