import React from "react";
import HomeCarouselComponent from "../components/carousel/HomeCarouselComponent";
import BrandForHome from "../components/brand/BrandForHome";
import CategoryForHome from "../components/category/CategoryForHome";
import HomeProductList from "../components/product/HomeProductList";

const LandingPage = ({ name }) => {
    return (
        <>
            <HomeCarouselComponent />

            <BrandForHome />

            <CategoryForHome />

            <HomeProductList />
        </>
    );
};

export default LandingPage;
