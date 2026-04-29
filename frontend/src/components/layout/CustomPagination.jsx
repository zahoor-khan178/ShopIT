import ResponsivePagination from "react-responsive-pagination";
import { useSearchParams, useNavigate } from "react-router-dom";

const CustomPagination = ({ resperpage, filteredProductsCount }) => {

    const [searchParams] = useSearchParams();
    const navigate = useNavigate();

    const page = Number(searchParams.get("page")) || 1;

    const totalPages = Math.ceil(filteredProductsCount / resperpage);

    const handlePageChange = (pageNumber) => {
        searchParams.set("page", pageNumber);
        navigate(`?${searchParams.toString()}`);
    };

    return (
        <>
            {filteredProductsCount > resperpage && (
                <ResponsivePagination
                    current={page}
                    total={totalPages}
                    onPageChange={handlePageChange}
                />
            )}
        </>
    );
};

export default CustomPagination;