import React, { useContext } from "react";
import { FaChartPie, FaHome, FaImage, FaShoppingBag, FaShoppingCart, FaSitemap, FaUser } from "react-icons/fa";
import { FaB, FaMessage } from "react-icons/fa6";
import { NavLink, useNavigate } from "react-router-dom";
import { CiLogout } from "react-icons/ci";
import { AuthContext } from "../../context/AuthContext";

const SellerSidebarComponent = () => {
    const navigate = useNavigate();
    const { auth, setAuth } = useContext(AuthContext);
    const user = auth.loggedInUser;

    const logout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("refresh");
        setAuth({
            loggedInUser: null,
        });
        localStorage.clear();
        navigate("/login");
    };

    return (
        <aside
            className="fixed top-0 left-0 z-40 w-64 h-screen pt-14 transition-transform -translate-x-full bg-white border-r border-gray-200 md:translate-x-0 dark:bg-gray-800 dark:border-gray-700"
            aria-label="Sidenav"
            id="drawer-navigation"
        >
            <div className="overflow-y-auto py-5 px-3 h-full bg-white dark:bg-gray-800">
                <ul className="space-y-2">
                    <li>
                        <NavLink
                            to="/"
                            className={({ isActive }) =>
                                `flex items-center p-2 text-base font-medium rounded-lg transition-colors duration-300  mb-1 ${
                                    isActive ? "text-white bg-gray-700 dark:bg-gray-600" : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                                }`
                            }
                        >
                            <FaHome className="w-6 h-6" />
                            <span className="ml-3">Home</span>
                        </NavLink>
                        <NavLink
                            to="/seller/dashboard"
                            className={({ isActive }) =>
                                `flex items-center p-2 text-base font-medium rounded-lg transition-colors duration-300 my-1 ${
                                    isActive ? "text-white bg-gray-700 dark:bg-gray-600" : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                                }`
                            }
                        >
                            <FaChartPie className="w-6 h-6" />
                            <span className="ml-3">Dashboard</span>
                        </NavLink>

                        <NavLink
                            to="/seller/banner"
                            className={({ isActive }) =>
                                `flex items-center p-2 text-base font-medium rounded-lg transition-colors duration-300 my-1 ${
                                    isActive ? "text-white bg-gray-700 dark:bg-gray-600" : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                                }`
                            }
                        >
                            <FaImage className="w-6 h-6" />
                            <span className="ml-3">Banner</span>
                        </NavLink>

                        <NavLink
                            to="/seller/brand"
                            className={({ isActive }) =>
                                `flex items-center p-2 text-base font-medium rounded-lg transition-colors duration-300 my-1 ${
                                    isActive ? "text-white bg-gray-700 dark:bg-gray-600" : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                                }`
                            }
                        >
                            <FaB className="w-6 h-6" />
                            <span className="ml-3">Brand</span>
                        </NavLink>

                        <NavLink
                            to="/seller/category"
                            className={({ isActive }) =>
                                `flex items-center p-2 text-base font-medium rounded-lg transition-colors duration-300 my-1 ${
                                    isActive ? "text-white bg-gray-700 dark:bg-gray-600" : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                                }`
                            }
                        >
                            <FaSitemap className="w-6 h-6" />
                            <span className="ml-3">Category</span>
                        </NavLink>

                        <NavLink
                            to="/seller/product"
                            className={({ isActive }) =>
                                `flex items-center p-2 text-base font-medium rounded-lg transition-colors duration-300 my-1 ${
                                    isActive ? "text-white bg-gray-700 dark:bg-gray-600" : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                                }`
                            }
                        >
                            <FaShoppingBag className="w-6 h-6" />
                            <span className="ml-3">Products</span>
                        </NavLink>

                        <NavLink
                            to="/seller/orders"
                            className={({ isActive }) =>
                                `flex items-center p-2 text-base font-medium rounded-lg transition-colors duration-300 my-1 ${
                                    isActive ? "text-white bg-gray-700 dark:bg-gray-600" : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                                }`
                            }
                        >
                            <FaShoppingCart className="w-6 h-6" />
                            <span className="ml-3">Orders</span>
                        </NavLink>

                        <NavLink
                            to="/seller/chats"
                            className={({ isActive }) =>
                                `flex items-center p-2 text-base font-medium rounded-lg transition-colors duration-300 my-1 ${
                                    isActive ? "text-white bg-gray-700 dark:bg-gray-600" : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                                }`
                            }
                        >
                            <FaMessage className="w-6 h-6" />
                            <span className="ml-3">Chats</span>
                        </NavLink>

                        <NavLink
                            to={"/edit-profile/" + user._id}
                            className={({ isActive }) =>
                                `flex items-center p-2 text-base font-medium rounded-lg transition-colors duration-300 my-1 ${
                                    isActive ? "text-white bg-gray-700 dark:bg-gray-600" : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                                }`
                            }
                        >
                            <FaUser className="w-6 h-6" />
                            <span className="ml-3">User</span>
                        </NavLink>

                        <NavLink
                            to={"/login"}
                            onClick={logout}
                            className="flex items-center p-2 text-base font-medium rounded-lg transition-colors duration-300 my-1 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                        >
                            <CiLogout className="w-6 h-6" />
                            <span className="ml-3">Logout</span>
                        </NavLink>
                    </li>
                </ul>
            </div>
        </aside>
    );
};

export default SellerSidebarComponent;
