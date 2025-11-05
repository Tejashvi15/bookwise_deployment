import React, { useState } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';
import { FiBookOpen } from 'react-icons/fi';
import Button from '../components/common/Button.js';
import gridBg from '../assets/grid-background.svg';

const AISummary = () => {
  // State management
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [summary, setSummary] = useState('');
  const [loading, setLoading] = useState(false);

  // API call for summary generation
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSummary('');
    try {
      const { data } = await axios.post('http://localhost:5000/api/ai-sum/generate-summary', {
        title,
        author,
      });
      setSummary(data.summary);
      toast.success('Summary generated successfully!');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to generate summary');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative">
      {/* ---------- HERO SECTION ---------- */}
      <section
        className="relative overflow-hidden pt-20 pb-24 md:pt-32 md:pb-32"
        style={{
          backgroundImage: `url(${gridBg})`,
          backgroundRepeat: 'repeat',
        }}
      >
        {/* Blue glow overlay */}
        <div className="absolute inset-0 bg-radial-gradient-blue" />

        {/* Content */}
        <div className="container mx-auto text-center relative z-10 flex flex-col items-center justify-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-secondary text-sm px-4 py-2 rounded-full mb-6 border border-gray-700 transition-shadow duration-300 hover:shadow-[0_0_15px_#252482]">
            <FiBookOpen className="text-accent" style={{ color: '#0FC9F5' }} />
            <span>AI-Powered Book Summaries</span>
          </div>

          {/* Title */}
          <h1 className="text-5xl md:text-7xl font-bold mb-4">
            Generate{' '}
            <span className="bg-gradient-to-r from-gradient-start to-gradient-end bg-clip-text text-transparent">
              Instant Summaries
            </span>
          </h1>

          {/* Subtitle */}
          <p className="max-w-2xl text-lg text-gray-400 mb-10 px-4">
            Get the essence of any book in seconds — just enter the title and author below to generate a concise, spoiler-free summary.
          </p>
        </div>

        {/* Gradient Fade Bottom */}
        <div className="absolute bottom-0 left-0 w-full h-40 bg-gradient-to-t from-primary to-transparent z-10"></div>
      </section>

      {/* ---------- FORM + SUMMARY SECTION ---------- */}
      <section className="bg-primary py-20 relative z-20">
        <div className="container mx-auto px-4">
          {/* Form Card */}
          <div className="max-w-2xl mx-auto bg-secondary p-10 rounded-2xl border border-gray-800 shadow-xl">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="title" className="block text-left text-gray-300 mb-2 font-medium">
                  Book Title
                </label>
                <input
                  id="title"
                  type="text"
                  value={title}
                  onChange={(e) => {
                    setTitle(e.target.value);
                    setSummary('');
                  }}
                  placeholder="e.g., The Midnight Library"
                  required
                  className="w-full bg-primary border border-gray-700 rounded-lg py-3 px-4 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-accent"
                />
              </div>

              <div>
                <label htmlFor="author" className="block text-left text-gray-300 mb-2 font-medium">
                  Author
                </label>
                <input
                  id="author"
                  type="text"
                  value={author}
                  onChange={(e) => {
                    setAuthor(e.target.value);
                    setSummary('');
                  }}
                  placeholder="e.g., Matt Haig"
                  required
                  className="w-full bg-primary border border-gray-700 rounded-lg py-3 px-4 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-accent"
                />
              </div>

              <Button type="submit" fullWidth disabled={loading}>
                {loading ? 'Generating...' : 'Generate Summary'}
              </Button>
            </form>
          </div>

          {/* Summary Output */}
          {summary && (
            <div className="max-w-4xl mx-auto mt-16 p-10 bg-secondary rounded-2xl border border-gray-800 shadow-xl animate-glow">
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 bg-primary rounded-lg border-2 border-[#0FC9F5]">
                  <FiBookOpen size={24} className="text-[#0FC9F5]" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-white">{title}</h2>
                  <p className="text-gray-400">by {author}</p>
                </div>
              </div>
              <p className="text-gray-300 leading-relaxed whitespace-pre-wrap">
                {summary}
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default AISummary;
