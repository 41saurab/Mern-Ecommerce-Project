import React, { useContext } from "react";
import HeaderComponent from "../components/header/HeaderComponent";
import { Outlet } from "react-router-dom";
import ThemeContext from "../context/ThemeContext";
import FooterComponent from "../components/footer/FooterComponent";
import { DarkThemeToggle } from "flowbite-react";

const HomeLayoutPage = () => {
    const themeValue = useContext(ThemeContext);

    return (
        <>
            <HeaderComponent />

            <div className="min-h-screen">
                <Outlet />
            </div>

            <div className="z-50 fixed bottom-[9%] right-6">
                <DarkThemeToggle className="dark:bg-gray-200 hover:bg-gray-800 dark:hover:bg-gray-200 dark:text-gray-800 bg-gray-800 text-white rounded-full p-3 shadow-md" />
            </div>
            <FooterComponent />
        </>
    );
};

export default HomeLayoutPage;
