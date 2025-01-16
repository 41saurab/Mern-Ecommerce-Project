import React from "react";
import { FaPlus } from "react-icons/fa";
import { NavLink } from "react-router-dom";

export const AddButtonComponent = ({ url, btnName }) => {
    return (
        <NavLink
            to={url}
            className="flex items-center justify-center text-white bg-blue-600 hover:bg-blue-700 focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-sm px-4 py-2 dark:bg-blue-500 dark:hover:bg-blue-600 focus:outline-none dark:focus:ring-blue-800"
        >
            <FaPlus className="mr-2" />
            {btnName}
        </NavLink>
    );
};
