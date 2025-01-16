import React, { useEffect, useState } from "react";
import { categorySvc } from "./CategoryService";
import { useParams } from "react-router-dom";
import HomePorductGridComponent from "../../components/product/HomePorductGridComponent";
import Loading from "../../components/loading/Loading";

const ProductByCategory = () => {
    const params = useParams();
    const [allData, setAllData] = useState([]);
    const [related, setAllRelated] = useState([]);
    const [loading, setLoading] = useState(true);

    const loadData = async () => {
        try {
            const response = await categorySvc.getCategoryBySlug(params.slug);

            setAllData(Array.isArray(response.data.detail) ? response.data.detail : []);
            setAllRelated(Array.isArray(response.data.products) ? response.data.products : []);
        } catch (exception) {
            toast.error("Product could not be loaded.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadData();
    }, [params]);

    return (
        <>
            <section className="bg-gray-50 py-8 antialiased dark:bg-gray-900 md:py-12 min-h-screen">
                <div className="mx-auto max-w-screen-xl px-4 2xl:px-0">
                    {loading ? (
                        <Loading />
                    ) : (
                        <>
                            {!allData.length && !related.length ? (
                                <div className="text-center text-gray-600 dark:text-gray-400">No products found in this category.</div>
                            ) : (
                                <div className="mb-4 grid gap-4 sm:grid-cols-2 md:mb-8 lg:grid-cols-3 xl:grid-cols-4">
                                    {allData.map((row, index) => (
                                        <HomePorductGridComponent product={row} key={`detail-${index}`} />
                                    ))}

                                    {related.map((row, index) => (
                                        <HomePorductGridComponent product={row} key={`related-${index}`} />
                                    ))}
                                </div>
                            )}
                        </>
                    )}
                </div>
            </section>
        </>
    );
};

export default ProductByCategory;
