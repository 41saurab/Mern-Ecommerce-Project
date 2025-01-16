import { yupResolver } from "@hookform/resolvers/yup";
import React, { useContext, useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import * as Yup from "yup";
import { setErrorInfo } from "../../utilities/helpers";
import { InputLabelComponent, ShowPasswordComponent, TextInputComponent } from "../../components/form/InputComponent";
import { NavLink, useNavigate, useSearchParams } from "react-router-dom";
import { SubmitButton } from "../../components/buttons/formButtonComponent";
import { authSvc } from "./auth.service";
import { toast } from "react-toastify";
import { AuthContext } from "../../context/AuthContext";
import LoadingBtn from "../../components/LoadingBtn";
const LoginPage = () => {
    const auth = useContext(AuthContext);
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();
    const [query, setQuery] = useSearchParams();

    const loginUserDTO = Yup.object({
        email: Yup.string().email().required(),
        password: Yup.string().required(),
    });

    const {
        control,
        handleSubmit,
        setError,
        formState: { errors },
    } = useForm({
        resolver: yupResolver(loginUserDTO),
    });

    const loginAction = async (credential) => {
        try {
            const response = await authSvc.loginUser(credential);
            localStorage.setItem("token", response.data.token);
            localStorage.setItem("refresh", response.data.refreshToken);

            auth.setAuth({
                loggedInUser: response.data.detail,
            });

            toast.success(`Welcome to ${response.data.detail.role} panel.`);
            if (query.get("redirectTo")) {
                navigate(query.get("redirectTo"));
            } else if (response.data.detail.role === "admin" || response.data.detail.role === "seller") {
                navigate("/" + response.data.detail.role);
            } else {
                navigate("/");
            }
        } catch (exception) {
            setErrorInfo(exception, setError);
        }
    };

    const checkLogin = () => {
        try {
            const token = localStorage.getItem("token");
            const user = JSON.parse(localStorage.getItem("user"));

            if (token && user) {
                toast.info("You are already logged in!");
                navigate("/" + user.role);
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
            <section className="bg-gray-50 dark:bg-gray-900 min-h-screen">
                <div className="flex flex-col items-center justify-center px-6 py-8 mx-auto md:h-[90vh] lg:py-0">
                    <div className="w-full bg-white rounded-lg shadow-md dark:border md:mt-0 sm:max-w-md xl:p-0 dark:bg-gray-800 dark:border-gray-700">
                        <div className="p-6 space-y-4 md:space-y-6 sm:p-8">
                            <h1 className="text-xl font-semibold leading-tight tracking-tight text-gray-900 md:text-2xl dark:text-white">Sign in to your account</h1>
                            <form onSubmit={handleSubmit(loginAction)} className="space-y-4 md:space-y-6">
                                <div>
                                    <InputLabelComponent htmlFor={"email"} label={"Email"} />
                                    <TextInputComponent errorMsg={errors?.email?.message} control={control} type="email" name={"email"} placeholder="Enter your email..." />
                                </div>
                                <div>
                                    <InputLabelComponent htmlFor={"password"} label={"Password"} />
                                    <ShowPasswordComponent
                                        errorMsg={errors?.password?.message}
                                        control={control}
                                        type="password"
                                        name={"password"}
                                        placeholder="Enter your password..."
                                        showPasswordField={true}
                                    />
                                </div>
                                <div className="flex items-center justify-between">
                                    <NavLink to={"/forgot-password"} className="text-sm font-medium text-blue-600 hover:underline dark:text-blue-500">
                                        Forgot password?
                                    </NavLink>
                                </div>

                                {loading ? <LoadingBtn /> : <SubmitButton label="Sign in" disableBtn={loading} />}

                                <p className="text-sm font-light text-gray-500 dark:text-gray-400">
                                    Don’t have an account yet?
                                    <NavLink to={"/sign-up"} className="font-medium text-blue-600 hover:underline dark:text-blue-500">
                                        {" "}
                                        Sign up
                                    </NavLink>
                                </p>
                            </form>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
};

export default LoginPage;
