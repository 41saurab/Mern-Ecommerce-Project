import React, { useCallback, useEffect, useState } from "react";
import { PageTitleComponent } from "../../components/admin/adminPageComponents/PageTitleComponent";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";
import { ImageUploadComponent, InputLabelComponent, SelectOptionComponent, TextAreaComponent, TextInputComponent } from "../../components/form/InputComponent";
import { SubmitButton } from "../../components/buttons/formButtonComponent";
import { setErrorInfo } from "../../utilities/helpers";
import { toast } from "react-toastify";
import { useNavigate, useParams } from "react-router-dom";
import { useDispatch } from "react-redux";
import { categorySvc } from "./CategoryService";
import LoadingBtn from "../../components/LoadingBtn";

const CategoryEditPage = () => {
    const [image, setImage] = useState();
    const [loading, setLoading] = useState();
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const [catList, setCatList] = useState();
    const params = useParams();

    const categoryCreateDTO = Yup.object({
        title: Yup.string().min(3, "Title must be at least 3 characters long.").max(100, "Title cannot exceed 100 characters.").required("Title is required."),
        status: Yup.string()
            .matches(/^(active|inactive)$/, "Status must be either 'active' or 'inactive'.")
            .default("inactive"),
        parentId: Yup.string().nullable().optional().default(null),
        description: Yup.string().min(3, "Description must be at least 3 characters long.").max(250, "Description cannot exceed 250 characters.").nullable().optional(),
    });

    const {
        control,
        handleSubmit,
        formState: { errors },
        setError,
        setValue,
    } = useForm({
        resolver: yupResolver(categoryCreateDTO),
    });

    const updateCategory = async (data) => {
        try {
            setLoading(true);
            data.image = image;

            await categorySvc.editCategory(params.id, data);
            toast.success("Category updated successfully");
            navigate("/admin/category");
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

            let list = [{ label: "--Select Any One--", value: "" }];

            response.data.map((cat) => {
                list.push({
                    label: cat.title,
                    value: cat._id,
                });
            });

            setCatList(list);
        } catch (exception) {}
    }, []);

    const getCatsById = async () => {
        try {
            const response = await categorySvc.getCategoryDetailById(params.id);

            setValue("title", response.data.title);
            setValue("status", response.data.status);
            setValue("parentId", response?.data?.parentId);
            setValue("description", response.data.description);
            setImage(response.data.image);
        } catch (exception) {
            toast.error("Categoory details not fetched. Please");

            navigate("/admin/category");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadAllCats();
        getCatsById();
    }, []);

    return (
        <section className="bg-gray-50 dark:bg-gray-900 min-h-screen">
            <PageTitleComponent pageTitle={"Category Edit Page"} />

            <div className="container mx-auto px-4 lg:px-8 py-6">
                <div className="bg-white dark:bg-gray-800 shadow-lg rounded-lg overflow-hidden">
                    <div className="p-6">
                        <form onSubmit={handleSubmit(updateCategory)}>
                            <div className="grid gap-6 sm:grid-cols-2 mb-6">
                                <div className="sm:col-span-2">
                                    <InputLabelComponent htmlFor={"title"} label={"Title"} />
                                    <TextInputComponent
                                        control={control}
                                        name={"title"}
                                        placeholder="Enter category title"
                                        errorMsg={errors?.title?.message}
                                        className="w-full border border-gray-300 dark:border-gray-700 rounded-md p-2 focus:ring-2 focus:ring-teal-500"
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
                                        className="w-full border border-gray-300 dark:border-gray-700 rounded-md p-2 focus:ring-2 focus:ring-teal-500"
                                    />
                                </div>
                            </div>

                            <div className="grid gap-6 sm:grid-cols-2 mb-6">
                                <div className="sm:col-span-2">
                                    <InputLabelComponent htmlFor={"parentId"} label={"Sub category of"} />
                                    <SelectOptionComponent
                                        control={control}
                                        name={"parentId"}
                                        errorMsg={errors?.parentId?.message}
                                        options={catList || []}
                                        className="w-full border border-gray-300 dark:border-gray-700 rounded-md p-2 focus:ring-2 focus:ring-teal-500"
                                    />
                                </div>
                            </div>

                            <div className="grid gap-6 sm:grid-cols-2 mb-6">
                                <div className="sm:col-span-2">
                                    <InputLabelComponent htmlFor={"description"} label={"Description"} />
                                    <TextAreaComponent
                                        control={control}
                                        name={"description"}
                                        placeholder="Enter category description"
                                        errorMsg={errors?.description?.message}
                                        className="w-full border border-gray-300 dark:border-gray-700 rounded-md p-2 focus:ring-2 focus:ring-teal-500"
                                    />
                                </div>
                            </div>

                            <div className="grid gap-6 sm:grid-cols-2 mb-6">
                                <div className="sm:col-span-2">
                                    <InputLabelComponent htmlFor={"image"} label={"Image"} />
                                    <ImageUploadComponent
                                        errorMsg={errors?.image?.message}
                                        thumb={image}
                                        setImage={setImage}
                                        name="image"
                                        className="border border-dashed border-gray-300 dark:border-gray-700 rounded-md p-4 text-center hover:bg-gray-100 dark:hover:bg-gray-700"
                                    />
                                </div>
                            </div>

                            <div className="flex justify-end gap-4">
                                {loading ? (
                                    <LoadingBtn />
                                ) : (
                                    <SubmitButton
                                        label="Update Category"
                                        disableBtn={loading}
                                        className="bg-teal-600 hover:bg-teal-700 text-white px-4 py-2 rounded-md shadow-md"
                                    />
                                )}
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default CategoryEditPage;
