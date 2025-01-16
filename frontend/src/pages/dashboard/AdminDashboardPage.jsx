import { Card } from "flowbite-react";
import React, { useEffect, useState } from "react";
import { FaUsers, FaShoppingBasket } from "react-icons/fa";
import { authSvc } from "../auth/auth.service";
import { productSvc } from "../product/ProductService";

const DashboardPage = () => {
    const [customers, setCustomers] = useState([]);
    const [sellers, setSellers] = useState([]);

    const [productsList, setProductList] = useState([]);
    const [search, setSearch] = useState();
    const [pagination, setPagination] = useState({
        totalData: 0,
        limit: 10,
        currentPage: 1,
        totalPage: 1,
    });

    const loadUsers = async () => {
        try {
            const response = await authSvc.getUsersByRole();
            const users = response.data;

            const customerUsers = users.filter((user) => user.role === "customer");
            const sellerUsers = users.filter((user) => user.role === "seller");

            setCustomers(customerUsers);
            setSellers(sellerUsers);
        } catch (exception) {
            console.error("Error loading users", exception);
        }
    };

    const loadProducts = async ({ page = null, limit = null, search = null }) => {
        try {
            const response = await productSvc.getProductList({ page: page, limit: limit, search: search });
            setProductList(response.data);
        } catch (exception) {}
    };

    useEffect(() => {
        loadUsers();
        loadProducts({
            page: null,
            search: null,
        });
    }, []);

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-8 min-h-screen">
            <div>
                <div className="rounded-lg bg-gradient-to-br from-gray-100 to-gray-200 hover:from-gray-200 hover:to-gray-300 dark:from-gray-800 dark:to-gray-700 dark:hover:from-gray-700 dark:hover:to-gray-600 transition-all hover:shadow-green-700 shadow-lg hover:shadow-xl transform hover:scale-105 duration-300">
                    <Card href="#" className="p-6">
                        <h5 className="flex items-center text-2xl font-semibold tracking-tight text-gray-900 dark:text-white">
                            <FaUsers className="mr-3 text-4xl text-gray-600 dark:text-gray-300" />
                            Sellers
                        </h5>
                        <p className="text-4xl font-bold text-gray-800 dark:text-gray-300 mt-2">{sellers.length}</p>
                    </Card>
                </div>
            </div>

            {sellers && customers ? (
                <></>
            ) : (
                <div>
                    <div className="rounded-lg bg-gradient-to-br from-gray-100 to-gray-200 hover:from-gray-200 hover:to-gray-300 dark:from-gray-800 dark:to-gray-700 dark:hover:from-gray-700 dark:hover:to-gray-600 transition-all hover:shadow-green-700 shadow-lg hover:shadow-xl transform hover:scale-105 duration-300">
                        <Card href="#" className="p-6">
                            <h5 className="flex items-center text-2xl font-semibold tracking-tight text-gray-900 dark:text-white">
                                <FaUsers className="mr-3 text-4xl text-gray-600 dark:text-gray-300" />
                                Customers
                            </h5>
                            <p className="text-4xl font-bold text-gray-800 dark:text-gray-300 mt-2">{customers.length}</p>
                        </Card>
                    </div>
                </div>
            )}

            <div>
                <div className="rounded-lg bg-gradient-to-br from-green-100 to-green-200 hover:from-green-200 hover:to-green-300 dark:from-green-800 dark:to-green-700 dark:hover:from-green-700 dark:hover:to-green-600 transition-all hover:shadow-green-700 shadow-lg hover:shadow-xl transform hover:scale-105 duration-300">
                    <Card href="#" className="p-6">
                        <h5 className="flex items-center text-2xl font-semibold tracking-tight text-gray-900 dark:text-white">
                            <FaShoppingBasket className="mr-3 text-4xl text-green-600 dark:text-green-300" />
                            Products
                        </h5>
                        <p className="text-4xl font-bold text-gray-800 dark:text-gray-300 mt-2">{productsList.length}</p>
                    </Card>
                </div>
            </div>
        </div>
    );
};

export default DashboardPage;
