import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import axiosInstance from "../../config/axiosConfig";
import CarouselComponent from "../CarouselComponent";

const HomeCarouselComponent = () => {
    const [image, setImage] = useState();

    const getBannerForHome = async () => {
        try {
            const response = await axiosInstance.get("/banner/home-banner");
            setImage(response.data);
        } catch (exception) {
            toast.error("Banner could not load.");
        }
    };

    useEffect(() => {
        getBannerForHome();
    }, []);

    return <>{image ? <CarouselComponent data={image} /> : <></>}</>;
};

export default HomeCarouselComponent;
