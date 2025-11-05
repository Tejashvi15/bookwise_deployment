import React from 'react';
import BookCard from '../book_recom/BookCard';
import Pagination from '../common/Pagination';

const BookResults = ({ isLoading, error, books, currentPage, totalPages, onPageChange }) => {
    if (isLoading) {
        return (
            <div className="flex justify-center items-center h-64">
                <p className="text-xl animate-pulse">Loading books...</p>
            </div>
        );
    }

    if (error) {
        return <div className="text-center text-red-400 bg-secondary p-4 rounded-lg">{error}</div>;
    }

    if (books.length === 0) {
        return (
            <div className="text-center text-gray-400 bg-secondary/40 p-8 rounded-lg backdrop-blur-md">
                <h3 className="text-xl font-semibold">No Books Found</h3>
                <p>Try adjusting your search filters or check your spelling.</p>
            </div>
        );
    }

    return (
        <section className="animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
                {books.map((book) => (
                    <BookCard key={book.id || book.title} book={book} />
                ))}
            </div>
            <div className="mt-8">
                <Pagination
                    currentPage={currentPage}
                    totalPages={totalPages}
                    onPageChange={onPageChange}
                />
            </div>
        </section>
    );
};

export default BookResults;
