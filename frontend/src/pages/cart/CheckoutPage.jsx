import React, { useContext, useEffect, useState } from "react";
import { FaPaperPlane, FaRegCircleCheck } from "react-icons/fa6";
import { AuthContext } from "../../context/AuthContext";
import { useDispatch, useSelector } from "react-redux";
import { NavLink, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { InputLabelComponent, TextAreaComponent, TextInputComponent } from "../../components/form/InputComponent";
import { toast } from "react-toastify";
import { cartSvc } from "./CartService";
import { resetCart } from "../../stores/CartSlice";

const CheckoutPage = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const {
        control,
        handleSubmit,
        setError,
        formState: { errors },
        setValue,
    } = useForm();

    const {
        auth: { loggedInUser },
    } = useContext(AuthContext);

    const updateUserAddress = async () => {
        const geolocation = navigator.geolocation.getCurrentPosition(
            (position) => {
                return { lat: position.coords.latitude, long: position.coords.longitude };
            },
            (error) => {
                console.log(error);
            }
        );
    };

    useEffect(() => {
        if (loggedInUser) {
            setValue("name", loggedInUser.name);
            setValue("email", loggedInUser.email);
            setValue("gender", loggedInUser.gender);
            setValue("address", loggedInUser.address);
            setValue("telephone", loggedInUser.telephone);
        }
    }, [loggedInUser]);

    const cart = useSelector((state) => {
        return state.cart?.cart;
    });

    const [summary, setSummary] = useState({
        subTotal: 0,
        discount: 0,
        delivery: 0,
        tax: 0,
        total: 0,
    });

    useEffect(() => {
        let subTotal = 0;
        if (cart && cart.length) {
            cart.map((item) => {
                subTotal += +item.amount;
            });
        }

        if (subTotal > 0) {
            setSummary({
                subTotal: subTotal,
                discount: 0,
                delivery: 10000,
                tax: (subTotal + 10000) * 0.13,
                total: subTotal - 0 + 10000 + (subTotal + 10000) * 0.13,
            });
        }

        if (cart && cart.length === 0) {
            toast.error("Your cart is empty. Please add some products.");
            navigate("/product");
        }
    }, [cart]);

    const placeOrder = async (e) => {
        try {
            e.preventDefault();
            const payload = {
                cartId: cart.map((item) => item._id),
                discount: 0,
            };
            const response = await cartSvc.placeOrder(payload);
            dispatch(resetCart());
            toast.success("Payment successfully!");
            navigate("/product");
        } catch (exception) {
            toast.error("An error occurred while processing the order.");
        }
    };

    return (
        <section className="bg-white py-8 antialiased dark:bg-gray-900 md:py-16 min-h-screen">
            <div className="mx-auto max-w-screen-xl px-4 2xl:px-0">
                <ol className="items-center flex w-full max-w-2xl text-center text-sm font-medium text-gray-500 dark:text-gray-400 sm:text-base">
                    <li className="after:border-1 flex items-center text-primary-700 after:mx-6 after:hidden after:h-1 after:w-full after:border-b after:border-gray-200 dark:text-primary-500 dark:after:border-gray-700 sm:after:inline-block sm:after:content-[''] md:w-full xl:after:mx-10">
                        <span className="flex items-center after:mx-2 after:text-gray-200 after:content-['/'] dark:after:text-gray-500 sm:after:hidden">
                            <FaRegCircleCheck className="me-2 h-4 w-4 sm:h-5 sm:w-5 text-green-500" />
                            Cart
                        </span>
                    </li>

                    <li className="after:border-1 flex items-center text-primary-700 after:mx-6 after:hidden after:h-1 after:w-full after:border-b after:border-gray-200 dark:text-primary-500 dark:after:border-gray-700 sm:after:inline-block sm:after:content-[''] md:w-full xl:after:mx-10">
                        <span className="flex items-center after:mx-2 after:text-gray-200 after:content-['/'] dark:after:text-gray-500 sm:after:hidden">
                            <FaRegCircleCheck className="me-2 h-4 w-4 sm:h-5 sm:w-5 text-green-500" />
                            Checkout
                        </span>
                    </li>

                    <li className="flex shrink-0 items-center">
                        <FaRegCircleCheck className="me-2 h-4 w-4 sm:h-5 sm:w-5" />
                        Order summary
                    </li>
                </ol>

                <div className="mt-6 sm:mt-8 lg:flex lg:items-start lg:gap-12 xl:gap-16">
                    <div className="min-w-0 flex-1 space-y-8">
                        <div className="space-y-4">
                            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Delivery Details</h2>

                            <form onSubmit={handleSubmit(updateUserAddress)}>
                                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                    <div className="col-span-2">
                                        <InputLabelComponent htmlFor={"name"} label={"Full Name"} />
                                        <TextInputComponent control={control} readOnly={true} name={"name"} placeholder="Enter your name..." />
                                    </div>

                                    <div className="col-span-2">
                                        <InputLabelComponent htmlFor={"email"} label={"Email"} />
                                        <TextInputComponent control={control} name={"email"} placeholder="Enter your email..." readOnly={true} />
                                    </div>

                                    <div className="col-span-2">
                                        <InputLabelComponent htmlFor={"telephone"} label={"Phone"} />
                                        <TextInputComponent
                                            readOnly={true}
                                            errorMsg={errors?.telephone?.message}
                                            control={control}
                                            type="tel"
                                            name={"telephone"}
                                            placeholder="Enter your phone..."
                                        />
                                    </div>

                                    <div className="col-span-2">
                                        <InputLabelComponent htmlFor={"address"} label={"Address"} />
                                        <TextAreaComponent readOnly={true} errorMsg={errors?.address?.message} control={control} name={"address"} />
                                    </div>

                                    <div className="sm:col-span-2">
                                        <button
                                            type="submit"
                                            className="flex w-full items-center justify-center gap-2 rounded-lg border border-gray-200 bg-white px-5 py-2.5 text-sm font-medium text-gray-900 hover:bg-gray-100 hover:text-primary-700 focus:z-10 focus:outline-none focus:ring-4 focus:ring-gray-100 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white dark:focus:ring-gray-700"
                                        >
                                            <FaPaperPlane /> Add new address
                                        </button>
                                    </div>
                                </div>
                            </form>
                        </div>
                    </div>

                    <div className="mt-6 w-full space-y-6 sm:mt-8 lg:mt-0 lg:max-w-xs xl:max-w-md">
                        <div className="flow-root">
                            <div className="mx-auto mt-6 max-w-4xl flex-1 space-y-6 lg:mt-0 lg:w-full">
                                <div className="space-y-4 rounded-lg border border-gray-200 bg-white p-4 shadow-sm dark:border-gray-700 dark:bg-gray-800 sm:p-6">
                                    <p className="text-xl font-semibold text-gray-900 dark:text-white">Order Summary</p>

                                    <div className="space-y-4">
                                        <div className="space-y-2">
                                            <dl className="flex items-center justify-between gap-4">
                                                <dt className="text-base font-normal text-gray-500 dark:text-gray-400">Original Price</dt>
                                                <dd className="text-base font-medium text-gray-900 dark:text-white">
                                                    {new Intl.NumberFormat("np", {
                                                        style: "currency",
                                                        currency: "NPR",
                                                    }).format(summary.subTotal / 100)}
                                                </dd>
                                            </dl>

                                            <dl className="flex items-center justify-between gap-4">
                                                <dt className="text-base font-normal text-gray-500 dark:text-gray-400">Savings</dt>
                                                <dd className="text-base font-medium text-green-600 dark:text-green-400">
                                                    -
                                                    {new Intl.NumberFormat("np", {
                                                        style: "currency",
                                                        currency: "NPR",
                                                    }).format(summary.discount / 100)}
                                                </dd>
                                            </dl>

                                            <dl className="flex items-center justify-between gap-4">
                                                <dt className="text-base font-normal text-gray-500 dark:text-gray-400">Store Pickup</dt>
                                                <dd className="text-base font-medium text-gray-900 dark:text-white">
                                                    {new Intl.NumberFormat("np", {
                                                        style: "currency",
                                                        currency: "NPR",
                                                    }).format(summary.delivery / 100)}
                                                </dd>
                                            </dl>

                                            <dl className="flex items-center justify-between gap-4">
                                                <dt className="text-base font-normal text-gray-500 dark:text-gray-400">Tax</dt>
                                                <dd className="text-base font-medium text-gray-900 dark:text-white">
                                                    {new Intl.NumberFormat("np", {
                                                        style: "currency",
                                                        currency: "NPR",
                                                    }).format(summary.tax / 100)}
                                                </dd>
                                            </dl>
                                        </div>

                                        <dl className="flex items-center justify-between gap-4 border-t border-gray-200 pt-2 dark:border-gray-700">
                                            <dt className="text-base font-bold text-gray-900 dark:text-white">Total</dt>
                                            <dd className="text-base font-bold text-gray-900 dark:text-white">
                                                {new Intl.NumberFormat("np", {
                                                    style: "currency",
                                                    currency: "NPR",
                                                }).format(summary.total / 100)}
                                            </dd>
                                        </dl>
                                    </div>

                                    <button
                                        onClick={placeOrder}
                                        className="flex w-full items-center justify-center rounded-lg bg-gray-700 px-5 py-2.5 text-sm font-medium text-white hover:bg-gray-800 focus:outline-none focus:ring-4 focus:ring-gray-300 dark:bg-gray-600 dark:hover:bg-gray-700 dark:focus:ring-gray-500"
                                    >
                                        Pay
                                    </button>
                                    <p className="text-sm font-normal text-gray-500 dark:text-gray-400 text-center">
                                        One or more items in your cart require an account.{" "}
                                        <p href="#" title="" className="font-medium text-primary-700  dark:text-primary-500">
                                            <NavLink className="underline hover:text-blue-500">Sign in</NavLink> or{" "}
                                            <NavLink className="underline hover:text-blue-500">create an account</NavLink> now.
                                        </p>
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default CheckoutPage;
