import React from "react";
import { FaCartPlus } from "react-icons/fa";
import { NavLink } from "react-router-dom";
import { MdFiberNew } from "react-icons/md";

const HomePorductGridComponent = ({ product }) => {
    return (
        <div className="rounded-lg bg-white p-6 shadow-sm dark:bg-gray-800 flex flex-col h-full relative">
            <div className="h-56 w-full">
                {Date.now() - new Date(product.createdAt).getTime() < 1 * 24 * 60 * 60 * 1000 && <MdFiberNew size={32} className="text-red-500 absolute top-2 left-2" />}
                <NavLink to={"/product/" + product.slug}>
                    <img
                        className="mx-auto h-full dark:hidden"
                        src={product.images[0] || "https://placehold.co/600x400/F1F1F1/000000?text=No+Image"}
                        onError={(e) => {
                            e.target.src = "https://placehold.co/600x400/F1F1F1/000000?text=No+Image";
                        }}
                        alt=""
                    />
                    <img
                        className="mx-auto hidden h-full dark:block"
                        src={product.images[0] || "https://placehold.co/600x400/000000/FFFFFF?text=No+Image"}
                        onError={(e) => {
                            e.target.src = "https://placehold.co/600x400/000000/FFFFFF?text=No+Image";
                        }}
                        alt=""
                    />
                </NavLink>
            </div>
            <div className="flex-grow pt-6">
                <div className="mb-4 flex items-center justify-between gap-4">
                    {product.discount ? (
                        <span className="me-2 rounded bg-gray-100 px-2.5 py-0.5 text-xs font-medium text-gray-800 dark:bg-gray-700 dark:text-gray-300">
                            Up to {product.discount}% off
                        </span>
                    ) : null}
                </div>
                <NavLink to={"/product/" + product.slug} className="truncate flex text-lg font-semibold leading-tight text-gray-900 hover:underline dark:text-gray-100">
                    {product.title}
                </NavLink>
                <div className="mt-4 items-center gap-4">
                    <p className="text-2xl font-extrabold leading-tight text-gray-900 dark:text-gray-100">
                        {new Intl.NumberFormat("np", {
                            style: "currency",
                            currency: "NPR",
                            currencySign: "standard",
                            currencyDisplay: "symbol",
                        }).format(product.actualAmt / 100)}
                    </p>
                </div>
            </div>
            <NavLink
                to={"/product/" + product.slug}
                type="button"
                className="mt-3 flex items-center justify-center rounded-lg bg-gray-800 px-5 py-2.5 text-sm font-medium text-white hover:bg-gray-700 focus:outline-none focus:ring-4 focus:ring-gray-300 dark:bg-gray-600 dark:hover:bg-gray-700 dark:focus:ring-gray-800"
            >
                <FaCartPlus className="mx-2 text-xl" />
                Add to cart
            </NavLink>
        </div>
    );
};

export default HomePorductGridComponent;
