import { Badge } from "flowbite-react";
import React from "react";
import { ucFirst } from "../utilities/helpers";

const StatusComponent = ({ status }) => {
    return (
        <Badge
            color={status === "active" ? "success" : "failure"}
            className={`text-sm font-medium py-1 px-3 rounded-lg ${
                status === "active" ? "bg-green-500 text-white dark:bg-green-600 dark:text-white" : "bg-red-500 text-white dark:bg-red-700 dark:text-white"
            }`}
        >
            {ucFirst(status)}
        </Badge>
    );
};

export default StatusComponent;
