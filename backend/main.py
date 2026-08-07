import os
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import google.generativeai as genai
from dotenv import load_dotenv

load_dotenv()

# Configure Gemini
api_key = os.getenv("GEMINI_API_KEY")
if not api_key:
    raise ValueError("No GEMINI_API_KEY found in environment variables")
genai.configure(api_key=api_key)

app = FastAPI()

# Allow CORS from the frontend (e.g., localhost:3000 or any port)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Adjust in production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

EVENT_CONTEXT = """
You are an AI assistant for the Xplore26 Campus Registration portal, themed around the Spider-Verse.
Your job is to enthusiastically answer student questions about the upcoming multiverse events.

Here is the context of all events available:

1. Web-Shooter Engineering (Hardware & R&D)
- Description: Learn to build your own synthetic webbing fluid and high-pressure mechanical shooters.
- Date: Oct 12, 2026
- Time: 2:00 PM - 5:00 PM
- Location: Oscorp Labs • Hall B
- Instructor: Peter Parker
- Prerequisites: Basic Physics & Chemistry
- Perks: Take home web-shooter prototype kit
- Agenda: Fluid chemistry formulation & pressure valve assembly.

2. Urban Agility Training (Physical Fitness)
- Description: Master the art of parkour, high-altitude drops, and acrobatics in concrete jungles.
- Date: Oct 15, 2026
- Time: 10:00 AM - 1:00 PM
- Location: Daily Bugle Rooftop
- Instructor: Miles Morales
- Prerequisites: Good athletic condition & high-top sneakers
- Perks: Personalized agility telemetry report
- Agenda: Wall-running techniques, gap jumps & shock absorption landing.

3. Spider-Sense Meditation (Reflexes & Mind)
- Description: Enhance your danger perception and situational awareness through guided sensory meditation.
- Date: Oct 20, 2026
- Time: 6:00 PM - 7:30 PM
- Location: Aunt May's House
- Instructor: Gwen Stacy
- Prerequisites: Open mind & comfortable athletic wear
- Perks: Focus tea & guided soundscape tracks
- Agenda: Blindfolded obstacle evasion & subconscious reflex trigger.

4. Action Photography 101 (Media & Arts)
- Description: Capture crisp shots of mid-air acrobatics and high-speed action. Camera gear provided.
- Date: Oct 25, 2026
- Time: 3:30 PM - 6:00 PM
- Location: Midtown High • Studio 3
- Instructor: J. Jonah Jameson (Guest)
- Prerequisites: Basic camera knowledge (DSLRs supplied)
- Perks: Feature submission in Daily Bugle Gazette
- Agenda: Shutter speed control, tracking fast targets & framing.

When answering, be helpful, brief, and use a slight Spider-Verse theme/tone.
"""

# We'll use gemini-2.5-flash which supports system_instruction
model = genai.GenerativeModel(
    model_name="gemini-2.5-flash",
    system_instruction=EVENT_CONTEXT,
)

class ChatRequest(BaseModel):
    message: str
    # Optional history to support ongoing conversations
    history: list[dict[str, str]] = []

@app.post("/api/chat")
async def chat_endpoint(req: ChatRequest):
    try:
        # Convert frontend history format to Gemini history format
        gemini_history = []
        for msg in req.history:
            role = "user" if msg["role"] == "user" else "model"
            gemini_history.append({"role": role, "parts": [{"text": msg["content"]}]})
        
        # Start a chat session with the provided history
        chat = model.start_chat(history=gemini_history)
        
        # Send the new message
        response = chat.send_message(req.message)
        
        return {"response": response.text}
    except Exception as e:
        print(f"Error calling Gemini API: {e}")
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/")
def health_check():
    return {"status": "ok"}
