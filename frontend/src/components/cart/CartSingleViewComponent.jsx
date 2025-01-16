import React from "react";
import { IoCloseCircle } from "react-icons/io5";
import { NavLink } from "react-router-dom";
import { toast } from "react-toastify";
import { cartSvc } from "../../pages/cart/CartService";
import { useDispatch } from "react-redux";
import { getMyCartItems } from "../../stores/CartSlice";

const CartSingleViewComponent = ({ cartItem }) => {
    const dispatch = useDispatch();
    const deleteFromCart = async (e) => {
        try {
            const response = await cartSvc.updateCart({
                cartId: cartItem._id,
                quantity: 0,
            });

            toast.success("Item removed from cart successfully");
            dispatch(getMyCartItems());
        } catch (exception) {
            toast.error("Error while deleting");
        }
    };

    return (
        <div className="grid grid-cols-2">
            <div>
                <NavLink
                    to={"/product/" + cartItem.productId.slug}
                    className="flex truncate text-ellipsis text-sm font-semibold leading-none text-gray-900 dark:text-white hover:underline"
                >
                    {cartItem.productId.title}
                </NavLink>
                <p className="mt-0.5 truncate text-sm font-normal text-gray-500 dark:text-gray-400">
                    {new Intl.NumberFormat("np", {
                        style: "currency",
                        currency: "Npr",
                    }).format(cartItem.productId.actualAmt / 100)}
                </p>
            </div>

            <div className="flex items-center justify-end gap-6">
                <p className="text-sm font-normal leading-none text-gray-500 dark:text-gray-400">Qty: {cartItem.quantity}</p>

                <button
                    onClick={deleteFromCart}
                    data-tooltip-target="tooltipRemoveItem1a"
                    type="button"
                    className="text-red-600 hover:text-red-700 dark:text-red-500 dark:hover:text-red-600"
                >
                    <span className="sr-only"> Remove </span>
                    <IoCloseCircle className="h-4 w-4" />
                </button>
                <div
                    id="tooltipRemoveItem1a"
                    role="tooltip"
                    className="tooltip invisible absolute z-10 inline-block rounded-lg bg-gray-900 px-3 py-2 text-sm font-medium text-white opacity-0 shadow-sm transition-opacity duration-300 dark:bg-gray-700"
                >
                    Remove item
                    <div className="tooltip-arrow" data-popper-arrow></div>
                </div>
            </div>
        </div>
    );
};

export default CartSingleViewComponent;
