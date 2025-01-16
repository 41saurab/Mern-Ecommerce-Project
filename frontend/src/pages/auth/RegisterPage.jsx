import "flowbite";
import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import {
    ImageUploadComponent,
    InputLabelComponent,
    RadioInputComponent,
    SelectOptionComponent,
    ShowPasswordComponent,
    TextAreaComponent,
    TextInputComponent,
} from "../../components/form/InputComponent";

import * as Yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import { authSvc } from "./auth.service";
import { setErrorInfo } from "../../utilities/helpers";

import { Button, Modal } from "flowbite-react";
import { toast } from "react-toastify";
import { NavLink, useNavigate } from "react-router-dom";
import { SubmitButton } from "../../components/buttons/formButtonComponent";
import LoadingBtn from "../../components/LoadingBtn";

const RegisterPage = () => {
    const [image, setImage] = useState();
    const [loading, setLoading] = useState();
    const [openModal, setOpenModal] = useState(true);
    const [otp, setOtp] = useState();
    const [user, setUser] = useState();

    const navigate = useNavigate();

    const registerDTO = Yup.object({
        fullName: Yup.string().min(2, "Full name must be at least 2 characters.").max(50, "Full name cannot exceed 50 characters.").required("Full name is required."),
        email: Yup.string().email("Invalid email address.").required("Email is required."),
        password: Yup.string()
            .matches(
                /^(?=.*[A-Z])(?=.*[a-z])(?=.*[!@#$%&+-^])(?=.*[\d])[A-Za-z\d!@#$%&+-^]{8,25}$/,
                "Password must have minimum eight characters, at least one letter, one number and one special character."
            )
            .required("Password is required."),
        confirmPassword: Yup.string()
            .oneOf([Yup.ref("password")], "Passwords do not match.")
            .required("Confirm password is required."),
        role: Yup.string()
            .matches(/^(customer|seller)$/, "Role must be either 'customer' or 'seller'.")
            .required("Role is required."),
        gender: Yup.string()
            .matches(/^(male|female|other)$/, "Gender must be either 'male', 'female', or 'other'.")
            .required("Gender is required."),
        telephone: Yup.string().optional().nullable(),
        address: Yup.string().optional().nullable(),
    });

    const {
        control,
        handleSubmit,
        formState: { errors },
        setError,
    } = useForm({
        resolver: yupResolver(registerDTO),
    });

    const submitEvent = async (data) => {
        setLoading(true);
        data.image = image;
        try {
            const response = await authSvc.registerUser(data);

            setUser(response.data);
            setOpenModal(true);
        } catch (exception) {
            setErrorInfo(exception, setError);
        } finally {
            setLoading(false);
        }
    };

    const activateUser = async () => {
        setLoading(true);
        try {
            const response = await authSvc.activateUserByOtp({
                otp: otp,
                email: user.email,
            });
            toast.success("Your account has been activated. Please login to continue.");
            navigate("/login");
        } catch (exception) {
            setErrorInfo(exception, setError);
        } finally {
            setLoading(false);
        }
    };

    const checkLogin = () => {
        try {
            const token = localStorage.getItem("token");
            const userInfo = JSON.parse(localStorage.getItem("user"));

            if (token && userInfo) {
                toast.info("You are already logged in!");
                navigate("/" + userInfo.role);
            }
        } catch (exception) {
            setErrorInfo(exception);
        }
    };

    useEffect(() => {
        const token = localStorage.getItem("token") || null;
        if (token) {
            checkLogin();
        }
    }, []);

    return (
        <>
            <section className="bg-gray-50 dark:bg-gray-900">
                <div className="lg:min-h-screen bg-gradient-to-r from-gray-100 via-gray-200 to-gray-300 dark:from-gray-800 dark:via-gray-900 dark:to-gray-950">
                    <main className="flex items-center justify-center px-6 py-12 sm:px-8 lg:col-span-7 lg:px-20 lg:py-16 xl:col-span-6">
                        <div className="max-w-3xl w-full bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 lg:p-12">
                            <h1 className="text-2xl font-semibold text-gray-800 dark:text-white text-center">Create Your Account</h1>
                            <form onSubmit={handleSubmit(submitEvent)} className="mt-8 grid grid-cols-6 gap-6">
                                <div className="col-span-6">
                                    <InputLabelComponent htmlFor="fullName" label="Name" />
                                    <TextInputComponent errorMsg={errors?.fullName?.message} control={control} name="fullName" placeholder="Enter your name..." />
                                </div>

                                <div className="col-span-6">
                                    <InputLabelComponent htmlFor="email" label="Email" />
                                    <TextInputComponent errorMsg={errors?.email?.message} control={control} type="email" name="email" placeholder="Enter your email..." />
                                </div>

                                <div className="col-span-6 sm:col-span-3">
                                    <InputLabelComponent htmlFor="password" label="Password" />
                                    <ShowPasswordComponent
                                        errorMsg={errors?.password?.message}
                                        control={control}
                                        type="password"
                                        name="password"
                                        placeholder="Enter your password..."
                                        showPasswordField={true}
                                    />
                                </div>

                                <div className="col-span-6 sm:col-span-3">
                                    <InputLabelComponent htmlFor="confirmPassword" label="Confirm Password" />
                                    <ShowPasswordComponent
                                        errorMsg={errors?.confirmPassword?.message}
                                        control={control}
                                        name="confirmPassword"
                                        showPasswordField={true}
                                        placeholder="Confirm your password..."
                                    />
                                </div>

                                <div className="col-span-6">
                                    <InputLabelComponent htmlFor="role" label="Role" />
                                    <SelectOptionComponent
                                        errorMsg={errors?.role?.message}
                                        control={control}
                                        name="role"
                                        defaultValue={"customer"}
                                        options={[
                                            { label: "Buyer", value: "customer" },
                                            { label: "Seller", value: "seller" },
                                        ]}
                                    />
                                </div>

                                <div className="col-span-6">
                                    <InputLabelComponent htmlFor="gender" label="Gender" />
                                    <RadioInputComponent
                                        control={control}
                                        name="gender"
                                        errorMsg={errors?.gender?.message}
                                        options={[
                                            { label: "Male", value: "male" },
                                            { label: "Female", value: "female" },
                                            { label: "Other", value: "other" },
                                        ]}
                                    />
                                </div>

                                <div className="col-span-6">
                                    <InputLabelComponent htmlFor="telephone" label="Phone" />
                                    <TextInputComponent errorMsg={errors?.telephone?.message} control={control} type="tel" name="telephone" placeholder="Enter your phone..." />
                                </div>

                                <div className="col-span-6">
                                    <InputLabelComponent htmlFor="address" label="Address" />
                                    <TextAreaComponent errorMsg={errors?.address?.message} control={control} name="address" />
                                </div>

                                <div className="col-span-6">
                                    <InputLabelComponent htmlFor="image" label="Image" />
                                    <ImageUploadComponent errorMsg={errors?.image?.message} setImage={setImage} />
                                </div>

                                <div className="col-span-6">
                                    <label htmlFor="MarketingAccept" className="flex gap-4 items-center text-gray-600 dark:text-gray-400">
                                        <input
                                            type="checkbox"
                                            id="MarketingAccept"
                                            name="marketing_accept"
                                            className="h-5 w-5 rounded-md border-gray-300 text-blue-600 shadow-sm focus:ring-blue-500 dark:border-gray-600 dark:bg-gray-800 dark:focus:ring-blue-400"
                                        />
                                        <span>I want to receive emails about events, product updates and company announcements.</span>
                                    </label>
                                </div>

                                <div className="col-span-6 text-sm text-gray-500 dark:text-gray-400 flex items-center">
                                    By creating an account, you agree to our{" "}
                                    <p className="text-blue-600 dark:text-blue-400 underline">
                                        <span className="mx-1">terms and conditions</span>
                                    </p>{" "}
                                    and{" "}
                                    <p className="text-blue-600 dark:text-blue-400 underline">
                                        <span className="mx-1">privacy policy</span>
                                    </p>
                                    .
                                </div>

                                <div className="col-span-6 flex justify-center">{loading ? <LoadingBtn /> : <SubmitButton label="Create an account" disableBtn={loading} />}</div>

                                <div className="col-span-6 mt-4 text-center text-sm text-gray-500 dark:text-gray-400">
                                    Already have an account?{" "}
                                    <NavLink to="/login" className="font-medium text-blue-600 hover:underline dark:text-blue-400">
                                        Log in
                                    </NavLink>
                                    .
                                </div>
                            </form>
                        </div>
                    </main>
                </div>
            </section>

            <Modal show={openModal} onClose={() => setOpenModal(false)}>
                <Modal.Header>Activate your account</Modal.Header>
                <Modal.Body>
                    <label htmlFor="otp" className="italic text-xs dark:text-gray-400">
                        Enter your OTP:
                    </label>
                    <input
                        onChange={(e) => setOtp(e.target.value)}
                        type={"text"}
                        id="otp"
                        name="otp"
                        className="mt-1 w-full rounded-md border-gray-300 bg-white text-sm text-gray-700 shadow-sm dark:bg-gray-800 dark:text-white dark:border-gray-600"
                        placeholder={"Enter your OTP..."}
                    />
                </Modal.Body>
                <Modal.Footer>
                    <Button disabled={loading} onClick={activateUser}>
                        Activate Now
                    </Button>
                    <Button disabled={loading} type="reset" className="bg-gray-800 hover:bg-gray-900 dark:bg-gray-700 dark:hover:bg-gray-600" onClick={() => setOpenModal(false)}>
                        Decline
                    </Button>
                </Modal.Footer>
            </Modal>
        </>
    );
};

export default RegisterPage;
