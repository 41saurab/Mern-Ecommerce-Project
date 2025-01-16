import React, { useEffect, useState } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import { Flowbite } from "flowbite-react";
import { useDispatch } from "react-redux";

import LandingPage from "../pages/LandingPage";
import LoginPage from "../pages/auth/LoginPage";
import RegisterPage from "../pages/auth/RegisterPage";
import NotFoundPage from "../pages/error/NotFoundPage";
import HomeLayoutPage from "../layouts/HomeLayoutPage";
import UserLayoutPage from "../layouts/UserLayoutPage";
import AdminDashboardPage from "../pages/dashboard/AdminDashboardPage";
import BannerListPage from "../pages/banner/BannerListPage";
import BannerCreatePage from "../pages/banner/BannerCreatePage";
import BannerEditPage from "../pages/banner/BannerEditPage";
import BrandListPage from "../pages/brand/BrandListPage";
import BrandCreatePage from "../pages/brand/BrandCreatePage";
import BrandEditPage from "../pages/brand/BrandEditPage";
import CategoryListPage from "../pages/categories/CategoryListPage";
import CategoryCreatePage from "../pages/categories/CategoryCreatePage";
import CategoryEditPage from "../pages/categories/CategoryEditPage";
import ProductListPage from "../pages/product/ProductListPage";
import ProductCreatePage from "../pages/product/ProductCreatePage";
import ProductEditPage from "../pages/product/ProductEditPage";
import ProductDetailsPage from "../pages/product/ProductDetailsPage";
import AllProductsPage from "../pages/product/AllProductsPage";
import CartPage from "../pages/cart/CartPage";
import CheckoutPage from "../pages/cart/CheckoutPage";
import AllowedBy from "./rbacConfig";
import ThemeContext from "../context/ThemeContext";
import AuthProvider from "../context/AuthContext";
import { getMyCartItems } from "../stores/CartSlice";
import ProfileEditPage from "../pages/auth/ProfileEditPage";
import ProductByCategory from "../pages/categories/ProductByCategory";
import ProductByBrand from "../pages/brand/ProductByBrand";
import OrderPage from "../pages/cart/OrderPage";
import ChatPage from "../pages/chats/ChatPage";
import AboutPage from "../pages/AboutPage";

const RouterConfigComponent = () => {
    const [theme, setTheme] = useState("light");
    const dispatch = useDispatch();

    useEffect(() => {
        const token = localStorage.getItem("token") || null;
        if (token) {
            dispatch(getMyCartItems());
        }
    }, [dispatch]);

    return (
        <Flowbite theme={{ mode: "light" }}>
            <AuthProvider>
                <ThemeContext.Provider value={{ theme, setTheme }}>
                    <ToastContainer theme="dark" position="bottom-right" />
                    <BrowserRouter>
                        <Routes>
                            <Route path="/" element={<HomeLayoutPage />}>
                                <Route index element={<LandingPage />} />
                                <Route path="category/:slug" element={<ProductByCategory />} />
                                <Route path="brand/:slug" element={<ProductByBrand />} />
                                <Route path="product/:slug" element={<ProductDetailsPage />} />
                                <Route path="product" element={<AllProductsPage />} />
                                <Route path="cart" element={<CartPage />} />
                                <Route path="checkout" element={<CheckoutPage />} />
                                <Route path="edit-profile/:id" element={<ProfileEditPage />} />
                                <Route path="chats" element={<ChatPage />} />
                                <Route path="about" element={<AboutPage />} />
                            </Route>

                            <Route path="/admin" element={<AllowedBy role={["admin"]} component={<UserLayoutPage />} />}>
                                <Route index element={<AdminDashboardPage />} />
                                <Route path="dashboard" element={<AdminDashboardPage />} />
                                <Route path="banner" element={<BannerListPage />} />
                                <Route path="banner/create" element={<BannerCreatePage />} />
                                <Route path="banner/:id" element={<BannerEditPage />} />
                                <Route path="brand" element={<BrandListPage />} />
                                <Route path="brand/create" element={<BrandCreatePage />} />
                                <Route path="brand/:id" element={<BrandEditPage />} />
                                <Route path="category" element={<CategoryListPage />} />
                                <Route path="category/create" element={<CategoryCreatePage />} />
                                <Route path="category/:id" element={<CategoryEditPage />} />
                                <Route path="product" element={<ProductListPage />} />
                                <Route path="product/create" element={<ProductCreatePage />} />
                                <Route path="product/:id" element={<ProductEditPage />} />
                                <Route path="orders" element={<OrderPage />} />
                            </Route>

                            <Route path="/seller" element={<AllowedBy role={["seller"]} component={<UserLayoutPage />} />}>
                                <Route index element={<AdminDashboardPage />} />
                                <Route path="dashboard" element={<AdminDashboardPage />} />
                                <Route path="banner" element={<BannerListPage />} />
                                <Route path="banner/create" element={<BannerCreatePage />} />
                                <Route path="banner/:id" element={<BannerEditPage />} />
                                <Route path="brand" element={<BrandListPage />} />
                                <Route path="brand/create" element={<BrandCreatePage />} />
                                <Route path="brand/:id" element={<BrandEditPage />} />
                                <Route path="category" element={<CategoryListPage />} />
                                <Route path="category/create" element={<CategoryCreatePage />} />
                                <Route path="category/:id" element={<CategoryEditPage />} />
                                <Route path="product" element={<ProductListPage />} />
                                <Route path="product/create" element={<ProductCreatePage />} />
                                <Route path="product/:id" element={<ProductEditPage />} />
                                <Route path="orders" element={<OrderPage />} />
                                <Route path="chats" element={<ChatPage />} />
                            </Route>

                            <Route path="/login" element={<LoginPage />} />
                            <Route path="/sign-up" element={<RegisterPage />} />
                            <Route path="*" element={<NotFoundPage redirect="/" />} />
                        </Routes>
                    </BrowserRouter>
                </ThemeContext.Provider>
            </AuthProvider>
        </Flowbite>
    );
};

export default RouterConfigComponent;
