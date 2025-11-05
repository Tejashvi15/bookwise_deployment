import React, { useEffect } from 'react';
import { useBookApi } from '../hooks/useBookApi';
import { useSearchParams } from 'react-router-dom';
import BrowseHero from '../components/book_recom/BrowseHero';
import BookFilterForm from '../components/book_recom/BookFilterForm';
import BookResults from '../components/book_recom/BookResults';
import gridBackground from '../assets/grid-background.svg';

const BrowsePage = () => {
  const [searchParams] = useSearchParams();

  const {
    books,
    genres,
    isLoading,
    error,
    searchQuery,
    setSearchQuery,
    selectedGenre,
    setSelectedGenre,
    fetchBookList,
  } = useBookApi();

  useEffect(() => {
    const searchParam = searchParams.get('search');
    if (searchParam) {
      setSearchQuery(searchParam);
    }
  }, [searchParams, setSearchQuery]);

//  Fetch books on mount or when search query / genre changes
  useEffect(() => {
    fetchBookList();
  }, [fetchBookList, searchQuery, selectedGenre]);

  const handleSearchSubmit = () => {
    fetchBookList();
  };

  return (
    <div className="bg-primary text-white min-h-screen font-sans overflow-hidden relative">
      {/* Background grid pattern */}
      <div
        className="absolute inset-0 opacity-20 pointer-events-none"
        style={{
          backgroundImage: `url(${gridBackground})`,
          backgroundRepeat: 'repeat',
          backgroundSize: 'contain',
          maskImage: 'linear-gradient(to bottom, rgba(0,0,0,1), transparent 95%)',
        }}
      />

      <main className="relative container mx-auto px-6 py-12 z-10">
        {/* --- HERO SECTION --- */}
        <BrowseHero />

        {/* --- FILTER FORM SECTION --- */}
        <section
          className="max-w-6xl mx-auto mb-12 animate-fade-in-up"
          style={{ animationDelay: '0.5s' }}
        >
          <div className="bg-white/10 backdrop-blur-lg border border-white/10 rounded-2xl shadow-lg p-6 md:p-8">
            <BookFilterForm
              genres={genres}
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
              selectedGenre={selectedGenre}
              setSelectedGenre={setSelectedGenre}
              onSubmit={handleSearchSubmit}
            />
          </div>
        </section>

        {/* --- BOOK RESULTS SECTION --- */}
        <BookResults
          isLoading={isLoading}
          error={error}
          books={books}
          currentPage={1}
          totalPages={1}
          onPageChange={() => {}}
        />
      </main>
    </div>
  );
};

export default BrowsePage;
