import "flowbite";
import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { ImageUploadComponent, InputLabelComponent, RadioInputComponent, ShowPasswordComponent, TextAreaComponent, TextInputComponent } from "../../components/form/InputComponent";

import * as Yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import { authSvc } from "./auth.service";
import { setErrorInfo } from "../../utilities/helpers";

import { toast } from "react-toastify";
import { useNavigate, useParams } from "react-router-dom";
import { SubmitButton } from "../../components/buttons/formButtonComponent";
import { PageTitleComponent } from "../../components/admin/adminPageComponents/PageTitleComponent";
import LoadingBtn from "../../components/LoadingBtn";

const ProfileEditPage = () => {
    const [image, setImage] = useState();
    const [loading, setLoading] = useState();
    const params = useParams();

    const navigate = useNavigate();

    const registerDTO = Yup.object({
        fullName: Yup.string().min(2, "Full name must be at least 2 characters.").max(50, "Full name cannot exceed 50 characters."),
        email: Yup.string().email("Invalid email address."),
        gender: Yup.string().matches(/^(male|female|other)$/, "Gender must be either 'male', 'female', or 'other'."),
        telephone: Yup.string().optional().nullable(),
        address: Yup.string().optional().nullable(),
    });

    const {
        control,
        handleSubmit,
        formState: { errors },
        setError,
        setValue,
    } = useForm({
        resolver: yupResolver(registerDTO),
    });

    const getProfileById = async () => {
        try {
            const response = await authSvc.getLoggedInUserDetails(params.id);
            setValue("fullName", response.data.name);
            setValue("email", response.data.email);
            setValue("gender", response.data.gender);
            setValue("telephone", response.data.telephone);
            setValue("address", response.data.address);
            setImage(response.data.image);
        } catch (exception) {
            toast.error("User can not be fetched.");
            navigate("/");
        }
    };

    const submitUpdateEvent = async (data) => {
        try {
            setLoading(true);
            data.image = image;
            if (typeof data.image === "string") {
                delete data.image;
            }
            await authSvc.updateUser(params.id, data);
            toast.success("Profile updated successfully");
            navigate("/");
        } catch (exception) {
            setErrorInfo(exception, setError);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        getProfileById();
    }, []);

    return (
        <>
            <section className="bg-gray-50 dark:bg-gray-900 min-h-screen">
                <div>
                    <main className="flex items-center justify-center px-8 py-8 sm:px-12 ">
                        <div className="">
                            <PageTitleComponent pageTitle={"Edit profile"} />

                            <form onSubmit={handleSubmit(submitUpdateEvent)} className="mt-8 grid grid-cols-12 gap-6">
                                <div className="col-span-6">
                                    <InputLabelComponent htmlFor={"fullName"} label={"Name"} />
                                    <TextInputComponent errorMsg={errors?.fullName?.message} control={control} name={"fullName"} placeholder="Enter your name..." />
                                </div>

                                <div className="col-span-6">
                                    <InputLabelComponent htmlFor={"email"} label={"Email"} />
                                    <TextInputComponent errorMsg={errors?.email?.message} control={control} type="email" name={"email"} placeholder="Enter your email..." />
                                </div>

                                <div className="col-span-6">
                                    <InputLabelComponent htmlFor={"gender"} label={"Gender"} />
                                    <div className="flex">
                                        <RadioInputComponent
                                            control={control}
                                            name={"gender"}
                                            errorMsg={errors?.gender?.message}
                                            options={[
                                                { label: "Male", value: "male" },
                                                { label: "Female", value: "female" },
                                                { label: "Other", value: "other" },
                                            ]}
                                        />
                                    </div>
                                </div>

                                <div className="col-span-6">
                                    <InputLabelComponent htmlFor={"telephone"} label={"Phone"} />
                                    <TextInputComponent errorMsg={errors?.telephone?.message} control={control} type="tel" name={"telephone"} placeholder="Enter your phone..." />
                                </div>

                                <div className="col-span-6">
                                    <InputLabelComponent htmlFor={"password"} label={"New password"} />
                                    <ShowPasswordComponent
                                        errorMsg={errors?.password?.message}
                                        control={control}
                                        type="password"
                                        name={"password"}
                                        placeholder="Enter your password..."
                                        showPasswordField={true}
                                    />
                                </div>

                                <div className="col-span-6">
                                    <InputLabelComponent htmlFor={"confirmPassword"} label={"Confirm new password"} />
                                    <ShowPasswordComponent
                                        errorMsg={errors?.confirmPassword?.message}
                                        control={control}
                                        name={"confirmPassword"}
                                        showPasswordField={true}
                                        placeholder={"Confirm your password..."}
                                    />
                                </div>

                                <div className="col-span-12">
                                    <InputLabelComponent htmlFor={"address"} label={"Address"} />
                                    <TextAreaComponent errorMsg={errors?.address?.message} control={control} name={"address"} />
                                </div>

                                <div className="col-span-12">
                                    <InputLabelComponent htmlFor={"image"} label={"Image"} />
                                    <ImageUploadComponent thumb={image} errorMsg={errors?.image?.message} setImage={setImage} />
                                </div>

                                <div className="col-span-12 sm:flex sm:items-center sm:gap-4">
                                    {loading ? <LoadingBtn /> : <SubmitButton label="Update account" disableBtn={loading} />}
                                </div>
                            </form>
                        </div>
                    </main>
                </div>
            </section>
        </>
    );
};

export default ProfileEditPage;
