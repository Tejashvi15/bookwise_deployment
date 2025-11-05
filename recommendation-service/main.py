"""
Book Recommendation System - FINAL PRODUCTION VERSION
College Minor Project - Ready for Demo

Features:
✅ Hybrid ML Algorithm (Collaborative + Content-based)
✅ Multi-genre Selection
✅ Smart Auto-complete
✅ User-friendly (no ID required)
✅ Simplified User Interaction Tracking
✅ Production-ready Error Handling

Author: Tejashvi Choudhary & Dhruv Sharma
"""

from fastapi import FastAPI, HTTPException, Query, Body
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from typing import List, Optional
import pandas as pd
import numpy as np
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity
from datetime import datetime
import logging

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

app = FastAPI(
    title="Book Recommendation System",
    description="ML-powered recommendations with hybrid filtering",
    version="3.0 - Final"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ============= GENRE MAPPING =============
GENRE_KEYWORDS = {
    "fiction": ["fiction", "novel"],
    "fantasy": ["fantasy", "magic", "magical", "wizard", "dragon", "epic"],
    "young-adult": ["young", "teen", "ya", "teenager"],
    "romance": ["romance", "love", "romantic"],
    "mystery": ["mystery", "detective", "crime", "murder", "thriller"],
    "science-fiction": ["science fiction", "sci-fi", "scifi", "space", "future"],
    "horror": ["horror", "scary", "ghost", "vampire"],
    "historical": ["historical", "history", "war", "medieval"],
    "contemporary": ["contemporary", "modern"],
    "classics": ["classic", "literature", "literary"],
    "adventure": ["adventure", "quest", "journey", "expedition"],
    "dystopian": ["dystopian", "dystopia", "apocalypse"],
    "paranormal": ["paranormal", "supernatural"],
    "thriller": ["thriller", "suspense", "psychological"],
    "biography": ["biography", "memoir", "autobiography"],
    "non-fiction": ["non-fiction", "nonfiction", "true story"],
    "children": ["children", "kids", "child"],
    "humor": ["humor", "comedy", "funny"],
    "poetry": ["poetry", "poem", "verse"],
    "graphic-novel": ["graphic", "comic", "manga"]
}

# ============= PYDANTIC MODELS =============
class BookResponse(BaseModel):
    """Book data returned to frontend"""
    book_id: int
    title: str
    authors: str
    average_rating: float
    ratings_count: int
    image_url: Optional[str] = ""

class UserInteractionSimple(BaseModel):
    """
    SIMPLIFIED User Interaction Model
    
    Example Usage:
    {
        "user_id": "user123",
        "book_title": "Harry Potter and the Philosopher's Stone",
        "interaction_type": "favorite",
        "rating": 5
    }
    """
    user_id: str = Field(..., description="User ID (e.g., 'user123')")
    book_title: str = Field(..., description="Book title user interacted with")
    interaction_type: str = Field(..., description="'view', 'favorite', or 'rate'")
    rating: Optional[int] = Field(None, ge=1, le=5, description="Rating 1-5 (optional)")

# ============= GLOBAL VARIABLES =============
books_df = None
ratings_df = None
tfidf_matrix = None
similarity_matrix = None
user_interactions = []  # Stores user activity
available_genres = {}

# ============= STARTUP =============
@app.on_event("startup")
async def startup_event():
    global books_df, ratings_df, tfidf_matrix, similarity_matrix, available_genres
    
    try:
        logger.info("🔄 Loading datasets...")
        books_df = pd.read_csv("data/books.csv", on_bad_lines='skip')
        ratings_df = pd.read_csv("data/ratings.csv", on_bad_lines='skip')
        
        # Clean data
        books_df = books_df.fillna("")
        books_df['average_rating'] = pd.to_numeric(books_df['average_rating'], errors='coerce').fillna(0)
        books_df['ratings_count'] = pd.to_numeric(books_df['ratings_count'], errors='coerce').fillna(0)
        
        # Popularity score algorithm
        books_df['popularity_score'] = np.where(
            books_df['ratings_count'] > 50,
            books_df['average_rating'] * np.log10(books_df['ratings_count'] + 1),
            books_df['average_rating'] * 0.5
        )
        
        # Analyze genres
        logger.info("🔄 Analyzing genres...")
        for genre, keywords in GENRE_KEYWORDS.items():
            count = 0
            for keyword in keywords:
                mask = (
                    books_df['title'].str.lower().str.contains(keyword, na=False, regex=False) |
                    books_df['original_title'].str.lower().str.contains(keyword, na=False, regex=False)
                )
                count = max(count, mask.sum())
            if count > 0:
                available_genres[genre] = int(count)
        
        # Build ML models
        logger.info("🔄 Building ML models...")
        books_df['enhanced_content'] = (
            books_df['title'].astype(str) + ' ' + 
            books_df['authors'].astype(str) + ' ' +
            books_df['original_title'].astype(str).fillna('')
        )
        
        tfidf = TfidfVectorizer(
            max_features=1000,
            stop_words='english',
            ngram_range=(1, 2),
            min_df=2
        )
        tfidf_matrix = tfidf.fit_transform(books_df['enhanced_content'])
        similarity_matrix = cosine_similarity(tfidf_matrix)
        
        logger.info(f"✅ System ready! {len(books_df)} books, {len(available_genres)} genres")
        
    except Exception as e:
        logger.error(f"❌ Error: {e}")
        raise

# ============= HELPER FUNCTIONS =============

def format_book(book_row, detailed=False) -> dict:
    """Format book data for API response"""
    try:
        basic_data = {
            'book_id': int(book_row['book_id']),
            'title': str(book_row['title']),
            'authors': str(book_row['authors']),
            'average_rating': round(float(book_row['average_rating']), 2),
            'ratings_count': int(book_row['ratings_count']),
            'image_url': str(book_row.get('image_url', ''))
        }
        
        if detailed:
            basic_data.update({
                'popularity_score': round(float(book_row['popularity_score']), 2),
                'small_image_url': str(book_row.get('small_image_url', '')),
                'language_code': str(book_row.get('language_code', '')),
                'isbn': str(book_row.get('isbn', '')),
                'publication_year': str(book_row.get('original_publication_year', ''))
            })
        
        return basic_data
    except:
        return {}

def smart_find_book_by_title(title: str, auto_complete: bool = True):
    """Smart fuzzy book search"""
    title_lower = title.lower().strip()
    
    # Exact match
    exact_match = books_df[books_df['title'].str.lower() == title_lower]
    if len(exact_match) > 0:
        return exact_match.iloc[0], None
    
    # Partial match
    contains_match = books_df[
        books_df['title'].str.lower().str.contains(title_lower, na=False, regex=False)
    ].nlargest(10, 'popularity_score')
    
    if len(contains_match) == 0:
        return None, None
    
    # Best match or suggestions
    best_match = contains_match.iloc[0]
    if len(contains_match) == 1 or best_match['title'].lower().startswith(title_lower):
        return best_match, None
    
    # Return suggestions
    if auto_complete:
        suggestions = [
            {
                "title": str(row['title']),
                "authors": str(row['authors']),
                "rating": round(float(row['average_rating']), 2)
            }
            for _, row in contains_match.head(5).iterrows()
        ]
        return None, suggestions
    
    return best_match, None

def smart_find_books_by_author(author: str, auto_complete: bool = True):
    """Smart fuzzy author search"""
    author_lower = author.lower().strip()
    
    author_books = books_df[
        books_df['authors'].str.lower().str.contains(author_lower, na=False, regex=False)
    ].nlargest(20, 'popularity_score')
    
    if len(author_books) == 0:
        return None, None
    
    # Check for exact match
    exact_authors = author_books[
        author_books['authors'].str.lower().str.contains(f" {author_lower} ", na=False, regex=False) |
        author_books['authors'].str.lower().str.startswith(author_lower) |
        author_books['authors'].str.lower().str.endswith(author_lower)
    ]
    
    if len(exact_authors) > 0:
        return exact_authors, None
    
    # Multiple authors - return suggestions
    unique_authors = author_books['authors'].unique()[:5]
    if len(unique_authors) > 1 and auto_complete:
        suggestions = [
            {
                "author": str(author_name),
                "book_count": int(len(author_books[author_books['authors'] == author_name]))
            }
            for author_name in unique_authors
        ]
        return None, suggestions
    
    return author_books, None

def find_books_by_genres(genres: List[str], limit: int = 50):
    """Find books matching multiple genres"""
    all_matches = pd.DataFrame()
    
    for genre in genres:
        genre_lower = genre.lower().replace(" ", "-")
        if genre_lower not in GENRE_KEYWORDS:
            continue
        
        keywords = GENRE_KEYWORDS[genre_lower]
        for keyword in keywords:
            mask = (
                books_df['title'].str.lower().str.contains(keyword, na=False, regex=False) |
                books_df['original_title'].str.lower().str.contains(keyword, na=False, regex=False)
            )
            matches = books_df[mask]
            all_matches = pd.concat([all_matches, matches])
    
    if len(all_matches) == 0:
        return None
    
    all_matches = all_matches.drop_duplicates(subset=['book_id'])
    all_matches = all_matches.nlargest(limit, 'popularity_score')
    return all_matches

def get_collaborative_recommendations(book_id: int, limit: int = 10) -> List[int]:
    """Collaborative filtering algorithm"""
    try:
        book_ratings = ratings_df[(ratings_df['book_id'] == book_id) & (ratings_df['rating'] >= 4)]
        if len(book_ratings) == 0:
            return []
        
        user_ids = book_ratings['user_id'].unique()[:100]
        similar_books = ratings_df[
            (ratings_df['user_id'].isin(user_ids)) & 
            (ratings_df['book_id'] != book_id) &
            (ratings_df['rating'] >= 4)
        ]
        
        book_scores = similar_books.groupby('book_id').agg({'rating': ['count', 'mean']}).reset_index()
        book_scores.columns = ['book_id', 'count', 'avg_rating']
        book_scores['score'] = book_scores['count'] * book_scores['avg_rating']
        
        return book_scores.nlargest(limit, 'score')['book_id'].tolist()
    except:
        return []

def get_content_recommendations(book_id: int, limit: int = 10) -> List[int]:
    """Content-based filtering algorithm"""
    try:
        idx = books_df[books_df['book_id'] == book_id].index
        if len(idx) == 0:
            return []
        
        idx = idx[0]
        scores = list(enumerate(similarity_matrix[idx]))
        scores = sorted(scores, key=lambda x: x[1], reverse=True)
        scores = scores[1:limit+1]
        
        return books_df.iloc[[i[0] for i in scores]]['book_id'].tolist()
    except:
        return []

def get_hybrid_recommendations(book_id: int, limit: int = 10) -> List[int]:
    """
    Hybrid recommendation algorithm
    Combines collaborative (60%) + content-based (40%)
    """
    collab_recs = get_collaborative_recommendations(book_id, limit * 2)
    content_recs = get_content_recommendations(book_id, limit * 2)
    
    combined_scores = {}
    
    # Collaborative: 60% weight
    for i, book in enumerate(collab_recs):
        combined_scores[book] = combined_scores.get(book, 0) + (len(collab_recs) - i) * 0.6
    
    # Content-based: 40% weight
    for i, book in enumerate(content_recs):
        combined_scores[book] = combined_scores.get(book, 0) + (len(content_recs) - i) * 0.4
    
    sorted_books = sorted(combined_scores.items(), key=lambda x: x[1], reverse=True)
    return [book_id for book_id, score in sorted_books[:limit]]

# ============= API ENDPOINTS =============

@app.get("/")
def home():
    """
    API Home - Information and Quick Start Guide
    """
    return {
        "name": "Book Recommendation System",
        "version": "3.0 - Production Ready",
        "status": "running",
        "algorithm": "Hybrid (Collaborative + Content-based Filtering)",
        "dataset": {
            "books": len(books_df) if books_df is not None else 0,
            "ratings": len(ratings_df) if ratings_df is not None else 0,
            "genres": len(available_genres)
        },
        "features": [
            "🎯 Smart book title search (fuzzy matching)",
            "👤 Smart author search (auto-suggestions)",
            "📚 Multiple genre filtering",
            "🤖 Hybrid ML recommendation algorithm",
            "📊 User interaction tracking"
        ],
        "quick_start": {
            "1_list_genres": "GET /genres",
            "2_search_books": "GET /search?query=harry",
            "3_get_recommendations": "GET /recommend-by-title?title=harry%20potter",
            "4_multiple_genres": "GET /recommend-by-genres?genres=fantasy,romance",
            "5_track_interaction": "POST /user/interact (see /docs for example)"
        },
        "documentation": "Visit /docs for interactive API documentation"
    }

@app.get("/health")
def health_check():
    """Health check endpoint"""
    return {
        "status": "healthy",
        "timestamp": datetime.now().isoformat(),
        "data_loaded": books_df is not None,
        "models_ready": similarity_matrix is not None
    }

# ============= GENRE ENDPOINTS =============

@app.get("/genres")
def list_available_genres():
    """
    📚 LIST ALL AVAILABLE GENRES
    Returns genres that exist in dataset with book counts
    
    Example Response:
    {
        "total_genres": 18,
        "genres": [
            {"id": "fantasy", "name": "Fantasy", "book_count": 1245},
            {"id": "romance", "name": "Romance", "book_count": 892}
        ]
    }
    """
    try:
        genre_list = []
        for genre, count in sorted(available_genres.items(), key=lambda x: x[1], reverse=True):
            display_name = genre.replace("-", " ").title()
            genre_list.append({
                "id": genre,
                "name": display_name,
                "book_count": count
            })
        
        return {
            "total_genres": len(genre_list),
            "genres": genre_list,
            "usage": "Use 'id' field in /recommend-by-genres endpoint"
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/recommend-by-genres")
def recommend_by_multiple_genres(
    genres: str = Query(
        ...,
        description="Comma-separated genre IDs from /genres endpoint",
        example="fantasy,romance,adventure"
    ),
    limit: int = Query(30, ge=1, le=100, description="Number of books to return")
):
    """
    📚 GET BOOKS MATCHING MULTIPLE GENRES
    
    Example: /recommend-by-genres?genres=fantasy,romance,adventure&limit=20
    
    Returns books that match ANY of the selected genres,
    sorted by popularity.
    """
    try:
        genre_list = [g.strip() for g in genres.split(',')]
        
        if len(genre_list) == 0:
            raise HTTPException(status_code=400, detail="Please provide at least one genre")
        
        # Validate genres
        invalid_genres = [g for g in genre_list if g not in GENRE_KEYWORDS]
        if invalid_genres:
            raise HTTPException(
                status_code=400,
                detail={
                    "error": f"Invalid genres: {', '.join(invalid_genres)}",
                    "available_genres": list(available_genres.keys())
                }
            )
        
        # Find books
        genre_books = find_books_by_genres(genre_list, limit)
        
        if genre_books is None or len(genre_books) == 0:
            raise HTTPException(
                status_code=404,
                detail=f"No books found matching genres: {', '.join(genre_list)}"
            )
        
        return {
            "genres": [g.replace("-", " ").title() for g in genre_list],
            "count": len(genre_books),
            "books": [format_book(row) for _, row in genre_books.iterrows()]
        }
        
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

# ============= RECOMMENDATION ENDPOINTS =============

@app.get("/recommend-by-title")
def recommend_by_title(
    title: str = Query(..., description="Book title (partial match works)", example="harry potter"),
    limit: int = Query(10, ge=1, le=30),
    method: str = Query("hybrid", description="hybrid, collaborative, or content")
):
    """
    🎯 SMART BOOK RECOMMENDATIONS
    
    Examples:
    - Incomplete: /recommend-by-title?title=harr  →  Suggests "Harry Potter..."
    - Complete: /recommend-by-title?title=harry potter  →  Returns recommendations
    
    Auto-complete is built-in! No separate endpoint needed.
    """
    try:
        # Smart search with auto-complete
        book, suggestions = smart_find_book_by_title(title)
        
        # Return suggestions if multiple matches
        if suggestions is not None:
            return {
                "status": "suggestions",
                "message": f"Multiple books found matching '{title}'",
                "suggestions": suggestions,
                "tip": "Choose a title and search again"
            }
        
        # No book found
        if book is None:
            raise HTTPException(
                status_code=404,
                detail=f"No book found matching '{title}'"
            )
        
        # Get recommendations
        book_id = int(book['book_id'])
        
        if method == "hybrid":
            rec_ids = get_hybrid_recommendations(book_id, limit)
            explanation = f"Hybrid algorithm (60% collaborative + 40% content-based)"
        elif method == "collaborative":
            rec_ids = get_collaborative_recommendations(book_id, limit)
            explanation = f"Based on what similar readers enjoyed"
        elif method == "content":
            rec_ids = get_content_recommendations(book_id, limit)
            explanation = f"Based on book content similarity"
        else:
            raise HTTPException(status_code=400, detail="Invalid method")
        
        recommended_books = books_df[books_df['book_id'].isin(rec_ids)]
        
        return {
            "status": "success",
            "based_on_book": {
                "title": str(book['title']),
                "authors": str(book['authors']),
                "rating": round(float(book['average_rating']), 2)
            },
            "method": method,
            "explanation": explanation,
            "count": len(recommended_books),
            "recommendations": [format_book(row) for _, row in recommended_books.iterrows()]
        }
        
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/recommend-by-author")
def recommend_by_author(
    author: str = Query(..., description="Author name (partial match works)", example="rowling"),
    limit: int = Query(10, ge=1, le=30)
):
    """
    👤 SMART AUTHOR RECOMMENDATIONS
    
    Examples:
    - Incomplete: /recommend-by-author?author=row  →  Suggests "J.K. Rowling"
    - Complete: /recommend-by-author?author=rowling  →  Returns recommendations
    """
    try:
        # Smart author search
        author_books, suggestions = smart_find_books_by_author(author)
        
        # Return suggestions
        if suggestions is not None:
            return {
                "status": "suggestions",
                "message": f"Multiple authors found matching '{author}'",
                "suggestions": suggestions,
                "tip": "Choose an author and search again"
            }
        
        # No author found
        if author_books is None:
            raise HTTPException(
                status_code=404,
                detail=f"No books found by author '{author}'"
            )
        
        # Get recommendations
        top_book = author_books.iloc[0]
        book_id = int(top_book['book_id'])
        
        rec_ids = get_hybrid_recommendations(book_id, limit)
        recommended_books = books_df[books_df['book_id'].isin(rec_ids)]
        
        return {
            "status": "success",
            "author": author,
            "books_by_author": len(author_books),
            "based_on_book": {
                "title": str(top_book['title']),
                "authors": str(top_book['authors'])
            },
            "count": len(recommended_books),
            "recommendations": [format_book(row) for _, row in recommended_books.iterrows()],
            "other_books_by_author": [
                {"title": str(row['title']), "rating": round(float(row['average_rating']), 2)}
                for _, row in author_books.head(3).iterrows()
            ]
        }
        
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

# ============= STANDARD ENDPOINTS =============

@app.get("/search")
def search_books(
    query: str = Query(..., description="Search query", example="harry"),
    limit: int = Query(20, ge=1, le=100)
):
    """Search books by title or author"""
    try:
        q = query.lower()
        mask = (
            books_df['title'].str.lower().str.contains(q, na=False, regex=False) |
            books_df['authors'].str.lower().str.contains(q, na=False, regex=False)
        )
        results = books_df[mask].nlargest(limit, 'popularity_score')
        
        return {
            "query": query,
            "count": len(results),
            "books": [format_book(row) for _, row in results.iterrows()]
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/top-books")
def get_top_books(limit: int = Query(20, ge=1, le=100)):
    """Get top-rated books"""
    try:
        top = books_df[books_df['ratings_count'] >= 100].nlargest(limit, 'popularity_score')
        return {
            "count": len(top),
            "books": [format_book(row) for _, row in top.iterrows()]
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/trending")
def get_trending_books(limit: int = Query(20, ge=1, le=100)):
    """Get most popular books"""
    try:
        trend = books_df[books_df['ratings_count'] > 1000].nlargest(limit, 'ratings_count')
        return {
            "count": len(trend),
            "books": [format_book(row) for _, row in trend.iterrows()]
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/book/{book_id}")
def get_book_details(book_id: int):
    """Get detailed book information"""
    try:
        book = books_df[books_df['book_id'] == book_id]
        if len(book) == 0:
            raise HTTPException(status_code=404, detail="Book not found")
        
        book_data = format_book(book.iloc[0], detailed=True)
        book_ratings = ratings_df[ratings_df['book_id'] == book_id]
        book_data['rating_distribution'] = {
            'total': len(book_ratings),
            '5_star': int((book_ratings['rating'] == 5).sum()),
            '4_star': int((book_ratings['rating'] == 4).sum()),
            '3_star': int((book_ratings['rating'] == 3).sum()),
            '2_star': int((book_ratings['rating'] == 2).sum()),
            '1_star': int((book_ratings['rating'] == 1).sum()),
        }
        
        return book_data
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/stats")
def get_statistics():
    """Get system statistics"""
    try:
        return {
            "total_books": int(len(books_df)),
            "total_ratings": int(len(ratings_df)),
            "total_genres": len(available_genres),
            "unique_users": int(ratings_df['user_id'].nunique()),
            "average_rating": float(round(books_df['average_rating'].mean(), 2)),
            "user_interactions_tracked": len(user_interactions),
            "algorithm": "Hybrid (60% Collaborative + 40% Content-based)"
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

# ============= USER INTERACTION (SIMPLIFIED) =============

@app.post("/user/interact")
def track_user_interaction(interaction: UserInteractionSimple = Body(...)):
    """
    📊 TRACK USER INTERACTION (SIMPLIFIED)
    
    Purpose: Track user behavior for future personalized recommendations
    
    Example Input:
    {
        "user_id": "user123",
        "book_title": "Harry Potter and the Philosopher's Stone",
        "interaction_type": "favorite",
        "rating": 5
    }
    
    Interaction Types:
    - "view" : User viewed book details
    - "favorite" : User added to favorites
    - "rate" : User rated the book (include rating 1-5)
    
    Example Output:
    {
        "status": "success",
        "message": "Interaction recorded",
        "book_found": "Harry Potter and the Philosopher's Stone",
        "book_id": 1,
        "timestamp": "2025-10-24T15:30:00"
    }
    """
    try:
        # Find the book by title
        book, _ = smart_find_book_by_title(interaction.book_title, auto_complete=False)
        
        if book is None:
            raise HTTPException(
                status_code=404,
                detail=f"Book '{interaction.book_title}' not found"
            )
        
        # Store interaction
        interaction_data = {
            "user_id": interaction.user_id,
            "book_id": int(book['book_id']),
            "book_title": str(book['title']),
            "interaction_type": interaction.interaction_type,
            "rating": interaction.rating,
            "timestamp": datetime.now().isoformat()
        }
        user_interactions.append(interaction_data)
        
        return {
            "status": "success",
            "message": f"{interaction.interaction_type.title()} recorded successfully",
            "book_found": str(book['title']),
            "book_id": int(book['book_id']),
            "timestamp": interaction_data["timestamp"]
        }
        
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/user/{user_id}/history")
def get_user_history(user_id: str):
    """
    👤 GET USER INTERACTION HISTORY
    
    Example: /user/user123/history
    
    Returns all interactions for a user (views, favorites, ratings)
    """
    try:
        user_history = [i for i in user_interactions if i['user_id'] == user_id]
        
        if not user_history:
            return {
                "user_id": user_id,
                "total_interactions": 0,
                "message": "No interactions found for this user",
                "interactions": []
            }
        
        return {
            "user_id": user_id,
            "total_interactions": len(user_history),
            "interactions": user_history
        }
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

# Run server
if __name__ == "__main__":
    import uvicorn
    print("=" * 60)
    print("🚀 Book Recommendation System Starting...")
    print("=" * 60)
    print("📖 API Documentation: http://localhost:8000/docs")
    print("🏠 API Home: http://localhost:8000/")
    print("✅ Status: Production Ready for Demo")
    print("=" * 60)
    uvicorn.run(app, host="0.0.0.0", port=8000, reload=True)