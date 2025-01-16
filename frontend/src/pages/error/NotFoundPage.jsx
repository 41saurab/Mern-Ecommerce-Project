import React from "react";
import { NavLink } from "react-router-dom";

const NotFoundPage = ({ redirect }) => {
    return (
        <section className="bg-gray-100 dark:bg-gray-900 min-h-screen flex items-center">
            <div className="py-8 px-4 mx-auto max-w-screen-xl lg:py-16 lg:px-6">
                <div className="mx-auto max-w-screen-sm text-center">
                    <h1 className="mb-4 text-7xl tracking-tight font-extrabold lg:text-9xl text-red-800 dark:text-red-500">404</h1>
                    <p className="mb-4 text-3xl tracking-tight font-bold text-gray-800 dark:text-white">Something's missing.</p>
                    <p className="mb-4 text-lg font-light text-gray-600 dark:text-gray-400">Sorry, we can't find that page. You'll find lots to explore on the home page.</p>
                    <NavLink
                        to={redirect}
                        className="inline-flex text-gray-100 bg-gray-800 hover:bg-gray-700 focus:ring-4 focus:outline-none focus:ring-gray-400 font-medium rounded-lg text-sm px-5 py-2.5 text-center dark:text-gray-900 dark:bg-gray-200 dark:hover:bg-gray-300 dark:focus:ring-gray-500 my-4"
                    >
                        Go Back!
                    </NavLink>
                </div>
            </div>
        </section>
    );
};

export default NotFoundPage;
