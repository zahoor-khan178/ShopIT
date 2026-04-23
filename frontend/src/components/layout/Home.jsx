import MetaData from "./MetaData";
import { useGetProductsQuery } from '../../redux/API/ProductApi';
import ProductItem from "../product/ProductItem";
import Loader from "./Loader";
import toast from "react-hot-toast";
import {useEffect} from 'react';


const Home = () => {

  // Destructure isLoading and error to debug
  const { data, isLoading, error, isError } = useGetProductsQuery();

  useEffect(() => {
    if (isError) {
      toast.error(error?.data?.message);

    }
  }, [isError]);

  // 1. Check if it's still loading
  if (isLoading) return <Loader />;



  // 3. Now data should be available
  console.log("Fetched Data:", data);

  return (

    <>

      <MetaData title={'Buy best products online'} />
      <h1 id="products_heading" className="text-secondary">Latest Products</h1>
      <div className="row">
        {data?.products?.map((product) => (
          <ProductItem product={product} />
        ))};

      </div>
    </>

  )

};

export default Home