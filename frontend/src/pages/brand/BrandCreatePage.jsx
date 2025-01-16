import React, { useState } from "react";
import { PageTitleComponent } from "../../components/admin/adminPageComponents/PageTitleComponent";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";
import { ImageUploadComponent, InputLabelComponent, SelectOptionComponent, TextAreaComponent, TextInputComponent } from "../../components/form/InputComponent";
import { SubmitButton } from "../../components/buttons/formButtonComponent";
import { setErrorInfo } from "../../utilities/helpers";
import { brandSvc } from "./BrandService";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import LoadingBtn from "../../components/LoadingBtn";

const BrandCreatePage = () => {
    const [image, setImage] = useState();
    const [loading, setLoading] = useState();
    const navigate = useNavigate();

    const brandCreateDTO = Yup.object({
        title: Yup.string().min(3, "Title must be at least 3 characters long.").max(100, "Title cannot exceed 100 characters.").required("Title is required."),
        status: Yup.string()
            .matches(/^(active|inactive)$/, "Status must be either 'active' or 'inactive'.")
            .default("inactive"),
        description: Yup.string().min(3, "Description must be at least 3 characters long.").max(250, "Description cannot exceed 250 characters.").nullable().optional(),
    });

    const {
        control,
        handleSubmit,
        formState: { errors },
        setError,
    } = useForm({
        resolver: yupResolver(brandCreateDTO),
    });

    const addBrand = async (data) => {
        try {
            setLoading(true);
            data.image = image;

            await brandSvc.createBrand(data);
            toast.success("Brand created successfully");
            navigate("/admin/brand");
        } catch (exception) {
            setErrorInfo(exception, setError);
        } finally {
            setLoading(false);
        }
    };
    return (
        <section className="bg-gray-50 dark:bg-gray-900 min-h-screen">
            <PageTitleComponent pageTitle={"Brand Create Page"} />

            <div className="container mx-auto px-4 lg:px-8 py-6">
                <div className="bg-white dark:bg-gray-800 shadow-lg rounded-lg overflow-hidden">
                    <div className="p-6">
                        <form onSubmit={handleSubmit(addBrand)}>
                            <div className="grid gap-6 sm:grid-cols-2 mb-6">
                                <div className="sm:col-span-2">
                                    <InputLabelComponent htmlFor={"title"} label={"Title"} />
                                    <TextInputComponent
                                        control={control}
                                        name={"title"}
                                        placeholder="Enter brand title"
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

                            <div className="grid gap-6 sm:grid-cols-2 mb-6">
                                <div className="sm:col-span-2">
                                    <InputLabelComponent htmlFor={"description"} label={"Description"} />
                                    <TextAreaComponent
                                        control={control}
                                        name={"description"}
                                        placeholder="Enter brand description"
                                        errorMsg={errors?.description?.message}
                                        className="w-full border border-gray-300 dark:border-gray-700 rounded-md p-2 focus:ring-2 focus:ring-gray-500"
                                    />
                                </div>
                            </div>

                            <div className="grid gap-6 sm:grid-cols-2 mb-6">
                                <div className="sm:col-span-2">
                                    <InputLabelComponent htmlFor={"image"} label={"Image"} />
                                    <ImageUploadComponent
                                        errorMsg={errors?.image?.message}
                                        setImage={setImage}
                                        name="image"
                                        className="border border-dashed border-gray-300 dark:border-gray-700 rounded-md p-4 text-center hover:bg-gray-100 dark:hover:bg-gray-800"
                                    />
                                </div>
                            </div>

                            <div className="flex justify-end gap-4">
                                {[
                                    loading ? (
                                        <LoadingBtn />
                                    ) : (
                                        <SubmitButton label="Add Brand" disableBtn={loading} className="bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded-md shadow-md" />
                                    ),
                                ]}
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default BrandCreatePage;
