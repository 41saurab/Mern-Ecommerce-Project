import React, { useEffect, useState } from "react";
import { FaMinus, FaPlus, FaTimes } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import { cartSvc } from "./CartService";
import { getMyCartItems } from "../../stores/CartSlice";
import { NavLink, useNavigate } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa6";

const CartItems = ({ item }) => {
    const dispatch = useDispatch();
    const updateCart = async (qty = 1) => {
        try {
            const response = await cartSvc.updateCart({
                cartId: item._id,
                quantity: qty,
            });
            toast.success("Product removed.");
            dispatch(getMyCartItems());
        } catch (exception) {
            toast.error("Error updating cart");
        }
    };

    const addToCart = async () => {
        try {
            const response = await cartSvc.addToCart({
                productId: item.productId._id,
                quantity: 1,
            });
            dispatch(getMyCartItems());
            toast.success("Product added.");
        } catch (exception) {
            toast.error("Error updating cart");
        }
    };

    return (
        <div className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm dark:border-gray-700 dark:bg-gray-800 md:p-6">
            <div className="space-y-4 md:flex md:items-center md:justify-between md:gap-6 md:space-y-0 grid">
                <NavLink to={"/product/" + item.productId.slug} className="shrink-0 md:order-1">
                    <img
                        className="h-20 w-20 rounded-md object-cover "
                        src={item.productId.images[0] || "https://placehold.co/600x400/F1F1F1/000000?text=No+Image"}
                        alt={item.productId.title || "Product image"}
                        onError={(e) => {
                            e.target.src = "https://placehold.co/600x400/F1F1F1/000000?text=No+Image";
                        }}
                    />
                </NavLink>

                <div className="flex items-center justify-between md:order-3 md:justify-end ">
                    <div className="flex items-center">
                        <button
                            onClick={(e) => {
                                e.preventDefault();
                                updateCart();
                            }}
                            type="button"
                            className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-gray-300 bg-gray-100 hover:bg-gray-200 focus:ring-2 focus:ring-gray-200 dark:border-gray-600 dark:bg-gray-700 dark:hover:bg-gray-600 dark:focus:ring-gray-600"
                        >
                            <FaMinus className="h-4 w-4 text-gray-900 dark:text-white" />
                        </button>
                        <span className="mx-3 w-10 text-center text-sm font-medium text-gray-900 dark:text-white">{+item.quantity}</span>
                        <button
                            onClick={(e) => {
                                e.preventDefault();
                                addToCart(+item.quantity + 1);
                            }}
                            type="button"
                            className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-gray-300 bg-gray-100 hover:bg-gray-200 focus:ring-2 focus:ring-gray-200 dark:border-gray-600 dark:bg-gray-700 dark:hover:bg-gray-600 dark:focus:ring-gray-600"
                        >
                            <FaPlus className="h-4 w-4 text-gray-900 dark:text-white" />
                        </button>
                    </div>
                </div>

                <div className="text-end md:order-4">
                    <p className="text-lg font-bold text-gray-900 dark:text-white">
                        {new Intl.NumberFormat("np", {
                            style: "currency",
                            currency: "Npr",
                        }).format(item.amount / 100)}
                    </p>
                </div>

                <div className="w-full min-w-0 flex-1 space-y-4 md:order-2 md:max-w-md ">
                    <NavLink to={"/product/" + item.productId.slug} className=" text-lg font-medium text-gray-900 hover:underline dark:text-white">
                        {item.productId.title}
                    </NavLink>
                    <div className="flex items-center gap-4">
                        <button
                            onClick={(e) => {
                                updateCart(0);
                            }}
                            type="button"
                            className="inline-flex items-center text-sm font-medium text-red-600 hover:underline dark:text-red-500"
                        >
                            <FaTimes className="me-1.5 h-5 w-5" />
                            Remove
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

const CartPage = () => {
    const navigate = useNavigate();
    const cart = useSelector((root) => {
        return root?.cart?.cart;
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

        if (cart && cart.length <= 0) {
            toast.error("No items in cart. Add some items to the cart.");
            navigate("/product");
        }
    }, [cart]);

    return (
        <>
            {cart && cart.length === 0 ? (
                <section className="bg-white py-8 antialiased dark:bg-gray-900 md:py-16 min-h-screen text-center dark:text-white">
                    <div className="mx-auto max-w-screen-xl px-4 2xl:px-0">No Items in cart.</div>
                </section>
            ) : (
                <>
                    <section className="bg-white py-8 antialiased dark:bg-gray-900 md:py-16 min-h-screen">
                        <div className="mx-auto max-w-screen-xl px-4 2xl:px-0">
                            <h2 className="text-xl font-semibold text-gray-900 dark:text-white sm:text-2xl">Shopping Cart</h2>

                            {cart ? (
                                <>
                                    <div className="mt-6 sm:mt-8 md:gap-6 lg:flex lg:items-start xl:gap-8">
                                        <div className="mx-auto w-full flex-none lg:max-w-2xl xl:max-w-4xl">
                                            <div className="space-y-6">
                                                {cart.map((item, index) => (
                                                    <CartItems key={index} item={item} />
                                                ))}
                                            </div>
                                        </div>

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

                                                <NavLink
                                                    to={"/checkout"}
                                                    className="flex w-full items-center justify-center rounded-lg bg-gray-700 px-5 py-2.5 text-sm font-medium text-white hover:bg-gray-800 focus:outline-none focus:ring-4 focus:ring-gray-300 dark:bg-gray-600 dark:hover:bg-gray-700 dark:focus:ring-gray-500"
                                                >
                                                    Proceed to Checkout
                                                </NavLink>

                                                <div className="flex items-center justify-center gap-2">
                                                    <span className="text-sm font-normal text-gray-500 dark:text-gray-400"> or </span>
                                                    <NavLink
                                                        to={"/product"}
                                                        className="inline-flex items-center gap-2 text-sm font-medium text-gray-700 underline hover:no-underline dark:text-gray-400"
                                                    >
                                                        Continue Shopping
                                                        <FaArrowRight className="h-5 w-3" />
                                                    </NavLink>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </>
                            ) : (
                                <>No items in cart.</>
                            )}
                        </div>
                    </section>
                </>
            )}
        </>
    );
};

export default CartPage;
