import { Carousel } from "flowbite-react";
import React from "react";
const ProductCarouselComponent = ({ images }) => {
    return (
        <div className=" w-full  lg:max-w-lg mx-auto">
            <Carousel indicators={true}>
                {images.map((img, index) => (
                    <img key={index} src={img} className="w-[50%] h-full absolute object-contain block  -translate-x-1/2 -translate-y-1/2 top-1/2 left-1/2" alt="..." />
                ))}
            </Carousel>
        </div>
    );
};

export default ProductCarouselComponent;
