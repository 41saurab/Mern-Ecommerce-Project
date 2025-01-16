import React, { useCallback, useEffect, useState } from "react";
import HomePorductGridComponent from "./HomePorductGridComponent";
import { productSvc } from "../../pages/product/ProductService";
import { NavLink } from "react-router-dom";

const HomeProductList = () => {
    const [listProduct, setListProduct] = useState();

    const loadProduct = useCallback(async () => {
        try {
            const response = await productSvc.getForHomePage();

            setListProduct(response.data);
        } catch (exception) {}
    });

    useEffect(() => {
        loadProduct();
    }, []);

    return (
        <section className="bg-gray-50 py-8 antialiased dark:bg-gray-900 md:py-12">
            <div className="mx-auto max-w-screen-xl px-4 2xl:px-0">
                <h2 className="mb-8 lg:mb-16 text-3xl font-extrabold tracking-tight leading-tight text-center text-gray-900 dark:text-gray-100 md:text-4xl">For you</h2>
                <div className="mb-4 grid gap-4 sm:grid-cols-2 md:mb-8 lg:grid-cols-3 xl:grid-cols-4">
                    {listProduct && listProduct.map((row, index) => <HomePorductGridComponent product={row} key={index} />)}
                </div>
                <div className="w-full text-center">
                    <NavLink
                        to={"/product"}
                        type="button"
                        className="rounded-lg border border-gray-300 bg-white px-5 py-2.5 text-sm font-medium text-gray-800 hover:bg-gray-100 hover:text-gray-600 focus:z-10 focus:outline-none focus:ring-4 focus:ring-gray-200 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700 dark:hover:text-gray-100 dark:focus:ring-gray-700"
                    >
                        Show more
                    </NavLink>
                </div>
            </div>
        </section>
    );
};

export default HomeProductList;
