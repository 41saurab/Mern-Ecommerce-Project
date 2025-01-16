export const SubmitButton = ({ label = "Submit", disableBtn = false, showCancel = false, resetLabel = "Cancel" }) => {
    return (
        <>
            <button
                disabled={disableBtn}
                type="submit"
                className={`${
                    showCancel ? "w-1/2" : "w-full "
                } text-white bg-blue-600 hover:bg-blue-700 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800`}
            >
                {label}
            </button>

            {showCancel ? (
                <>
                    <button
                        disabled={disableBtn}
                        type="reset"
                        className={`${
                            showCancel ? "w-1/2 " : "w-full "
                        } text-white bg-gray-600 hover:bg-gray-700 focus:ring-4 focus:outline-none focus:ring-gray-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center dark:bg-gray-600 dark:hover:bg-gray-700 dark:focus:ring-gray-800`}
                    >
                        {resetLabel}
                    </button>
                </>
            ) : (
                <></>
            )}
        </>
    );
};
