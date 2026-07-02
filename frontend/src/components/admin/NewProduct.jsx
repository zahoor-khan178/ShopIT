import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import MetaData from "../layout/MetaData";
import { useCreateProductMutation } from "../../redux/API/ProductApi";
import AdminLayout from "../layout/AdminLayout";
import { Product_CATEGORIES } from "../../constants/constants";

const NewProduct = () => {
    const navigate = useNavigate();
    
    // FIX: Fixed initial state declaration from array [{}] to standard clean object literal setup
    const [product, setProduct] = useState({
        name: "",
        description: "",
        price: "",
        category: Product_CATEGORIES?.[0] || "", // Sets safe initial index fallback value matching selection list
        stock: "",
        seller: "",
        typeTag: "Latest" // ADDED: Injected the default typeTag key mapping to state structures
    });

    const [createProduct, { isLoading, error, isSuccess }] = useCreateProductMutation();

    const { name, description, price, category, stock, seller, typeTag } = product;

    const onChange = (e) => {
        setProduct({ ...product, [e.target.name]: e.target.value });
    };

    useEffect(() => {
        if (error) {
            toast.error(error?.data?.message || "Something went wrong");
        }

        if (isSuccess) {
            toast.success("Product is created successfully");
            navigate("/admin/products");
        }
    }, [error, isSuccess, navigate]);

    const submitHandler = (e) => {
        e.preventDefault();
        createProduct(product);
    };

    return (
        <>
            <AdminLayout>
                <MetaData title={"Create New Product"} />
                <div className="row wrapper">
                    <div className="col-10 col-lg-10 mt-5 mt-lg-0">
                        <form className="shadow rounded bg-body" onSubmit={submitHandler}>
                            <h2 className="mb-4">New Product</h2>
                            
                            <div className="mb-3">
                                <label htmlFor="name_field" className="form-label"> Name </label>
                                <input
                                    type="text"
                                    id="name_field"
                                    className="form-control"
                                    name="name"
                                    value={name}
                                    onChange={onChange}
                                    required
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
                                    required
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
                                        required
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
                                        required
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
                                        required
                                    />
                                </div>
                            </div>

                            {/* ADDED: Layout Section Input Control Dropdown Box */}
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
                                {isLoading ? "Creating..." : "CREATE"}
                            </button>
                        </form>
                    </div>
                </div>
            </AdminLayout>
        </>
    );
};

export default NewProduct;