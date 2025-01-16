import React from "react";
import { IoIosArrowUp } from "react-icons/io";

export const PaginationInfoComponent = ({ total = 0, limit = 10, currentPage = 1 }) => {
    let start = (currentPage - 1) * limit + 1;
    let totalPage = Math.ceil(total / limit);
    let lastValue = 0;
    if ((currentPage === 1 && totalPage === 1) || totalPage === currentPage) {
        lastValue = total;
    } else {
        lastValue = currentPage * limit;
    }
    return (
        <span className="text-sm font-normal text-blue-600 dark:text-blue-400">
            Showing
            <span className="font-semibold text-blue-900 dark:text-white">
                {" "}
                {start} - {lastValue}{" "}
            </span>
            of <span className="font-semibold text-blue-900 dark:text-white">{total}</span>
        </span>
    );
};

export const PaginationComponent = ({ pagination, loadData }) => {
    return (
        <nav className="flex flex-col md:flex-row justify-between items-start md:items-center space-y-3 md:space-y-0 p-4" aria-label="Table navigation">
            <PaginationInfoComponent total={pagination.totalData} limit={pagination.limit} currentPage={pagination.currentPage} />
            <ul className="inline-flex items-stretch -space-x-px">
                {pagination.currentPage > 1 && (
                    <li>
                        <a
                            onClick={async (e) => {
                                e.preventDefault();
                                await loadData({ page: pagination.currentPage - 1 });
                            }}
                            className="flex items-center justify-center h-full py-1.5 px-3 ml-0 text-blue-500 bg-white rounded-l-lg border border-blue-300 hover:bg-blue-100 hover:text-blue-700 dark:bg-blue-800 dark:border-blue-700 dark:text-blue-400 dark:hover:bg-blue-700 dark:hover:text-white cursor-pointer"
                        >
                            <span className="sr-only">Previous</span>
                            <IoIosArrowUp className="-rotate-90 w-5 h-5 cursor-pointer" />
                        </a>
                    </li>
                )}

                {pagination.totalPage !== 1 && (
                    <>
                        {[...new Array(pagination.totalPage)].map((_, index) => (
                            <li key={index}>
                                <a
                                    onClick={async (e) => {
                                        e.preventDefault();
                                        await loadData({ page: index + 1 });
                                    }}
                                    className={`flex items-center justify-center text-sm py-2 px-3 leading-tight cursor-pointer ${
                                        pagination.currentPage === index + 1
                                            ? "text-white bg-blue-600 border-blue-600"
                                            : "text-blue-500 bg-white border-blue-300 hover:bg-blue-100 hover:text-blue-700 dark:bg-blue-800 dark:border-blue-700 dark:text-blue-400 dark:hover:bg-blue-700 dark:hover:text-white "
                                    }`}
                                >
                                    {index + 1}
                                </a>
                            </li>
                        ))}
                    </>
                )}

                {pagination.currentPage !== pagination.totalPage && (
                    <li>
                        <a
                            onClick={async (e) => {
                                e.preventDefault();
                                await loadData({ page: pagination.currentPage + 1 });
                            }}
                            className="flex items-center justify-center h-full py-1.5 px-3 leading-tight text-blue-500 bg-white rounded-r-lg border border-blue-300 hover:bg-blue-100 hover:text-blue-700 dark:bg-blue-800 dark:border-blue-700 dark:text-blue-400 dark:hover:bg-blue-700 dark:hover:text-white cursor-pointer"
                        >
                            <span className="sr-only">Next</span>
                            <IoIosArrowUp className="rotate-90 w-5 h-5 cursor-pointer" />
                        </a>
                    </li>
                )}
            </ul>
        </nav>
    );
};
