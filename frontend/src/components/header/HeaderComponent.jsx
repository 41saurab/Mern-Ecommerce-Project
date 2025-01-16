import { Avatar, Dropdown, Navbar } from "flowbite-react";
import React, { useCallback, useContext, useEffect, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { FaArrowRightToBracket, FaChevronDown } from "react-icons/fa6";
import { FaUserPlus } from "react-icons/fa";
import "flowbite";
import { AuthContext } from "../../context/AuthContext";
import CartDropdownComponent from "../cart/CartDropdownComponent";
import { categorySvc } from "../../pages/categories/CategoryService";

const HeaderComponent = () => {
    const navigate = useNavigate();
    const { auth, setAuth } = useContext(AuthContext);
    const user = auth.loggedInUser;

    const [loading, setLoading] = useState(true);
    const [categoryList, setCategoryList] = useState();

    const listForHome = useCallback(async () => {
        try {
            const response = await categorySvc.getForHomePage();
            setCategoryList(response.data);
        } catch (exception) {
            throw exception;
        } finally {
            setLoading(false);
        }
    });

    useEffect(() => {
        listForHome();
    }, []);

    const logout = (e) => {
        e.preventDefault();
        localStorage.removeItem("token");
        localStorage.removeItem("refresh");
        setAuth({
            loggedInUser: null,
        });
        localStorage.clear();
        navigate("/login");
    };

    return (
        <>
            {user && user.role === "customer" ? (
                <Navbar fluid className="bg-gray-100 dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 shadow-md">
                    <div className="container mx-auto flex items-center justify-between px-6 py-3">
                        <NavLink to="/">
                            <img src="../../../public/ecom_logo.jpg" className="h-12 w-20" alt="Logo" />
                        </NavLink>

                        <Navbar.Collapse>
                            <NavLink to="/" className="text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-300 font-medium">
                                Home
                            </NavLink>
                            <NavLink
                                to="/product"
                                className="text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-300 font-medium"
                            >
                                All Products
                            </NavLink>

                            <div className="relative inline-block">
                                <button
                                    id="dropdownDividerButton"
                                    data-dropdown-toggle="dropdownDivider"
                                    className="flex items-center text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-300"
                                    type="button"
                                >
                                    Categories
                                    <FaChevronDown className="ml-2 text-sm" />
                                </button>
                                <div id="dropdownDivider" className="absolute z-10 hidden mt-2 w-48 rounded-lg bg-white shadow-lg dark:bg-gray-700">
                                    <ul className="py-2 text-sm text-gray-700 dark:text-gray-200">
                                        {categoryList &&
                                            categoryList.map((category, index) => (
                                                <li key={index}>
                                                    <NavLink
                                                        to={`/category/${category.slug}`}
                                                        className="block px-4 py-2 text-gray-700 hover:bg-gray-200 dark:hover:bg-gray-500 dark:text-gray-300"
                                                    >
                                                        {category.title}
                                                    </NavLink>
                                                </li>
                                            ))}
                                    </ul>
                                </div>
                            </div>
                        </Navbar.Collapse>

                        <div className="flex items-center">
                            <CartDropdownComponent />
                            {user ? (
                                <>
                                    <Dropdown arrowIcon={false} inline label={<Avatar alt="User settings" img={user.image} rounded className="cursor-pointer" />}>
                                        <Dropdown.Header className="hover:bg-gray-200 dark:hover:bg-gray-500">
                                            <NavLink to={"/edit-profile/" + user._id}>
                                                <span className="block text-sm font-semibold text-gray-700  dark:text-gray-300">{user.name}</span>
                                                <span className="block text-sm text-gray-500 dark:text-gray-400">{user.email}</span>
                                            </NavLink>
                                        </Dropdown.Header>

                                        <li>
                                            <NavLink to={"/chats"} className="block px-4 py-2 text-gray-700 hover:bg-gray-200 dark:hover:bg-gray-500 dark:text-gray-300">
                                                Chats
                                            </NavLink>
                                        </li>
                                        <Dropdown.Divider />
                                        <li>
                                            <button
                                                onClick={logout}
                                                className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-200 dark:hover:bg-gray-500 dark:text-gray-300"
                                            >
                                                Logout
                                            </button>
                                        </li>
                                    </Dropdown>
                                </>
                            ) : (
                                <div className="flex items-center space-x-2">
                                    <NavLink to="/login">
                                        <span className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md flex items-center">
                                            Login
                                            <FaArrowRightToBracket className="ml-2" />
                                        </span>
                                    </NavLink>
                                    <NavLink to="/sign-up">
                                        <span className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-md flex items-center">
                                            Register
                                            <FaUserPlus className="ml-2" />
                                        </span>
                                    </NavLink>
                                </div>
                            )}
                            <Navbar.Toggle />
                        </div>
                    </div>
                </Navbar>
            ) : (
                <Navbar fluid className="bg-gray-100 dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 shadow-md">
                    <div className="container mx-auto flex items-center justify-between px-6 py-3">
                        <NavLink to="/">
                            <img src="../../../public/ecom_logo.jpg" className="h-12 w-20" alt="Logo" />
                        </NavLink>

                        <Navbar.Collapse>
                            <NavLink to="/" className="text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-300 font-medium">
                                Home
                            </NavLink>
                            <NavLink
                                to="/product"
                                className="text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-300 font-medium"
                            >
                                All Products
                            </NavLink>

                            <div className="relative inline-block">
                                <button
                                    id="dropdownDividerButton"
                                    data-dropdown-toggle="dropdownDivider"
                                    className="flex items-center text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-300"
                                    type="button"
                                >
                                    Categories
                                    <FaChevronDown className="ml-2 text-sm" />
                                </button>
                                <div id="dropdownDivider" className="absolute z-10 hidden mt-2 w-48 rounded-lg bg-white shadow-lg dark:bg-gray-700">
                                    <ul className="py-2 text-sm text-gray-700 dark:text-gray-200">
                                        {categoryList &&
                                            categoryList.map((category, index) => (
                                                <li key={index}>
                                                    <NavLink
                                                        to={`/category/${category.slug}`}
                                                        className="block px-4 py-2 text-gray-700 hover:bg-gray-200 dark:hover:bg-gray-500 dark:text-gray-300"
                                                    >
                                                        {category.title}
                                                    </NavLink>
                                                </li>
                                            ))}
                                    </ul>
                                </div>
                            </div>
                        </Navbar.Collapse>

                        <div className="flex items-center">
                            <CartDropdownComponent />
                            {user ? (
                                <>
                                    <Dropdown arrowIcon={false} inline label={<Avatar alt="User settings" img={user.image} rounded className="cursor-pointer" />}>
                                        <Dropdown.Header className="hover:bg-gray-200 dark:hover:bg-gray-500">
                                            <NavLink to={"/edit-profile/" + user._id}>
                                                <span className="block text-sm font-semibold text-gray-700  dark:text-gray-300">{user.name}</span>
                                                <span className="block text-sm text-gray-500 dark:text-gray-400">{user.email}</span>
                                            </NavLink>
                                        </Dropdown.Header>

                                        <li>
                                            <NavLink to={"/" + user.role} className="block px-4 py-2 text-gray-700 hover:bg-gray-200 dark:hover:bg-gray-500 dark:text-gray-300">
                                                Dashboard
                                            </NavLink>
                                        </li>
                                        <Dropdown.Divider />
                                        <li>
                                            <button
                                                onClick={logout}
                                                className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-200 dark:hover:bg-gray-500 dark:text-gray-300"
                                            >
                                                Logout
                                            </button>
                                        </li>
                                    </Dropdown>
                                </>
                            ) : (
                                <div className="flex items-center space-x-2">
                                    <NavLink to="/login">
                                        <span className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md flex items-center">
                                            Login
                                            <FaArrowRightToBracket className="ml-2" />
                                        </span>
                                    </NavLink>
                                    <NavLink to="/sign-up">
                                        <span className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-md flex items-center">
                                            Register
                                            <FaUserPlus className="ml-2" />
                                        </span>
                                    </NavLink>
                                </div>
                            )}
                            <Navbar.Toggle />
                        </div>
                    </div>
                </Navbar>
            )}
        </>
    );
};

export default HeaderComponent;
