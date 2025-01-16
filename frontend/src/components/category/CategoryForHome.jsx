import { useCallback, useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import { categorySvc } from "../../pages/categories/CategoryService";
import Marquee from "react-fast-marquee";
import Loading from "../loading/Loading";

const CategoryForHome = () => {
    const [categoryList, setCategoryList] = useState();
    const [loading, setLoading] = useState(true);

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

    return (
        <>
            {loading ? (
                <Loading />
            ) : (
                <section className="bg-neutral-100 dark:bg-neutral-900">
                    <div className="py-8 lg:py-16 mx-auto max-w-screen-xl px-4">
                        <h2 className="mb-8 lg:mb-16 text-3xl font-extrabold tracking-tight leading-tight text-center text-neutral-900 dark:text-neutral-200 md:text-4xl">
                            Categories
                        </h2>
                        <Marquee speed={50} gradient={false} pauseOnHover direction="right" autoFill>
                            <div className="flex gap-6 py-1  me-6">
                                {categoryList &&
                                    categoryList.map((category, index) => (
                                        <NavLink key={index} to={"/category/" + category.slug}>
                                            <div className="flex flex-col items-center justify-center bg-neutral-200 p-4 rounded-lg shadow-md hover:shadow-lg transform hover:scale-105 transition-transform dark:bg-neutral-800">
                                                <img className="mb-2 h-16 object-cover" src={category.image} alt={category.title} />
                                                <p className="text-center font-medium text-neutral-800 dark:text-neutral-200 text-sm">{category.title}</p>
                                            </div>
                                        </NavLink>
                                    ))}
                            </div>
                        </Marquee>
                    </div>
                </section>
            )}
        </>
    );
};

export default CategoryForHome;
