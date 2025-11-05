import React from 'react';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';

const Pagination = ({ currentPage, totalPages, onPageChange }) => {
    if (totalPages <= 1) return null;

    const handlePrev = () => {
        if (currentPage > 1) {
            onPageChange(currentPage - 1);
        }
    };

    const handleNext = () => {
        if (currentPage < totalPages) {
            onPageChange(currentPage + 1);
        }
    };

    return (
        <div className="flex justify-center items-center space-x-4 mt-12">
            <button
                onClick={handlePrev}
                disabled={currentPage === 1}
                className="bg-secondary hover:bg-accent disabled:bg-gray-800 disabled:cursor-not-allowed text-white p-3 rounded-full transition-colors duration-200"
                aria-label="Previous Page"
            >
                <FaChevronLeft />
            </button>
            <span className="text-gray-300 font-medium">
                Page {currentPage} of {totalPages}
            </span>
            <button
                onClick={handleNext}
                disabled={currentPage === totalPages}
                className="bg-secondary hover:bg-accent disabled:bg-gray-800 disabled:cursor-not-allowed text-white p-3 rounded-full transition-colors duration-200"
                aria-label="Next Page"
            >
                <FaChevronRight />
            </button>
        </div>
    );
};

export default Pagination;