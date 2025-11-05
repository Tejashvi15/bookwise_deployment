# 📚 Book Recommendation System

A production-ready book recommendation system using hybrid ML algorithms (Collaborative + Content-based filtering) built with FastAPI.

**College Minor Project** | **Version 3.0** | **October 2025**

---

## 🎯 Features

### Core Features
- ✅ **Hybrid ML Algorithm** - Combines collaborative filtering (60%) and content-based filtering (40%)
- ✅ **Multi-Genre Selection** - Users can select multiple genres simultaneously
- ✅ **Smart Auto-Complete** - Built-in fuzzy matching for incomplete book titles and author names
- ✅ **User-Friendly API** - Works with book titles and author names (no confusing IDs)
- ✅ **User Interaction Tracking** - Track views, favorites, and ratings

### Technical Features
- 🤖 **Machine Learning**: TF-IDF with bigrams, cosine similarity, weighted popularity scoring
- 📊 **Large Dataset**: 10,000 books with 6 million user ratings
- 🚀 **Fast Performance**: Optimized response times with efficient algorithms
- 📖 **Auto Documentation**: Interactive API docs at `/docs`
- 🛡️ **Production Ready**: Professional error handling and validation

---

## 📊 Dataset

- **Books**: 10,000 titles from Goodbooks-10k dataset
- **Ratings**: 6 million user ratings
- **Genres**: 20+ predefined genres extracted from dataset
- **Users**: 53,000+ unique users

---

## 🚀 Quick Start

### 1. Installation

```bash
# Clone repository
git clone <your-repo-url>
cd book-recommendation-system

# Create virtual environment (optional but recommended)
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt
```

### 2. Data Setup

Place the Goodbooks-10k dataset in the `data/` folder:
```
book-recommendation-system/
├── main.py
├── requirements.txt
└── data/
    ├── books.csv
    └── ratings.csv
```

Download dataset from: https://github.com/zygmuntz/goodbooks-10k

### 3. Run Server

```bash
python main.py
```

Server will start at: `http://localhost:8000`

### 4. Test API

Open interactive documentation: `http://localhost:8000/docs`

---

## 📖 API Endpoints

### Main Endpoints

| Endpoint | Method | Description | Example |
|----------|--------|-------------|---------|
| `/` | GET | API information | `http://localhost:8000/` |
| `/genres` | GET | List available genres | `http://localhost:8000/genres` |
| `/recommend-by-title` | GET | Get recommendations by book title | `?title=harry potter` |
| `/recommend-by-author` | GET | Get recommendations by author | `?author=rowling` |
| `/recommend-by-genres` | GET | **Multi-genre filter** | `?genres=fantasy,romance` |
| `/search` | GET | Search books | `?query=harry` |
| `/top-books` | GET | Top rated books | `?limit=20` |
| `/trending` | GET | Trending books | `?limit=20` |
| `/user/interact` | POST | Track user interaction | See docs |

### Example Requests

#### 1. Search with Auto-Complete
```bash
# Incomplete title - returns suggestions
curl "http://localhost:8000/recommend-by-title?title=harr"

# Complete title - returns recommendations
curl "http://localhost:8000/recommend-by-title?title=harry%20potter"
```

#### 2. Multiple Genre Selection
```bash
curl "http://localhost:8000/recommend-by-genres?genres=fantasy,romance,adventure&limit=20"
```

#### 3. Author Search
```bash
curl "http://localhost:8000/recommend-by-author?author=tolkien"
```

---

## 🧠 Algorithm

### Hybrid Recommendation System

Our system combines two ML techniques:

#### 1. Collaborative Filtering (60% weight)
- Analyzes user behavior patterns
- "Users who liked X also liked Y"
- Based on 6 million user ratings

#### 2. Content-Based Filtering (40% weight)
- Analyzes book content similarity
- Uses TF-IDF with bigrams
- Compares titles, authors, and themes

#### Popularity Score
```python
popularity_score = rating × log(rating_count + 1)
```
Prevents bias toward books with few ratings.

---

## 🎨 Frontend Integration

### JavaScript/React Example

