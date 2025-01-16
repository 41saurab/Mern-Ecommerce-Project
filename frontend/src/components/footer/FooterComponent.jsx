import React from "react";
import { NavLink } from "react-router-dom";

const FooterComponent = () => {
    return (
        <footer className=" shadow  dark:bg-gray-800">
            <div className="w-full mx-auto max-w-screen-xl p-4 md:flex md:items-center md:justify-between">
                <span className="text-sm text-gray-500 sm:text-center dark:text-gray-400">&copy; 2023 All Rights Reserved.</span>
                <ul className="flex flex-wrap items-center mt-3 text-sm font-medium text-gray-500 dark:text-gray-400 sm:mt-0">
                    <li>
                        <NavLink to={"/about"} className="hover:underline me-4 md:me-6">
                            About
                        </NavLink>
                    </li>
                </ul>
            </div>
        </footer>
    );
};

export default FooterComponent;
