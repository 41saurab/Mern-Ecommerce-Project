import React, { useContext, useEffect, useState } from "react";
import { PageTitleComponent } from "../../components/admin/adminPageComponents/PageTitleComponent";
import { SearchFieldComponent } from "../../components/admin/adminPageComponents/SearchFieldComponent";
import { AddButtonComponent } from "../../components/admin/adminPageComponents/AddButtonComponent";
import TableSkeleton from "../../components/TableSkeleton";
import StatusComponent from "../../components/StatusComponent";
import { NavLink } from "react-router-dom";
import { FaPen, FaTrash } from "react-icons/fa";
import { PaginationComponent } from "../../components/pagination/PaginationInfoComponent";
import Swal from "sweetalert2";
import { toast } from "react-toastify";
import { productSvc } from "./ProductService";
import { AuthContext } from "../../context/AuthContext";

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

    const {
        auth: { loggedInUser },
    } = useContext(AuthContext);

    const loadData = async ({ page = 1, limit = 10, search = null }) => {
        try {
            const response = await productSvc.getProductList({ page: page, limit: limit, search: search });

            setDataList(response.data);
            setPagination({
                totalData: response.options.totalData,
                limit: response.options.limit,
                currentPage: response.options.page,
                totalPage: Math.ceil(response.options.totalData / response.options.limit),
            });
        } catch (exception) {
            toast.error("Error loading products");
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

    useEffect(() => {
        loadData({
            page: 1,
            limit: 10,
        });
    }, []);

    return (
        <section className="bg-gray-100 dark:bg-gray-900 min-h-screen">
            <PageTitleComponent pageTitle={"Product List Page"} />

            <div className="mx-auto px-4 lg:px-12 my-4">
                <div className="bg-white dark:bg-gray-800 shadow-lg rounded-lg overflow-hidden">
                    <div className="flex flex-col md:flex-row items-center justify-between p-6 bg-gray-50 dark:bg-gray-700">
                        <div className="w-full md:w-1/2">
                            <SearchFieldComponent loading={loading} setSearch={setSearch} />
                        </div>
                        <div className="w-full md:w-auto flex flex-col md:flex-row space-y-3 md:space-y-0 items-center md:space-x-3 mt-4 md:mt-0">
                            <AddButtonComponent url={"/admin/product/create"} btnName={"Add Product"} />
                        </div>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full text-sm text-left text-gray-600 dark:text-gray-300 ">
                            <thead className="text-xs text-gray-800 uppercase bg-gray-200 dark:bg-gray-600 dark:text-gray-200">
                                <tr>
                                    <th scope="col" className="px-6 py-4">
                                        Name
                                    </th>
                                    <th scope="col" className="px-6 py-4">
                                        Category
                                    </th>
                                    <th scope="col" className="px-6 py-4">
                                        Brand
                                    </th>
                                    <th scope="col" className="px-6 py-4">
                                        Price
                                    </th>
                                    <th scope="col" className="px-6 py-4">
                                        Status
                                    </th>
                                    <th scope="col" className="px-6 py-4">
                                        Slug
                                    </th>
                                    <th scope="col" className="px-6 py-4">
                                        Seller
                                    </th>
                                    <th scope="col" className="px-6 py-4 text-center">
                                        <span className="sr-only">Actions</span>
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                {loading ? (
                                    <TableSkeleton rows={5} cols={6} />
                                ) : dataList && dataList.length ? (
                                    dataList.map((row, index) => (
                                        <tr key={index} className="border-b dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-800">
                                            <th scope="row" className="px-6 py-3 font-medium text-gray-800 dark:text-white">
                                                {row.title}
                                            </th>
                                            <th scope="row" className="px-6 py-3 font-medium text-gray-800 dark:text-white">
                                                {row?.category?.title}
                                            </th>
                                            <th scope="row" className="px-6 py-3 font-medium text-gray-800 dark:text-white">
                                                {row?.brand?.title}
                                            </th>
                                            <th scope="row" className="px-6 py-3 font-medium text-gray-800 dark:text-white">
                                                {"Npr. " + row.actualAmt / 100}
                                            </th>
                                            <td className="px-6 py-3">
                                                <StatusComponent status={row.status} />
                                            </td>
                                            <td className="px-6 py-3">
                                                <NavLink to={"/product/" + row.slug} target="blank" className="text-blue-600 underline underline-offset-2">
                                                    {row.slug}
                                                </NavLink>
                                            </td>
                                            <td scope="row" className="px-6 py-3">
                                                {loggedInUser._id === row?.createdBy?._id ? <StatusComponent status={"Me"} /> : <StatusComponent status={row?.createdBy?.name} />}
                                            </td>

                                            {loggedInUser._id === row?.createdBy?._id ? (
                                                <>
                                                    {" "}
                                                    <td className="px-6 py-3 flex justify-center space-x-4">
                                                        <NavLink
                                                            to={"/admin/product/" + row._id}
                                                            className="py-2 px-3 rounded-lg bg-blue-600 hover:bg-blue-800 text-white transition"
                                                        >
                                                            <FaPen />
                                                        </NavLink>
                                                        <NavLink
                                                            to={"/admin/product/" + row._id}
                                                            onClick={(e) => {
                                                                e.preventDefault();
                                                                Swal.fire({
                                                                    title: "Are you sure?",
                                                                    text: `Delete: "${row.title}"`,
                                                                    icon: "warning",
                                                                    showCancelButton: true,
                                                                    confirmButtonColor: "#3085d6",
                                                                    cancelButtonColor: "#d33",
                                                                    confirmButtonText: `Yes, delete`,
                                                                }).then(async (result) => {
                                                                    if (result.isConfirmed) {
                                                                        await deleteData(row._id);
                                                                    }
                                                                });
                                                            }}
                                                            className="py-2 px-3 rounded-lg bg-red-600 hover:bg-red-800 text-white transition"
                                                        >
                                                            <FaTrash />
                                                        </NavLink>
                                                    </td>
                                                </>
                                            ) : (
                                                <td></td>
                                            )}
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan="6" className="px-6 py-3 text-center text-gray-500 dark:text-gray-400">
                                            No data found.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>

                    {!loading && (
                        <div className="p-6 bg-gray-50 dark:bg-gray-700">
                            <PaginationComponent pagination={pagination} />
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
};

export default ProductListPage;
