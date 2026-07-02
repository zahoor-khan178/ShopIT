import MetaData from "./MetaData";
import { useGetProductsQuery, useGetTrendingProductsQuery } from '../../redux/API/ProductApi';
import ProductItem from "../product/ProductItem";
import Loader from "./Loader";
import toast from "react-hot-toast";
import { useEffect } from 'react';
import CustomPagination from './CustomPagination';
import { useSearchParams } from "react-router-dom";
import Filter from './Filter';

const Home = () => {
  const [searchParams] = useSearchParams();
  const page = Number(searchParams.get("page")) || 1;
  const keyword = searchParams.get("keyword") || "";
  const min = searchParams.get("min");
  const max = searchParams.get("max");
  const category = searchParams.get("category");
  const ratings = searchParams.get("ratings");

  const params = { page, keyword };

  if (min) params.min = min;
  if (max) params.max = max;
  if (category) params.category = category;
  if (ratings) params.ratings = ratings;

  // 1. Concurrent Hooks parsing data targets parallelly via RTK Query
  const { data: latestData, isLoading: latestLoading, error: latestError, isError: isLatestError } = useGetProductsQuery(params);
  const { data: trendingData, isLoading: trendingLoading, error: trendingError, isError: isTrendingError } = useGetTrendingProductsQuery(params);

  useEffect(() => {
    if (isLatestError && latestError?.status !== 401) {
      toast.error(latestError?.data?.message);
    }
    if (isTrendingError && trendingError?.status !== 401) {
      toast.error(trendingError?.data?.message);
    }
  }, [isLatestError, latestError, isTrendingError, trendingError]);

  if (latestError?.status === 401 || trendingError?.status === 401) {
    return null;
  }

  if (latestLoading || trendingLoading) return <Loader />;

  const columnSize = keyword ? 4 : 3;

  // Determine if a search query or filter is currently applied
  const isSearchOrFilterActive = !!(keyword || min || max || category || ratings);

  // Synchronize pagination dimensions safely across both datasets
  const maxFilteredProductsCount = Math.max(
    latestData?.filteredProductsCount || 0,
    trendingData?.filteredProductsCount || 0
  );

  return (
    <>
      <MetaData title={'Buy best products online'} />

      <div className="container mt-4">
        <div className="row">

          {/* FILTER SIDEBAR (Shows when searching or filtering) */}
          {isSearchOrFilterActive && (
            <div className="col-12 col-md-3 mt-2">
              <Filter />
            </div>
          )}

          {/* MAIN PRODUCTS DISPLAY CONTENT */}
          <div className={isSearchOrFilterActive ? "col-12 col-md-9" : "col-12"}>

            {isSearchOrFilterActive ? (
              /* --- VIEW A: SEARCH & FILTER RESULTS SCREEN --- */
              <>
                <h1 id="products_heading" className="text-secondary mb-4">
                  {latestData?.products?.length || 0} products found matching criteria
                </h1>
                <div className="row">
                  {latestData?.products?.map((product) => (
                    <ProductItem
                      key={product._id}
                      product={product}
                      columnSize={columnSize}
                    />
                  ))}
                </div>
              </>
            ) : (
              /* --- VIEW B: DUAL CATEGORIZED HOME LANDING SCREEN --- */
              <>
                {/* 1. LATEST SECTION */}
                <h1 id="products_heading" className="text-secondary mb-4">Latest Products</h1>
                <div className="row mb-5">
                  {latestData?.products && latestData.products.length > 0 ? (
                    latestData.products.map((product) => (
                      <ProductItem
                        key={product._id}
                        product={product}
                        columnSize={columnSize}
                      />
                    ))
                  ) : (
                    <p className="text-muted ml-3">No latest arrivals on this page.</p>
                  )}
                </div>

                <hr className="my-5" />

                {/* 2. TRENDING SECTION */}
                <h1 id="trending_heading" className="text-secondary mb-4">Trending Products</h1>
                <div className="row">
                  {trendingData?.products && trendingData.products.length > 0 ? (
                    trendingData.products.map((product) => (
                      <ProductItem
                        key={product._id}
                        product={product}
                        columnSize={columnSize}
                      />
                    ))
                  ) : (
                    <p className="text-muted ml-3">No trending items on this page.</p>
                  )}
                </div>
              </>
            )}

            {/* SYNCHRONIZED PAGINATION INDICATOR COMPONENT */}
            <CustomPagination
              resperpage={latestData?.resperpage || 4}
              filteredProductsCount={maxFilteredProductsCount}
            />

          </div>
        </div>
      </div>
    </>
  );
};

export default Home;