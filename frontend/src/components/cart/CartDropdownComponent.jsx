import React from "react";
import "flowbite";
import { FaShoppingCart } from "react-icons/fa";
import CartSingleViewComponent from "./CartSingleViewComponent";
import { useSelector } from "react-redux";
import { NavLink } from "react-router-dom";

const CartDropdownComponent = () => {
    const cartDetail = useSelector((root) => {
        return (
            root.cart || {
                cart: null,
                counter: 0,
            }
        );
    });
    return (
        <div className="flex items-center lg:space-x-4 mr-4">
            <button
                id="myCartDropdownButton1"
                data-dropdown-toggle="myCartDropdown1"
                type="button"
                className="relative inline-flex items-center rounded-lg p-2 bg-gray-200 hover:bg-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600 text-sm font-medium text-gray-900 dark:text-white"
            >
                <FaShoppingCart className="w-6 h-6 lg:mr-2" />
                {cartDetail.counter ? (
                    <span className="absolute top-0 right-0 transform translate-x-1/2 -translate-y-1/2 bg-red-600 text-white text-xs font-bold rounded-full px-2 py-0.5">
                        {cartDetail.counter}
                    </span>
                ) : null}
            </button>

            <div
                id="myCartDropdown1"
                className="hidden z-20 mx-auto max-w-sm space-y-4 overflow-hidden rounded-lg bg-white dark:bg-gray-800 shadow-lg border border-gray-200 dark:border-gray-700 p-4"
            >
                {cartDetail.cart?.length > 0 ? (
                    <>
                        {cartDetail.cart.map((cartItem, index) => (
                            <CartSingleViewComponent cartItem={cartItem} key={index} />
                        ))}
                        <NavLink
                            to="/cart"
                            className="inline-flex w-full items-center justify-center rounded-lg bg-blue-600 px-5 py-2 text-sm font-medium text-white hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 focus:outline-none focus:ring-4 focus:ring-blue-300 dark:focus:ring-blue-800"
                        >
                            View Cart
                        </NavLink>
                    </>
                ) : (
                    <p className="text-center text-gray-500 dark:text-gray-400">No items in cart.</p>
                )}
            </div>
        </div>
    );
};

export default CartDropdownComponent;
