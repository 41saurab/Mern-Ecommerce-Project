const httpResponseStatus = {
    notFound: "NOT_FOUND",
    success: "SUCCESS_OK",
    unauthenticated: "UNAUTHENTICATED",
    internalServerError: "INTERNAL_SERVER_ERROR",
    validationFailed: "VALIDATION_FAILED",

    tokenExpired: "TOKEN_EXPIRED",

    user: {
        notActivate: "USER_NOT_ACTIVATED",
        credentialNotMatch: "CREDENTIAL_NOT_MATCH",
    },

    emptyRole: "ROLE_NOT_FOUND",
    roleShouldBeArray: "ROLE_SHOULD_BE_ARRAY",
    accessDenied: "ACCESS_DENIED",

    banner: {
        createSuccess: "BANNER_CREATE_SUCCESS",
        listAllSuccess: "BANNER_LIST_SUCCESS",
        getByIdSuccess: "BANNER_DETAIL_BY_ID",
        updateSuccess: "BANNER_UPDATE_SUCCESS",
        updateError: "BANNER_UPDATE_ERROR",
        deleteSuccess: "BANNER_DELETE_SUCCESS",
        deleteError: "BANNER_DELETE_ERROR",
        getForHomeSuccess: "HOME_BANNER_DATA",
    },

    brand: {
        createSuccess: "BRAND_CREATE_SUCCESS",
        listAllSuccess: "BRAND_LIST_SUCCESS",
        getByIdSuccess: "BRAND_DETAIL_BY_ID",
        updateSuccess: "BRAND_UPDATE_SUCCESS",
        updateError: "BRAND_UPDATE_ERROR",
        deleteSuccess: "BRAND_DELETE_SUCCESS",
        deleteError: "BRAND_DELETE_ERROR",
        getForHomeSuccess: "HOME_BRAND_DATA",
    },

    category: {
        createSuccess: "CATEGORY_CREATE_SUCCESS",
        listAllSuccess: "CATEGORY_LIST_SUCCESS",
        getByIdSuccess: "CATEGORY_DETAIL_BY_ID",
        updateSuccess: "CATEGORY_UPDATE_SUCCESS",
        updateError: "CATEGORY_UPDATE_ERROR",
        deleteSuccess: "CATEGORY_DELETE_SUCCESS",
        deleteError: "CATEGORY_DELETE_ERROR",
        getForHomeSuccess: "HOME_CATEGORY_DATA",
    },

    product: {
        createSuccess: "PRODUCT_CREATE_SUCCESS",
        listAllSuccess: "PRODUCT_LIST_SUCCESS",
        getByIdSuccess: "PRODUCT_DETAIL_BY_ID",
        updateSuccess: "PRODUCT_UPDATE_SUCCESS",
        updateError: "PRODUCT_UPDATE_ERROR",
        deleteSuccess: "PRODUCT_DELETE_SUCCESS",
        deleteError: "PRODUCT_DELETE_ERROR",
        getForHomeSuccess: "HOME_PRODUCT_DATA",
    },

    cart: {
        addSuccess: "CART_ADD_SUCCESS",
        listSuccess: "CART_LIST_SUCCESS",
        updateSuccess: "CART_UPDATE_SUCCESS",
        deleteSuccess: "CART_DELETE_SUCCESS",
        removeSuccess: "CART_REMOVE_SUCCESS",
        getByIdSuccess: "CART_DETAIL_BY_ID",
        checkoutSuccess: "CART_CHECKOUT_SUCCESS",
        checkoutError: "CART_CHECKOUT_ERROR",
        notFound: "CART_ITEM_NOT_FOUND",
        invalidQuantity: "CART_QUANTITY_INVALID",
        placeSuccess: "CART_ORDER_PLACE_SUCCESS",
    },
};

export default httpResponseStatus;
