import React, { useEffect, useState } from "react";
import { PageTitleComponent } from "../../components/admin/adminPageComponents/PageTitleComponent";
import TableSkeleton from "../../components/TableSkeleton";
import { NavLink } from "react-router-dom";
import Swal from "sweetalert2";
import { toast } from "react-toastify";
import { productSvc } from "../product/ProductService";
import { cartSvc } from "./CartService";

const ProductListPage = () => {
    const [loading, setLoading] = useState(false);
    const [dataList, setDataList] = useState();
    const [search, setSearch] = useState();
    const [pagination, setPagination] = useState({
        totalData: 0,
        limit: 10,
        currentPage: 1,
        totalPage: 1,
    });

    const loadData = async () => {
        try {
            const response = await cartSvc.allOrders();

            setDataList(response.detail);
        } catch (exception) {
            toast.error("Error loading orders");
        }
    };

    useEffect(() => {
        const debounce = setTimeout(() => {
            loadData({
                page: 1,
                search: search,
            });
        }, 1500);

        return () => {
            clearTimeout(debounce);
        };
    }, [search]);

    const deleteData = async (id) => {
        try {
            const response = await productSvc.deleteProduct(id);
            loadData({
                page: 1,
                limit: 10,
            });
            toast.success("Product deleted successfully");
        } catch (exception) {
            toast.error("Error deleting product");
        }
    };

    useEffect(() => {
        loadData({
            page: 1,
            limit: 10,
        });
    }, []);

    return (
        <section className="bg-gray-100 dark:bg-gray-900 min-h-screen">
            <PageTitleComponent pageTitle={"Order Details"} />

            <div className="mx-auto px-4 lg:px-12 my-4">
                <div className="bg-white dark:bg-gray-800 shadow-lg rounded-lg overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm text-left text-gray-600 dark:text-gray-300">
                            <thead className="text-xs text-gray-800 uppercase bg-gray-200 dark:bg-gray-600 dark:text-gray-200">
                                <tr>
                                    <th scope="col" className="px-6 py-4">
                                        Order ID
                                    </th>
                                    <th scope="col" className="px-6 py-4">
                                        Buyer
                                    </th>
                                    <th scope="col" className="px-6 py-4">
                                        Quantity
                                    </th>
                                    <th scope="col" className="px-6 py-4">
                                        Amount
                                    </th>
                                    <th scope="col" className="px-6 py-4 text-center">
                                        <span className="sr-only">Actions</span>
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                {loading ? (
                                    <TableSkeleton rows={5} cols={5} />
                                ) : dataList && dataList.length ? (
                                    dataList.flatMap((order) =>
                                        order.detail.map((detail) => (
                                            <tr key={detail._id} className="border-b dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-800">
                                                <td className="px-6 py-3 font-medium text-gray-800 dark:text-white">{detail._id}</td>
                                                <td className="px-6 py-3 font-medium text-gray-800 dark:text-white">{order.buyer.name}</td>
                                                <td className="px-6 py-3 font-medium text-gray-800 dark:text-white">{detail.quantity}</td>
                                                <td className="px-6 py-3 font-medium text-gray-800 dark:text-white">{"NPR " + (detail.amount / 100).toFixed(2)}</td>

                                                <td className="px-6 py-3 flex justify-center space-x-4">
                                                    <NavLink
                                                        to={"/admin/category/" + detail._id}
                                                        onClick={(e) => {
                                                            e.preventDefault();
                                                            Swal.fire({
                                                                title: "Are you sure?",
                                                                text: `Delete: "${detail._id}"`,
                                                                icon: "warning",
                                                                showCancelButton: true,
                                                                confirmButtonColor: "#3085d6",
                                                                cancelButtonColor: "#d33",
                                                                confirmButtonText: `Yes, delete`,
                                                            }).then(async (result) => {
                                                                if (result.isConfirmed) {
                                                                    await deleteData(detail._id);
                                                                }
                                                            });
                                                        }}
                                                        className="py-2 px-3 rounded-lg bg-red-600 hover:bg-red-800 text-white transition"
                                                    >
                                                        Cancel
                                                    </NavLink>
                                                </td>
                                            </tr>
                                        ))
                                    )
                                ) : (
                                    <tr>
                                        <td colSpan="5" className="px-6 py-3 text-center text-gray-500 dark:text-gray-400">
                                            No details found.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ProductListPage;
