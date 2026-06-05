

const getPriceQueryParams = (searchParams, key, value) => {
  const hasValueInParams = searchParams.has(key);

  if (value !== "" && value !== null && value !== undefined) {
    searchParams.set(key, value);
  } else if (hasValueInParams) {
    searchParams.delete(key);
  } 

  return searchParams;
};

export default getPriceQueryParams;


export const calculateOrderCost=(cartItems)=>{

  const itemsPrice=cartItems?.reduce((acc, item)=> acc + item?.quantity * item?.price, 0);
  const shippingPrice= itemsPrice >= 200 ? 0 : 25;
  const taxPrice=Number((0.15 * itemsPrice).toFixed(2));
  const totalPrice=(itemsPrice + shippingPrice + taxPrice).toFixed(2);

  return {
    itemsPrice: Number(itemsPrice.toFixed(2)),
    shippingPrice,
    taxPrice,
    totalPrice,
  };

};