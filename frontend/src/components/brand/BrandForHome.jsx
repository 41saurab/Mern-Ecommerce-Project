import React, { useCallback, useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import Loading from "../loading/Loading";
import { brandSvc } from "../../pages/brand/BrandService";
import "flowbite";
import Marquee from "react-fast-marquee";

const BrandForHome = () => {
    const [brandList, setBrandList] = useState([]);
    const [loading, setLoading] = useState(true);

    const getBrands = useCallback(async () => {
        try {
            const response = await brandSvc.getForHomePage();
            setBrandList(response.data);
        } catch (exception) {
            throw exception;
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        getBrands();
    }, [getBrands]);

    return (
        <>
            {loading ? (
                <Loading />
            ) : (
                <section className="bg-neutral-100 dark:bg-neutral-900">
                    <div className="py-8 lg:py-16 mx-auto max-w-screen-xl px-4">
                        <h2 className="mb-8 lg:mb-16 text-3xl font-extrabold tracking-tight leading-tight text-center text-neutral-900 dark:text-neutral-200 md:text-4xl">
                            Shop by Brand
                        </h2>
                        <Marquee speed={50} gradient={false} pauseOnHover autoFill>
                            <div className="flex gap-6 py-1 me-6">
                                {brandList.map((brand, index) => (
                                    <NavLink key={index} to={`/brand/${brand.slug}`}>
                                        <div className="flex flex-col items-center justify-center bg-neutral-200 p-4 rounded-lg shadow-md hover:shadow-lg transform hover:scale-105 transition-transform dark:bg-neutral-800">
                                            <img className="mb-2 h-16 object-cover" src={brand.image} alt={brand.title} />
                                            <p className="text-center font-medium text-neutral-800 dark:text-neutral-200 text-sm">{brand.title}</p>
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

export default BrandForHome;