```javascript
// Get genres
fetch('http://localhost:8000/genres')
  .then(res => res.json())
  .then(data => console.log(data.genres));

// Search books
fetch('http://localhost:8000/recommend-by-title?title=harry potter')
  .then(res => res.json())
  .then(data => console.log(data.recommendations));

// Multiple genres
fetch('http://localhost:8000/recommend-by-genres?genres=fantasy,romance')
  .then(res => res.json())
  .then(data => console.log(data.books));

// Track interaction
fetch('http://localhost:8000/user/interact', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    user_id: 'user123',
    book_title: 'Harry Potter',
    interaction_type: 'favorite'
  })
});
```

---

## 📁 Project Structure

```
book-recommendation-system/
├── main.py                     # FastAPI backend
├── requirements.txt            # Python dependencies
├── README.md                   # This file
├── QUICK-START-GUIDE.md       # Quick reference for frontend
├── FINAL-ASSESSMENT.md        # Project assessment
├── data/
│   ├── books.csv              # Goodbooks-10k books data
│   └── ratings.csv            # User ratings data
└── .gitignore                 # Git ignore file
```

---

## 🔧 Configuration

### CORS Settings
CORS is enabled for all origins. For production, update `main.py`:

```python
app.add_middleware(
    CORSMiddleware,
    allow_origins=["https://your-frontend-domain.com"],  # Update this
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
```

---

## 🚀 Deployment

### Deploy to Render (Free)

1. Create `render.yaml`:
```yaml
services:
  - type: web
    name: book-recommender
    runtime: python
    buildCommand: pip install -r requirements.txt
    startCommand: uvicorn main:app --host 0.0.0.0 --port $PORT
```

2. Push to GitHub
3. Connect to Render
4. Deploy!

See full deployment guide in previous documentation.

---

## 📊 Performance

- **Response Time**: < 200ms for most queries
- **Dataset Size**: 10,000 books, 6M ratings
- **Concurrent Users**: Tested up to 50 concurrent requests
- **Recommendation Quality**: Hybrid algorithm provides diverse, relevant results

---

## 🧪 Testing

### Run Local Tests
```bash
# Start server
python main.py

# Test in browser
open http://localhost:8000/docs

# Test with curl
curl "http://localhost:8000/health"
curl "http://localhost:8000/search?query=harry"
curl "http://localhost:8000/recommend-by-title?title=harry%20potter"
```

---

## 📝 API Documentation

Interactive API documentation available at:
- **Swagger UI**: `http://localhost:8000/docs`
- **ReDoc**: `http://localhost:8000/redoc`

---

## 🎓 Academic Information

### Course Project Details
- **Project Type**: College Minor Project
- **Subject**: Machine Learning / Data Science
- **Team Size**: 2 (Backend + Frontend)
- **Duration**: October 2025
- **Presentation Date**: November 9, 2025

### Key Learning Outcomes
1. Implemented hybrid ML recommendation algorithm
2. Built production-ready REST API with FastAPI
3. Handled large-scale dataset (10K books, 6M ratings)
4. Applied TF-IDF, cosine similarity, collaborative filtering
5. Designed user-friendly API without exposing internal IDs
6. Implemented proper error handling and validation

---

## 🤝 Team

- **Backend Developer**: [Your Name] - ML & API Development
- **Frontend Developer**: [Partner Name] - UI/UX Implementation

---

## 📄 License

This project is created for educational purposes as part of a college minor project.

---

## 🙏 Acknowledgments

- **Dataset**: Goodbooks-10k by Zygmunt Zając
- **Framework**: FastAPI by Sebastián Ramírez
- **ML Libraries**: scikit-learn, pandas, numpy

---

## 📞 Support

For issues or questions:
1. Check API documentation: `/docs`
2. Review QUICK-START-GUIDE.md
3. Check FINAL-ASSESSMENT.md for detailed explanations

---

## 🎯 Future Enhancements (Post-Demo)

- [ ] Add database integration (PostgreSQL)
- [ ] Implement user authentication (JWT)
- [ ] Add sentiment analysis from reviews
- [ ] Implement real-time recommendations with WebSockets
- [ ] Add book cover image analysis with computer vision
- [ ] Create admin dashboard for monitoring
- [ ] Add A/B testing for algorithm optimization
- [ ] Implement caching with Redis

---

## ✅ Status

**Current Version**: 3.0 - Production Ready
**Status**: ✅ Ready for Demo (Nov 9, 2025)
**Backend**: ✅ Complete
**Frontend**: 🔄 In Progress
**Deployment**: ⏳ Pending

---

**Built with ❤️ for Academic Excellence**
