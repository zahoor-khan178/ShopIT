import MetaData from "./MetaData";
import {
  useGetProductsQuery,
  useGetTrendingProductsQuery,
} from "../../redux/API/ProductApi";

import ProductItem from "../product/ProductItem";
import Loader from "./Loader";
import toast from "react-hot-toast";

import { useEffect, useState } from "react";

import CustomPagination from "./CustomPagination";
import { useSearchParams } from "react-router-dom";
import Filter from "./Filter";

import { useSelector } from "react-redux";
import { getRecommendations } from "../../services/recommendationAPI";

const Home = () => {

  // ==========================================
  // URL SEARCH PARAMS
  // ==========================================

  const [searchParams] = useSearchParams();

  const page = Number(searchParams.get("page")) || 1;

  const keyword = searchParams.get("keyword") || "";

  const min = searchParams.get("min");

  const max = searchParams.get("max");

  const category = searchParams.get("category");

  const ratings = searchParams.get("ratings");

  const params = {
    page,
    keyword,
  };

  if (min) params.min = min;

  if (max) params.max = max;

  if (category) params.category = category;

  if (ratings) params.ratings = ratings;

  // ==========================================
  // LOGGED IN USER
  // ==========================================

  const { user, isAuthenticated } = useSelector(
    (state) => state.user
  );

  // ==========================================
  // RECOMMENDATION STATE
  // ==========================================

  const [recommendedProducts, setRecommendedProducts] = useState([]);

  // ==========================================
  // EXISTING RTK QUERY HOOKS
  // ==========================================

  const {
    data: latestData,
    isLoading: latestLoading,
    error: latestError,
    isError: isLatestError,
  } = useGetProductsQuery(params);

  const {
    data: trendingData,
    isLoading: trendingLoading,
    error: trendingError,
    isError: isTrendingError,
  } = useGetTrendingProductsQuery(params);

  // ==========================================
  // LOAD RECOMMENDATIONS
  // ==========================================

  useEffect(() => {



    if (!isAuthenticated) return;

    if (!user?._id) return;

    const loadRecommendations = async () => {

      try {

        const data = await getRecommendations(
          user._id,
          "hybrid"
        );

        if (data.success) {

          const formattedProducts =
            data.recommended_products.map((product) => ({

              _id: product.product_id,

              name: product.name,

              description: product.description,

              category: product.category,

              seller: product.seller,

              price: Number(product.price),

              ratings: Number(product.ratings),

              stock: Number(product.stock),

              numOfReviews: 0,

              images: [
                {
                  url: product.image_url,
                },
              ],

            }));

          setRecommendedProducts(formattedProducts);

        }

      } catch (err) {

        console.error(
          "Recommendation API Error:",
          err
        );

      }

    };

    loadRecommendations();

  }, [user, isAuthenticated]);

  // ==========================================
  // EXISTING ERROR HANDLING
  // ==========================================

  useEffect(() => {

    if (
      isLatestError &&
      latestError?.status !== 401
    ) {
      toast.error(latestError?.data?.message);
    }

    if (
      isTrendingError &&
      trendingError?.status !== 401
    ) {
      toast.error(trendingError?.data?.message);
    }

  }, [
    isLatestError,
    latestError,
    isTrendingError,
    trendingError,
  ]);

  if (
    latestError?.status === 401 ||
    trendingError?.status === 401
  ) {
    return null;
  }

  if (
    latestLoading ||
    trendingLoading
  ) {
    return <Loader />;
  }

  const columnSize = keyword ? 4 : 3;

  const isSearchOrFilterActive = !!(
    keyword ||
    min ||
    max ||
    category ||
    ratings
  );



  return (
    <>
      <MetaData title={"Buy best products online"} />

      <div className="container mt-4">
        <div className="row">

          {/* ============================= */}
          {/* FILTER SIDEBAR */}
          {/* ============================= */}

          {isSearchOrFilterActive && (
            <div className="col-12 col-md-3 mt-2">
              <Filter />
            </div>
          )}

          {/* ============================= */}
          {/* MAIN CONTENT */}
          {/* ============================= */}

          <div
            className={
              isSearchOrFilterActive
                ? "col-12 col-md-9"
                : "col-12"
            }
          >

            {/* ========================================= */}
            {/* SEARCH & FILTER RESULTS */}
            {/* ========================================= */}

            {isSearchOrFilterActive ? (

              <>
                <h1
                  id="products_heading"
                  className="text-secondary mb-4"
                >
                  {latestData?.products?.length || 0} products found
                  matching criteria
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

              <>

                {/* ========================================= */}
                {/* RECOMMENDED PRODUCTS */}
                {/* ========================================= */}

                {isAuthenticated &&
                  recommendedProducts.length > 0 && (

                    <>

                      <h1
                        className="text-secondary mb-4"
                      >
                        Recommended For You
                      </h1>

                      <div className="row mb-5">

                        {recommendedProducts.map((product) => (

                          <ProductItem
                            key={product._id}
                            product={product}
                            columnSize={columnSize}
                          />

                        ))}

                      </div>

                      <hr className="my-5" />

                    </>

                  )}

                {/* ========================================= */}
                {/* LATEST PRODUCTS */}
                {/* ========================================= */}

                <h1
                  id="products_heading"
                  className="text-secondary mb-4"
                >
                  Latest Products
                </h1>

                <div className="row mb-5">

                  {latestData?.products &&
                    latestData.products.length > 0 ? (

                    latestData.products.map((product) => (

                      <ProductItem
                        key={product._id}
                        product={product}
                        columnSize={columnSize}
                      />

                    ))

                  ) : (

                    <p className="text-muted ms-3">
                      No latest arrivals on this page.
                    </p>

                  )}

                </div>

                <hr className="my-5" />
                {/* ========================================= */}
                {/* TRENDING PRODUCTS */}
                {/* ========================================= */}

                <h1
                  className="text-secondary mb-4"
                >
                  Trending Products
                </h1>

                <div className="row mb-5">

                  {trendingData?.products &&
                    trendingData.products.length > 0 ? (

                    trendingData.products.map((product) => (

                      <ProductItem
                        key={product._id}
                        product={product}
                        columnSize={columnSize}
                      />

                    ))

                  ) : (

                    <p className="text-muted ms-3">
                      No trending products available.
                    </p>

                  )}

                </div>


                {/* ========================================= */}
                {/* PAGINATION */}
                {/* ========================================= */}

    

                {latestData?.filteredProductsCount > 0 && (

                  <div className="d-flex justify-content-center my-5">

                    <CustomPagination

                      resperpage={
                        latestData?.resperpage
                      }

                      filteredProductsCount={
                        latestData?.filteredProductsCount
                      }

                    />

                  </div>

                )}

              </>

            )}

          </div>

        </div>
      </div>

    </>
  );
};

export default Home;