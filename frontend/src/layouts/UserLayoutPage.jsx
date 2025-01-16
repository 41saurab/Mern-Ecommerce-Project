import React, { useContext } from "react";
import { Outlet } from "react-router-dom";
import HeaderComponent from "../components/admin/HeaderComponent";
import SidebarComponent from "../components/admin/SidebarComponent";
import { DarkThemeToggle } from "flowbite-react";
import { AuthContext } from "../context/AuthContext";
import SellerHeaderComponent from "../components/admin/SellerHeaderComponent";
import SellerSidebarComponent from "../components/admin/SellerSidebarComponent";

const UserLayoutPage = () => {
    const {
        auth: { loggedInUser },
    } = useContext(AuthContext);
    return (
        <>
            {loggedInUser && loggedInUser.role === "admin" ? (
                <>
                    <div className="antialiased bg-primary-50 dark:bg-primary-900">
                        <HeaderComponent />

                        <SidebarComponent />

                        <main className="p-4 md:ml-64 h-auto pt-20 bg-gray-50 dark:bg-gray-900">
                            <Outlet />
                        </main>

                        <div className="z-50 fixed bottom-[5%] left-6">
                            <DarkThemeToggle className="dark:bg-gray-200 hover:bg-gray-800 dark:hover:bg-gray-200 dark:text-gray-800 bg-gray-800 text-white rounded-full p-3 shadow-md" />
                        </div>
                    </div>
                </>
            ) : loggedInUser && loggedInUser.role === "seller" ? (
                <>
                    <div className="antialiased bg-primary-50 dark:bg-primary-900">
                        <SellerHeaderComponent />

                        <SellerSidebarComponent />

                        <main className="p-4 md:ml-64 h-auto pt-20 bg-gray-50 dark:bg-gray-900">
                            <Outlet />
                        </main>

                        <div className="z-50 fixed bottom-[5%] left-6">
                            <DarkThemeToggle className="dark:bg-gray-200 hover:bg-gray-800 dark:hover:bg-gray-200 dark:text-gray-800 bg-gray-800 text-white rounded-full p-3 shadow-md" />
                        </div>
                    </div>
                </>
            ) : null}
        </>
    );
};

export default UserLayoutPage;
