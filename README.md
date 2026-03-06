# AI-Based Hospital Response Suggestion System

An AI-powered assistant that helps hospital staff respond to patient queries faster by generating draft responses using Google's Gemini AI.

## Features

- ✨ AI-generated response suggestions
- 🏥 Patient query classification (appointment, medical_query, billing, emergency, general)
- ⚡ Urgency detection (low, medium, high)
- ✏️ Editable responses for hospital staff
- 🚀 FastAPI backend with Gemini AI integration
- 📱 Clean, responsive frontend interface

## Tech Stack

### Backend
- **Python** with FastAPI
- **Google Gemini 2.0 Flash API**
- **Pydantic** for data validation

### Frontend
- **HTML5**, **CSS3**, **Vanilla JavaScript**
- **Responsive design** for laptops and tablets
- **Professional hospital-themed UI**

## Quick Start

### 1. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
pip install -r requirements.txt

# Start the FastAPI server
uvicorn app:app --reload --host 0.0.0.0 --port 8000
```

The backend will be running at: `http://localhost:8000`

### 2. Frontend Setup

```bash
# Navigate to frontend directory
cd frontend

# Open index.html in your browser
# Or use a simple HTTP server:
python -m http.server 3000
```

The frontend will be available at: `http://localhost:3000`

## API Endpoint

**POST** `/suggest-response`

### Request Body
```json
{
  "query": "patient message"
}
```

### Response Body
```json
{
  "category": "appointment|medical_query|billing|emergency|general",
  "urgency": "low|medium|high",
  "suggested_reply": "AI generated draft reply"
}
```

## How to Use

1. **Start the backend server** (port 8000)
2. **Open the frontend** in your browser
3. **Paste a patient query** into the textarea
4. **Click "Generate AI Response"**
5. **Review the AI analysis** (category, urgency, suggested reply)
6. **Edit the response** if needed
7. **Copy to clipboard** and send to patient

## Features in Detail

### 🏥 Query Categories
- **Appointment**: Scheduling, rescheduling, cancellations
- **Medical Query**: Health questions, symptoms (no diagnosis)
- **Billing**: Payment, insurance, invoices
- **Emergency**: Urgent medical situations
- **General**: Other inquiries

### ⚡ Urgency Levels
- **Low**: Routine inquiries, scheduling
- **Medium**: Medical questions, billing issues
- **High**: Emergency situations, urgent care needed

### 🎨 UI Features
- **High priority warnings** for urgent queries
- **Loading states** during AI processing
- **Responsive design** for all devices
- **Professional hospital theme**
- **Copy to clipboard** functionality
- **Keyboard shortcuts** (Ctrl+Enter to generate)

## Environment Variables

The backend uses a `.env` file for configuration:

```env
GEMINI_API_KEY=your_gemini_api_key_here
```

## Project Structure

```
bck_round3/
├── backend/
│   ├── .env                    # Environment variables
│   ├── app.py                  # FastAPI main application
│   ├── requirements.txt        # Python dependencies
│   ├── gemini_service.py       # Gemini AI integration
│   ├── models/
│   │   └── query_model.py      # Pydantic models
│   └── routes/
│       └── ai_routes.py        # API routes
├── frontend/
│   ├── index.html              # Main HTML file
│   ├── css/
│   │   └── styles.css          # Styling
│   └── js/
│       └── app.js              # Frontend JavaScript
└── README.md                   # This file
```

## Example Patient Queries

**Emergency (High Urgency):**
> "I'm experiencing chest pain and shortness of breath, what should I do?"

**Appointment (Low Urgency):**
> "I need to reschedule my appointment for next week."

**Medical Query (Medium Urgency):**
> "I have a persistent headache for 3 days, should I be concerned?"

**Billing (Medium Urgency):**
> "I received a bill that I don't understand, can you explain it?"

## Development Notes

- The AI **does not provide medical diagnosis**
- For medical emergencies, it advises immediate hospital visit
- All responses are **professional, empathetic, and hospital-appropriate**
- The system validates all AI responses before returning them
- CORS is enabled for frontend-backend communication

## Troubleshooting

### Backend Issues
- Ensure Python dependencies are installed
- Check that the Gemini API key is valid
- Verify the backend is running on port 8000

### Frontend Issues
- Check browser console for JavaScript errors
- Ensure backend is accessible from frontend
- Verify CORS settings if using different domains

### API Errors
- Check network connectivity
- Verify Gemini API quota and key validity
- Review backend logs for detailed error messages

## License

This project is for demonstration purposes. Please ensure compliance with healthcare regulations and AI usage policies in production environments.
