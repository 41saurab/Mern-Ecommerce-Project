import React from "react";

const AboutPage = () => {
    return (
        <main className="container mx-auto px-6 py-16 bg-neutral-100 dark:bg-neutral-900 min-h-screen">
            <section className="text-center">
                <h2 className="text-4xl font-extrabold text-gray-800 dark:text-gray-100 mb-4">About Us</h2>
                <p className="text-gray-600 dark:text-gray-400 text-lg max-w-2xl mx-auto">
                    Welcome to <span className="font-semibold">Our eCommerce</span>, your one-stop shop for all things amazing! We’re dedicated to providing you with the best
                    online shopping experience, offering a wide variety of high-quality products, fast delivery, and exceptional customer service.
                </p>
            </section>

            <section className="mt-16">
                <div>
                    <h3 className="text-2xl font-bold text-gray-800 dark:text-gray-100 mb-4 text-center">Why Shop With Us?</h3>
                    <ul className="text-gray-600 dark:text-gray-400 space-y-4">
                        <li className="flex items-center justify-center">
                            <span className="text-green-500 dark:text-green-400 text-xl mr-2">✔</span>
                            High-quality products from trusted brands.
                        </li>
                        <li className="flex items-center justify-center">
                            <span className="text-green-500 dark:text-green-400 text-xl mr-2">✔</span>
                            User-friendly website for a smooth shopping experience.
                        </li>
                        <li className="flex items-center justify-center">
                            <span className="text-green-500 dark:text-green-400 text-xl mr-2">✔</span>
                            Fast and reliable delivery options.
                        </li>
                        <li className="flex items-center justify-center">
                            <span className="text-green-500 dark:text-green-400 text-xl mr-2">✔</span>
                            Exceptional customer service that’s here to help.
                        </li>
                    </ul>
                </div>
            </section>
        </main>
    );
};

export default AboutPage;
