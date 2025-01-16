import React, { useEffect, useState } from "react";
import { PageTitleComponent } from "../../components/admin/adminPageComponents/PageTitleComponent";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";
import { ImageUploadComponent, InputLabelComponent, SelectOptionComponent, TextAreaComponent, TextInputComponent } from "../../components/form/InputComponent";
import { SubmitButton } from "../../components/buttons/formButtonComponent";
import { setErrorInfo } from "../../utilities/helpers";
import { DateTime } from "luxon";
import { bannerSvc } from "./BannerService";
import { toast } from "react-toastify";
import { useNavigate, useParams } from "react-router-dom";
import LoadingBtn from "../../components/LoadingBtn";

const BannerEditPage = () => {
    const [image, setImage] = useState();
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();
    const params = useParams();

    const bannerEditDTO = Yup.object({
        title: Yup.string().min(3, "Title must be at least 3 characters long.").max(100, "Title cannot exceed 100 characters.").required("Title is required."),
        link: Yup.string().url("Please enter a valid URL.").nullable().optional(),
        status: Yup.string()
            .matches(/^(active|inactive)$/, "Status must be either 'active' or 'inactive'.")
            .default("inactive"),
        startDate: Yup.date().typeError("Start date must be a valid date.").required("Start date is required."),
        endDate: Yup.date().typeError("End date must be a valid date.").min(Yup.ref("startDate"), "End date cannot be earlier than start date.").required("End date is required."),
        description: Yup.string().min(3, "Description must be at least 3 characters long.").max(250, "Description cannot exceed 250 characters.").nullable().optional(),
    });

    const {
        control,
        handleSubmit,
        formState: { errors },
        setError,
        setValue,
    } = useForm({
        resolver: yupResolver(bannerEditDTO),
    });

    const updateBanner = async (data) => {
        try {
            setLoading(true);
            data.image = image;
            data.startDate = DateTime.fromJSDate(data.startDate).toFormat("y-MM-dd");
            data.endDate = DateTime.fromJSDate(data.endDate).toFormat("y-MM-dd");
            if (typeof data.image === "string") {
                delete data.image;
            }

            await bannerSvc.editBanner(params.id, data);
            toast.success("Banner updated successfully");
            navigate("/admin/banner");
        } catch (exception) {
            setErrorInfo(exception, setError);
        } finally {
            setLoading(false);
        }
    };

    const getBannerById = async () => {
        try {
            const response = await bannerSvc.getBannerDetailById(params.id);
            setValue("title", response.data.title);
            setValue("link", response.data.link);
            setValue("status", response.data.status);
            setValue("startDate", DateTime.fromJSDate(new Date(response.data.startDate)).toFormat("y-MM-dd"));
            setValue("endDate", DateTime.fromJSDate(new Date(response.data.endDate)).toFormat("y-MM-dd"));
            setValue("description", response.data.description);
            setImage(response.data.image);
        } catch (exception) {
            toast.error("Banner can not be fetched.");
            navigate("/admin/banner");
        }
    };

    useEffect(() => {
        getBannerById();
    }, []);

    return (
        <section className="bg-gray-50 dark:bg-gray-900 min-h-screen">
            <PageTitleComponent pageTitle={"Banner Edit Page"} />

            <div className="container mx-auto px-4 lg:px-8 py-6">
                <div className="bg-white dark:bg-gray-800 shadow-lg rounded-lg overflow-hidden">
                    <div className="p-6">
                        <form onSubmit={handleSubmit(updateBanner)}>
                            <div className="grid gap-6 sm:grid-cols-2 mb-6">
                                <div className="sm:col-span-2">
                                    <InputLabelComponent htmlFor={"title"} label={"Title"} />
                                    <TextInputComponent
                                        control={control}
                                        name={"title"}
                                        placeholder="Enter banner title"
                                        errorMsg={errors?.title?.message}
                                        className="w-full border border-gray-300 dark:border-gray-700 rounded-md p-2 focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>
                            </div>

                            <div className="grid gap-6 sm:grid-cols-2 mb-6">
                                <div>
                                    <InputLabelComponent htmlFor={"startDate"} label={"Start Date"} />
                                    <TextInputComponent
                                        control={control}
                                        type="date"
                                        name={"startDate"}
                                        errorMsg={errors?.startDate?.message}
                                        className="w-full border border-gray-300 dark:border-gray-700 rounded-md p-2 focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>
                                <div>
                                    <InputLabelComponent htmlFor={"endDate"} label={"End Date"} />
                                    <TextInputComponent
                                        control={control}
                                        type="date"
                                        name={"endDate"}
                                        errorMsg={errors?.endDate?.message}
                                        className="w-full border border-gray-300 dark:border-gray-700 rounded-md p-2 focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>
                            </div>

                            <div className="grid gap-6 sm:grid-cols-2 mb-6">
                                <div className="sm:col-span-2">
                                    <InputLabelComponent htmlFor={"link"} label={"Link (URL)"} />
                                    <TextInputComponent
                                        control={control}
                                        type="url"
                                        name={"link"}
                                        placeholder="Enter banner link"
                                        errorMsg={errors?.link?.message}
                                        className="w-full border border-gray-300 dark:border-gray-700 rounded-md p-2 focus:ring-2 focus:ring-blue-500"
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
                                        options={[
                                            { label: "Publish", value: "active" },
                                            { label: "Unpublish", value: "inactive" },
                                        ]}
                                        className="w-full border border-gray-300 dark:border-gray-700 rounded-md p-2 focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>
                            </div>

                            <div className="grid gap-6 sm:grid-cols-2 mb-6">
                                <div className="sm:col-span-2">
                                    <InputLabelComponent htmlFor={"description"} label={"Description"} />
                                    <TextAreaComponent
                                        control={control}
                                        name={"description"}
                                        placeholder="Enter banner description"
                                        errorMsg={errors?.description?.message}
                                        className="w-full border border-gray-300 dark:border-gray-700 rounded-md p-2 focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>
                            </div>

                            <div className="grid gap-6 sm:grid-cols-2 mb-6">
                                <div className="sm:col-span-2">
                                    <InputLabelComponent htmlFor={"image"} label={"Image"} />
                                    <ImageUploadComponent
                                        thumb={image}
                                        errorMsg={errors?.image?.message}
                                        setImage={setImage}
                                        name="image"
                                        className="border border-dashed border-gray-300 dark:border-gray-700 rounded-md p-4 text-center hover:bg-gray-100 dark:hover:bg-gray-800"
                                    />
                                </div>
                            </div>

                            <div className="flex justify-end gap-4">
                                {loading ? (
                                    <LoadingBtn />
                                ) : (
                                    <SubmitButton label="Update Banner" disableBtn={loading} className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md shadow-md" />
                                )}
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default BannerEditPage;
