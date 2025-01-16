import React, { useCallback, useContext, useEffect, useState } from "react";
import { PageTitleComponent } from "../../components/admin/adminPageComponents/PageTitleComponent";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";
import { CKEditorDemo, InputLabelComponent, SelectOptionComponent, TextInputComponent } from "../../components/form/InputComponent";
import { SubmitButton } from "../../components/buttons/formButtonComponent";
import { setErrorInfo } from "../../utilities/helpers";
import { toast } from "react-toastify";
import { useNavigate, useParams } from "react-router-dom";
import { productSvc } from "./ProductService";
import { categorySvc } from "../categories/CategoryService";
import { brandSvc } from "../brand/BrandService";
import { AuthContext } from "../../context/AuthContext";
import { authSvc } from "../auth/auth.service";
import LoadingBtn from "../../components/LoadingBtn";

const ProductEditPage = () => {
    const [image, setImage] = useState();
    const [loading, setLoading] = useState();
    const navigate = useNavigate();
    const [catList, setCatList] = useState();
    const [brandList, setBrandList] = useState();
    const [sellerList, setSellerList] = useState();
    const params = useParams();

    const {
        auth: { loggedInUser },
    } = useContext(AuthContext);

    const productCreateDTO = Yup.object({
        title: Yup.string().min(3).max(100).required(),
        category: Yup.string().required(),
        brand: Yup.string().optional().default(null),
        price: Yup.number().min(100).required(),
        discount: Yup.number().min(0).max(100).default(0),
        status: Yup.string()
            .matches(/^(active|inactive)$/)
            .default("inactive"),
        description: Yup.string().min(3).max(250).optional().default(null),
        seller: Yup.string().optional().default(loggedInUser._id),
    });

    const {
        control,
        handleSubmit,
        formState: { errors },
        setError,
        setValue,
    } = useForm({
        resolver: yupResolver(productCreateDTO),
    });

    const updateProduct = async (data) => {
        try {
            setLoading(true);
            data.image = image;

            await productSvc.editProduct(params.id, data);
            toast.success("Product updated successfully");
            navigate("/admin/product");
        } catch (exception) {
            setErrorInfo(exception, setError);
        } finally {
            setLoading(false);
        }
    };

    const loadAllCats = useCallback(async (parentId = null) => {
        try {
            let response = await categorySvc.getCategoryList({
                page: 1,
                limit: 100,
            });
            let list = [{ label: "-- Select Any One --", value: "" }];
            response.data.map((cat) => {
                list.push({
                    label: cat.title,
                    value: cat._id,
                });
            });
            setCatList(list);
        } catch (exception) {}
    }, []);

    const loadAllBrands = useCallback(async () => {
        try {
            let response = await brandSvc.getBrandList({
                page: 1,
                limit: 100,
            });
            let list = [{ label: "-- Select Any One --", value: "" }];
            response.data.map((brand) => {
                list.push({
                    label: brand.title,
                    value: brand._id,
                });
            });
            setBrandList(list);
        } catch (exception) {}
    }, []);

    const loadAllSellers = useCallback(async () => {
        try {
            let response = await authSvc.getUsersByRole({
                role: "seller",
            });
            let list = [{ label: "-- Select Any One --", value: "" }];
            response.data.map((seller) => {
                list.push({
                    label: seller.name,
                    value: seller._id,
                });
            });
            setSellerList(list);
        } catch (exception) {}
    }, []);

    const getCatsById = async () => {
        try {
            const response = await productSvc.getProductDetailById(params.id);

            setValue("title", response.data.title);
            setValue("status", response.data.status);
            setValue("seller", response?.data?.seller?.name);
            setValue("category", response?.data?.category?._id || []);
            setValue("brand", response?.data?.brand?._id);
            setValue("price", response?.data?.price / 100);
            setValue("parentId", response?.data?.parentId);
            setValue("discount", response?.data?.discount);
            setValue("description", response?.data?.description);
            setImage(response?.data?.images);
        } catch (exception) {
            toast.error("Categoory details not fetched. Please");

            navigate("/admin/product");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadAllCats();
        getCatsById();
    }, []);

    useEffect(() => {
        loadAllCats();
        loadAllBrands();
        if (loggedInUser.role === "admin") {
            loadAllSellers();
        }
    }, []);

    return (
        <section className="bg-gray-50 dark:bg-gray-900 min-h-screen">
            <PageTitleComponent pageTitle={"Product Edit Page"} />

            <div className="container mx-auto px-4 lg:px-8 py-6">
                <div className="bg-white dark:bg-gray-700 shadow-lg rounded-lg overflow-hidden">
                    <div className="p-6">
                        <form onSubmit={handleSubmit(updateProduct)}>
                            <div className="grid gap-6 sm:grid-cols-2 mb-6">
                                <div className="sm:col-span-2">
                                    <InputLabelComponent htmlFor={"title"} label={"Title"} />
                                    <TextInputComponent
                                        control={control}
                                        name={"title"}
                                        placeholder="Enter product title"
                                        errorMsg={errors?.title?.message}
                                        className="w-full border border-gray-300 dark:border-gray-700 rounded-md p-2 focus:ring-2 focus:ring-gray-500"
                                    />
                                </div>
                            </div>

                            <div className="grid gap-6 sm:grid-cols-2 mb-6">
                                <div className="sm:col-span-2">
                                    <InputLabelComponent htmlFor={"status"} label={"Status"} />
                                    <SelectOptionComponent
                                        control={control}
                                        name={"status"}
                                        errorMsg={errors?.status?.message}
                                        defaultValue={"active"}
                                        options={[
                                            { label: "Publish", value: "active" },
                                            { label: "Unpublish", value: "inactive" },
                                        ]}
                                        className="w-full border border-gray-300 dark:border-gray-700 rounded-md p-2 focus:ring-2 focus:ring-gray-500"
                                    />
                                </div>
                            </div>

                            {loggedInUser && loggedInUser.role === "admin" && (
                                <div className="grid gap-6 sm:grid-cols-2 mb-6">
                                    <div className="sm:col-span-2">
                                        <InputLabelComponent htmlFor={"seller"} label={"Seller"} />
                                        <SelectOptionComponent
                                            control={control}
                                            name={"seller"}
                                            errorMsg={errors?.seller?.message}
                                            options={sellerList || []}
                                            className="w-full border border-gray-300 dark:border-gray-700 rounded-md p-2 focus:ring-2 focus:ring-gray-500"
                                        />
                                    </div>
                                </div>
                            )}

                            <div className="grid gap-6 sm:grid-cols-2 mb-6">
                                <div className="sm:col-span-2">
                                    <InputLabelComponent htmlFor={"brand"} label={"Brand"} />
                                    <SelectOptionComponent
                                        control={control}
                                        name={"brand"}
                                        errorMsg={errors?.brand?.message}
                                        options={brandList || []}
                                        className="w-full border border-gray-300 dark:border-gray-700 rounded-md p-2 focus:ring-2 focus:ring-gray-500"
                                    />
                                </div>
                            </div>

                            <div className="grid gap-6 sm:grid-cols-2 mb-6">
                                <div className="sm:col-span-2">
                                    <InputLabelComponent htmlFor={"category"} label={"Category"} />
                                    <SelectOptionComponent
                                        control={control}
                                        name={"category"}
                                        errorMsg={errors?.category?.message}
                                        options={catList || []}
                                        className="w-full border border-gray-300 dark:border-gray-700 rounded-md p-2 focus:ring-2 focus:ring-gray-500"
                                    />
                                </div>
                            </div>

                            <div className="grid gap-6 sm:grid-cols-2 mb-6">
                                <div className="sm:col-span-2">
                                    <InputLabelComponent htmlFor={"price"} label={"Price (Npr.)"} />
                                    <TextInputComponent
                                        control={control}
                                        name={"price"}
                                        type="number"
                                        placeholder="Enter product price"
                                        errorMsg={errors?.price?.message}
                                        className="w-full border border-gray-300 dark:border-gray-700 rounded-md p-2 focus:ring-2 focus:ring-gray-500"
                                    />
                                </div>
                            </div>

                            <div className="grid gap-6 sm:grid-cols-2 mb-6">
                                <div className="sm:col-span-2">
                                    <InputLabelComponent htmlFor={"discount"} label={"Discount (%)"} />
                                    <TextInputComponent
                                        control={control}
                                        name={"discount"}
                                        type="number"
                                        placeholder="Enter product discount"
                                        errorMsg={errors?.discount?.message}
                                        className="w-full border border-gray-300 dark:border-gray-700 rounded-md p-2 focus:ring-2 focus:ring-gray-500"
                                    />
                                </div>
                            </div>

                            <div className="grid gap-6 sm:grid-cols-2 mb-6">
                                <div className="sm:col-span-2">
                                    <InputLabelComponent htmlFor={"description"} label={"Description"} />
                                    <CKEditorDemo
                                        control={control}
                                        name={"description"}
                                        placeholder="Enter product description"
                                        errorMsg={errors?.description?.message}
                                        className="w-full border border-gray-300 dark:border-gray-700 rounded-md p-2 focus:ring-2 focus:ring-gray-500"
                                    />
                                </div>
                            </div>

                            <div className="grid gap-6 sm:grid-cols-2 mb-6">
                                <div className="sm:col-span-2">
                                    <InputLabelComponent htmlFor={"image"} label={"Image"} />
                                    <input
                                        onChange={(e) => {
                                            setImage(Object.values(e.target.files));
                                        }}
                                        thumb={image}
                                        name={"images"}
                                        multiple={true}
                                        className={`block w-full text-sm text-gray-900 border border-gray-300 rounded-lg cursor-pointer bg-gray-50 dark:text-gray-400 focus:outline-none dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400`}
                                        type="file"
                                    />
                                </div>
                            </div>

                            <div className="flex justify-end gap-4">
                                {loading ? (
                                    <LoadingBtn />
                                ) : (
                                    <SubmitButton label="Update Product" disableBtn={loading} className="bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded-md shadow-md" />
                                )}
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ProductEditPage;
