import React, { useContext, useEffect, useState } from "react";
import { NavLink, useNavigate, useParams } from "react-router-dom";
import Loading from "../../components/loading/Loading";
import NotFoundPage from "../error/NotFoundPage";
import { toast } from "react-toastify";
import { productSvc } from "./ProductService";
import ProductCarouselComponent from "../../components/product/ProductCarouselComponent";
import { FaCartPlus, FaStar, FaStarHalfAlt } from "react-icons/fa";
import HomePorductGridComponent from "../../components/product/HomePorductGridComponent";
import { AuthContext } from "../../context/AuthContext";
import ReviewForm from "../../components/product/ReviewForm";
import { cartSvc } from "../cart/CartService";
import { useDispatch } from "react-redux";
import { getMyCartItems } from "../../stores/CartSlice";
import { reviewSvc } from "./ReviewService";

const ProductDetailsPage = () => {
    const params = useParams();
    const [detail, setDetail] = useState();
    const [related, setRelated] = useState();
    const [loading, setLoading] = useState(true);
    const [quantity, setQuantity] = useState(1);
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const [averageRating, setAverageRating] = useState(0);
    const [totalReviews, setTotalReviews] = useState(0);

    const {
        auth: { loggedInUser },
    } = useContext(AuthContext);

    const loadReviews = async () => {
        try {
            const response = await reviewSvc.getReviewForProductBySlug(params.slug);

            if (response.data) {
                setAverageRating(response.data.averageRating);
                setTotalReviews(response.data.totalReviews);
            }
        } catch (exception) {}
    };

    const loadProductDetail = async () => {
        try {
            const response = await productSvc.getProductBySlug(params.slug);

            setDetail(response.data.detail);
            setRelated(response.data.related);
            setLoading(false);
        } catch (exception) {
            toast.error("Product could not be loaded");
            setLoading(false);
        }
    };

    useEffect(() => {
        loadReviews();
        loadProductDetail();
    }, [params]);

    const addToCart = async (e) => {
        try {
            e.preventDefault();
            if (!loggedInUser) {
                toast.warn("Please login first.");
                navigate("/login?redirectTo=/product/" + detail.slug);
            } else {
                const response = await cartSvc.addToCart({
                    productId: detail._id,
                    quantity: quantity,
                });
                toast.success("Product added to cart successfully");
                dispatch(getMyCartItems());
            }
        } catch (exception) {
            toast.error("An error occurred while adding to cart");
        }
    };

    return (
        <>
            {loading ? (
                <Loading />
            ) : detail ? (
                <div className="min-h-screen bg-gray-100 dark:bg-gray-900">
                    <section className="py-8 md:py-16">
                        <div className="container mx-auto max-w-screen-xl px-4">
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                                {detail.images && detail.images.length ? (
                                    <ProductCarouselComponent images={detail.images} />
                                ) : (
                                    <img src="https://placehold.co/600x400/F1F1F1/000000?text=No+Image" alt="No Image" className="rounded-lg" />
                                )}

                                <div>
                                    <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-100">{detail.title}</h1>
                                    <div className="flex items-center gap-4 mt-4">
                                        <p className="text-2xl font-semibold text-gray-800 dark:text-gray-100">
                                            {new Intl.NumberFormat("en", {
                                                style: "currency",
                                                currency: "NPR",
                                            }).format(detail.actualAmt / 100)}
                                        </p>
                                        {detail?.discount ? (
                                            <span className="text-base font-medium line-through text-gray-500 dark:text-gray-400">
                                                {new Intl.NumberFormat("en", {
                                                    style: "currency",
                                                    currency: "NPR",
                                                }).format(detail.price / 100)}
                                            </span>
                                        ) : (
                                            <></>
                                        )}
                                    </div>

                                    <div className="flex items-center gap-2 mt-4">
                                        <div className="flex">
                                            {Array(5)
                                                .fill(0)
                                                .map((_, idx) => {
                                                    if (averageRating >= idx + 1) {
                                                        return <FaStar key={idx} className="text-yellow-400" />;
                                                    } else if (averageRating >= idx + 0.5) {
                                                        return <FaStarHalfAlt key={idx} className="text-yellow-400" />;
                                                    } else {
                                                        return <FaStar key={idx} className="text-gray-300" />;
                                                    }
                                                })}
                                        </div>
                                        <p className="text-sm text-gray-600 dark:text-gray-400">({averageRating} / 5)</p>
                                        <p className="text-sm underline text-blue-500 dark:text-blue-400">
                                            {totalReviews} Review{totalReviews > 1 ? "s" : ""}
                                        </p>
                                    </div>

                                    <div className="mt-6 flex gap-4">
                                        <input
                                            type="number"
                                            min={1}
                                            value={quantity}
                                            onChange={(e) => setQuantity(+e.target.value)}
                                            className="w-16 p-2 text-center border dark:text-white border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-gray-500 dark:border-gray-700 dark:bg-gray-800"
                                        />

                                        <button
                                            onClick={addToCart}
                                            className="flex items-center px-5 py-2 text-sm font-medium text-white bg-gray-800 rounded-lg hover:bg-gray-700 focus:ring-4 focus:ring-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600"
                                        >
                                            <FaCartPlus className="mr-2" />
                                            Add to cart
                                        </button>
                                    </div>

                                    <hr className="my-6 border-gray-200 dark:border-gray-800" />

                                    <div dangerouslySetInnerHTML={{ __html: detail.description }} className="text-gray-700 dark:text-gray-300"></div>
                                </div>
                            </div>
                        </div>
                    </section>

                    <section className="py-10 md:py-20 bg-gray-200 dark:bg-gray-700">
                        <div className="container mx-auto max-w-screen-xl px-6 lg:px-12">
                            <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
                                <div className="lg:col-span-2">
                                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Feedbacks</h2>
                                    {loggedInUser ? (
                                        <div className="p-6 bg-white shadow-md rounded-lg dark:bg-gray-900">
                                            <ReviewForm productId={detail._id} />
                                        </div>
                                    ) : (
                                        <p className="p-6 bg-gray-50 rounded-lg border border-gray-200 dark:bg-gray-900 dark:border-gray-700 text-gray-700 dark:text-gray-300">
                                            To review this product,{" "}
                                            <NavLink className="underline text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 transition" to="/login">
                                                login
                                            </NavLink>{" "}
                                            first.
                                        </p>
                                    )}
                                </div>

                                <div className="lg:col-span-2">
                                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Related Products</h2>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        {related &&
                                            related.map((product, index) => (
                                                <HomePorductGridComponent key={index} product={product} className="transform hover:scale-105 transition-transform duration-300  " />
                                            ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>
                </div>
            ) : (
                <NotFoundPage />
            )}
        </>
    );
};

export default ProductDetailsPage;
