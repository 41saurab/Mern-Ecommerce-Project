import { Spinner } from "flowbite-react";
import React from "react";

const LoadingBtn = () => {
    return (
        <div className="bg-blue-600 text-center hover:bg-blue-700 text-white w-full px-6 py-2 rounded-md shadow-md transition duration-300 dark:bg-blue-700 dark:hover:bg-blue-800 dark:text-white">
            <Spinner className="text-white dark:text-white" />
        </div>
    );
};

export default LoadingBtn;
