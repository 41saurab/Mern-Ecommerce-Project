import React, { useCallback, useEffect, useState } from "react";
import { productSvc } from "./ProductService";
import HomePorductGridComponent from "../../components/product/HomePorductGridComponent";

const AllProductsPage = () => {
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
        <>
            <section className="bg-gray-50 py-8 antialiased dark:bg-gray-900 md:py-12 min-h-screen">
                <div className="mx-auto max-w-screen-xl px-4 2xl:px-0">
                    <div className="mb-4 grid gap-4 sm:grid-cols-2 md:mb-8 lg:grid-cols-3 xl:grid-cols-4">
                        {listProduct && listProduct.map((row, index) => <HomePorductGridComponent product={row} key={index} />)}
                    </div>
                </div>
            </section>
        </>
    );
};

export default AllProductsPage;
