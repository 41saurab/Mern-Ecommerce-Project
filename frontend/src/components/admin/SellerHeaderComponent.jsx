import { Avatar } from "flowbite-react";
import React, { useContext } from "react";
import { BiSolidDashboard } from "react-icons/bi";
import { NavLink } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";

const SellerHeaderComponent = () => {
    const { auth, setAuth } = useContext(AuthContext);
    const user = auth.loggedInUser;

    const DashboardHeading = ({ label }) => {
        return (
            <NavLink className="font-bold text-2xl flex items-center text-blue-600 hover:text-blue-700 transition-colors duration-300" to={"/admin"}>
                <BiSolidDashboard className="text-3xl mr-2" /> {label}
            </NavLink>
        );
    };

    return (
        <nav className="bg-white border-b border-gray-200 px-4 py-2.5 dark:bg-gray-800 dark:border-gray-700 fixed left-0 right-0 top-0 z-50">
            <div className="flex flex-wrap justify-between items-center">
                <DashboardHeading label={"Seller Dashboard Panel"} />

                <div className="flex items-center lg:order-2">
                    <div className="relative inline-block">
                        <p className="flex items-center text-gray-700 dark:text-gray-300 hover:text-blue-500 transition-colors duration-300">
                            <Avatar alt="User settings" img={user?.image} rounded />
                        </p>
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default SellerHeaderComponent;
