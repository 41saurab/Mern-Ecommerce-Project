import { NavLink } from "react-router-dom";

import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

import { Autoplay, Pagination, Navigation } from "swiper/modules";

const CarouselComponent = ({ data }) => {
    return (
        <Swiper
            spaceBetween={30}
            centeredSlides={true}
            autoplay={{
                delay: 2500,
                disableOnInteraction: false,
            }}
            pagination={{
                clickable: true,
            }}
            navigation={true}
            modules={[Autoplay, Pagination, Navigation]}
            className="mySwiper"
        >
            {data &&
                data.map((element, index) => (
                    <NavLink key={index} target="_blank" to={element.link} className="w-full relative block">
                        <SwiperSlide>
                            <img src={element.image} alt="" />
                        </SwiperSlide>
                    </NavLink>
                ))}
        </Swiper>
    );
};

export default CarouselComponent;
