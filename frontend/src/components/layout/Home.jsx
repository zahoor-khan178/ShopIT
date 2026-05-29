import MetaData from "./MetaData";
import { useGetProductsQuery } from '../../redux/API/ProductApi';
import ProductItem from "../product/ProductItem";
import Loader from "./Loader";
import toast from "react-hot-toast";
import { useEffect } from 'react';
import CustomPagination from './CustomPagination';
import {  useSearchParams } from "react-router-dom";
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

  const { data, isLoading, error, isError } = useGetProductsQuery(params);


useEffect(() => {
  if (isError && error?.status !== 401) {
    toast.error(error?.data?.message);
  }
}, [isError, error]);


if (error?.status === 401) {
  return null;
}


  

  if (isLoading) return <Loader />;

 

  const columnSize = keyword ? 4 : 3;

  return (
    <>
      <MetaData title={'Buy best products online'} />

      <div className="container mt-4">
        <div className="row">

          {/*  FILTER SIDEBAR */}
          {keyword && (
            <div className="col-12 col-md-3  mt-2">
              <Filter />
            </div>
          )}

          {/*  PRODUCTS SECTION */}
          <div className={keyword ? "col-12 col-md-9" : "col-12"}>

            <h1 id="products_heading" className="text-secondary mb-4">
              {(keyword || min || max)
                ? `${data?.products?.length} products found with keyword: ${keyword}`
                : "Latest Products"}
            </h1>

            <div className="row">
              {data?.products?.map((product) => (
                <ProductItem
                  key={product._id}
                  product={product}
                  columnSize={columnSize}
                />
              ))}
            </div>

            <CustomPagination
              resperpage={data?.resperpage}
              filteredProductsCount={data?.filteredProductsCount}
            />

          </div>
        </div>
      </div>
    </>
  );
};

export default Home;