import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Loader from "../layout/Loader";
import toast from "react-hot-toast";
import MetaData from "../layout/MetaData";

import { useGetProductDetailsQuery, useUpdateProductMutation } from "../../redux/API/ProductApi";
import AdminLayout from "../layout/AdminLayout";
import { Product_CATEGORIES } from "../../constants/constants";

const UpdateProduct = () => {
    const navigate = useNavigate();
    const params = useParams();

    // FIX: Removed unnecessary array brackets so product state initializes correctly as a clean object
    const [product, setProduct] = useState({
        name: "",
        description: "",
        price: "",
        category: "",
        stock: "",
        seller: "",
        typeTag: "Latest" // ADDED: Added typeTag into state initialization with a safe default matching your schema
    });

    // isFetching is true on the first load AND whenever the product details are refetched
    const { data, isFetching } = useGetProductDetailsQuery(params?.id);
    const [updateProduct, { isLoading, error, isSuccess }] = useUpdateProductMutation();
    
    const onChange = (e) => {
        setProduct({ ...product, [e.target.name]: e.target.value });
    };
    
    const { name, description, price, category, stock, seller, typeTag } = product;

    useEffect(() => {
        if (data?.product) {
            setProduct({
                name: data?.product?.name || "",
                description: data?.product?.description || "",
                price: data?.product?.price || "",
                category: data?.product?.category || "",
                stock: data?.product?.stock || "",
                seller: data?.product?.seller || "",
                typeTag: data?.product?.typeTag || "Latest" // ADDED: Syncs existing typeTag data from database records cleanly
            });
        }

        if (error) {
            toast.error(error?.data?.message || "Something went wrong");
            console.log("updating error=", error);
        }

        if (isSuccess) {
            toast.success("Product is updated successfully");
            navigate("/admin/products");
        }
    }, [error, isSuccess, navigate, data]);

    const submitHandler = (e) => {
        e.preventDefault();
        updateProduct({ id: params?.id, body: product });
    }

    // Show the loader while product details are loading OR while the update is being saved
    if (isFetching || isLoading) {
        return (
            <AdminLayout>
                <MetaData title={"Update Product"} />
                <Loader />
            </AdminLayout>
        );
    }

    return (
        <>
            <AdminLayout>
                <MetaData title={"Update Product"} />
                <div className="row wrapper">
                    <div className="col-10 col-lg-10 mt-5 mt-lg-0">
                        <form className="shadow rounded bg-body" onSubmit={submitHandler}>
                            <h2 className="mb-4">Update Product</h2>
                            
                            <div className="mb-3">
                                <label htmlFor="name_field" className="form-label"> Name </label>
                                <input
                                    type="text"
                                    id="name_field"
                                    className="form-control"
                                    name="name"
                                    value={name}
                                    onChange={onChange}
                                />
                            </div>

                            <div className="mb-3">
                                <label htmlFor="description_field" className="form-label">
                                    Description
                                </label>
                                <textarea
                                    className="form-control"
                                    id="description_field"
                                    rows="8"
                                    name="description"
                                    value={description}
                                    onChange={onChange}
                                ></textarea>
                            </div>

                            <div className="row">
                                <div className="mb-3 col">
                                    <label htmlFor="price_field" className="form-label"> Price </label>
                                    <input
                                        type="text"
                                        id="price_field"
                                        className="form-control"
                                        name="price"
                                        value={price}
                                        onChange={onChange}
                                    />
                                </div>

                                <div className="mb-3 col">
                                    <label htmlFor="stock_field" className="form-label"> Stock </label>
                                    <input
                                        type="number"
                                        id="stock_field"
                                        className="form-control"
                                        name="stock"
                                        value={stock}
                                        onChange={onChange}
                                    />
                                </div>
                            </div>
                            
                            <div className="row">
                                <div className="mb-3 col">
                                    <label htmlFor="category_field" className="form-label"> Category </label>
                                    <select
                                        className="form-select"
                                        id="category_field"
                                        name="category"
                                        value={category}
                                        onChange={onChange}
                                    >
                                        {Product_CATEGORIES?.map((cat) => (
                                            <option key={cat} value={cat}>{cat}</option>
                                        ))}
                                    </select>
                                </div>
                                
                                <div className="mb-3 col">
                                    <label htmlFor="seller_field" className="form-label"> Seller Name </label>
                                    <input
                                        type="text"
                                        id="seller_field"
                                        className="form-control"
                                        name="seller"
                                        value={seller}
                                        onChange={onChange}
                                    />
                                </div>
                            </div>

                            {/* ADDED: Dynamic Layout Field Selector for TypeTag values */}
                            <div className="row">
                                <div className="mb-3 col-md-6">
                                    <label htmlFor="typeTag_field" className="form-label"> Product Type Tag </label>
                                    <select
                                        className="form-select"
                                        id="typeTag_field"
                                        name="typeTag"
                                        value={typeTag}
                                        onChange={onChange}
                                    >
                                        <option value="Latest">Latest Products Section</option>
                                        <option value="Trending">Trending Products Section</option>
                                    </select>
                                </div>
                            </div>

                            <button type="submit" className="btn w-100 py-2" disabled={isLoading}>
                                {isLoading ? "Updating..." : "UPDATE"}
                            </button>
                        </form>
                    </div>
                </div>
            </AdminLayout>
        </>
    )
};

export default UpdateProduct;
