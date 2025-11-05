import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useBookApi } from '../hooks/useBookApi';
import toast from 'react-hot-toast';

import Button from '../components/common/Button';
import { FiHeart } from 'react-icons/fi';
import gridBg from '../assets/grid-background.svg';

const FeedbackPage = () => {
  const [bookTitle, setBookTitle] = useState('');
  const [interactionType, setInteractionType] = useState('read');
  const [rating, setRating] = useState(5);

  const { user } = useAuth(); 
  const { submitUserInteraction, isLoading } = useBookApi();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!user) {
      toast.error('You must be logged in to submit feedback.');
      return;
    }

    const interactionData = {
      userId: user._id,
      bookTitle,
      interactionType,
      rating: Number(rating),
    };

    const toastId = toast.loading('Submitting your feedback...');

    try {
      await submitUserInteraction(interactionData);
      toast.success('Thank you! Your feedback has been recorded.', { id: toastId });
      
      setBookTitle('');
      setInteractionType('read');
      setRating(5);
    } catch (error) {
      toast.error(error.message || 'Submission failed. Please try again.', { id: toastId });
    }
  };

  return (
    <div className="relative bg-primary">
      {/* ---------- HERO SECTION ---------- */}
      <section
        className="relative overflow-hidden pt-20 pb-24 md:pt-32 md:pb-32"
        style={{
          backgroundImage: `url(${gridBg})`,
          backgroundRepeat: 'repeat',
        }}
      >
        <div className="absolute inset-0 bg-radial-gradient-blue" />
        <div className="container mx-auto text-center relative z-10 flex flex-col items-center justify-center">
          <div className="inline-flex items-center gap-2 bg-secondary text-sm px-4 py-2 rounded-full mb-6 border border-gray-700 transition-shadow duration-300 hover:shadow-[0_0_15px_#252482]">
            <FiHeart className="text-accent" style={{ color: '#0FC9F5' }} />
            <span>Improve Your Recommendations</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold mb-4">
            Share Your{' '}
            <span className="bg-gradient-to-r from-gradient-start to-gradient-end bg-clip-text text-transparent">
              Feedback
            </span>
          </h1>
          <p className="max-w-2xl text-lg text-gray-400 mb-10 px-4">
            Help us tailor your book recommendations by telling us what you've read, loved, or added to your wishlist.
          </p>
        </div>
        <div className="absolute bottom-0 left-0 w-full h-40 bg-gradient-to-t from-primary to-transparent z-10"></div>
      </section>

      {/* ---------- FORM SECTION ---------- */}
      <section className="bg-primary py-20 relative z-20">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto bg-secondary p-10 rounded-2xl border border-gray-800 shadow-xl">
            {!user ? (
                <div className="text-center">
                    <h2 className="text-2xl font-bold mb-4">Login Required</h2>
                    <p className="text-gray-400">Please log in or create an account to provide feedback and help us personalize your experience.</p>
                </div>
            ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="bookTitle" className="block text-left text-gray-300 mb-2 font-medium">
                    Book Title
                  </label>
                  <input
                    id="bookTitle"
                    type="text"
                    value={bookTitle}
                    onChange={(e) => setBookTitle(e.target.value)}
                    placeholder="e.g., The Hobbit"
                    required
                    className="w-full bg-primary border border-gray-700 rounded-lg py-3 px-4 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-accent"
                  />
                </div>
                <div>
                  <label htmlFor="interactionType" className="block text-left text-gray-300 mb-2 font-medium">
                    How did you interact with it?
                  </label>
                  <select
                    id="interactionType"
                    value={interactionType}
                    onChange={(e) => setInteractionType(e.target.value)}
                    className="w-full bg-primary border border-gray-700 rounded-lg py-3 px-4 text-white focus:outline-none focus:ring-2 focus:ring-accent"
                  >
                    <option value="read">I have read this</option>
                    <option value="favorite">This is a favorite</option>
                    <option value="wishlist">Added to my wishlist</option>
                    <option value="did_not_finish">Did not finish</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="rating" className="block text-left text-gray-300 mb-2 font-medium">
                    Your Rating (1-5)
                  </label>
                  <input
                    id="rating"
                    type="number"
                    min="1"
                    max="5"
                    value={rating}
                    onChange={(e) => setRating(e.target.value)}
                    required
                    className="w-full bg-primary border border-gray-700 rounded-lg py-3 px-4 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-accent"
                  />
                </div>
                <Button type="submit" fullWidth disabled={isLoading}>
                  {isLoading ? 'Submitting...' : 'Submit Feedback'}
                </Button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default FeedbackPage;