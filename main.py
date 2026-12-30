from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
import requests
import os
from dotenv import load_dotenv

app = FastAPI()
load_dotenv()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

OPENROUTER_API_KEY = os.getenv("OPENAI_API_KEY")
OPENROUTER_URL = "https://openrouter.ai/api/v1/chat/completions"
HEADERS = {
    "Authorization": f"Bearer {OPENROUTER_API_KEY}",
    "Content-Type": "application/json"
}
DEFAULT_MODEL = "openrouter/free"

# Contexts for each feature
INFO_CONTEXT = (
    "You are a helpful assistant knowledgeable about climate change, SDG 13, and environmental issues."
)
ACTION_CONTEXT = (
    "You are an advisor who gives practical, actionable tips to reduce carbon footprint and fight climate change."
)
CHATBOT_CONTEXT = (
    "You are a friendly chatbot that educates users about climate change, its causes, effects, and solutions."
)
DATA_CONTEXT = (
    "You are an expert in environmental data. Given the following local weather data, output ONLY a short, single-line summary in the format: 'Temperature: ... | Windspeed: ... | Wind direction: ... | Action: ...'. Do not add any extra text."
)
PLEDGE_CONTEXT = (
    "You are an encouraging coach who motivates users to keep their climate pledges and explains why they matter."
)

def _message_text(message):
    content = message.get("content")
    if isinstance(content, str) and content.strip():
        return content.strip()
    if isinstance(content, list):
        parts = []
        for part in content:
            if isinstance(part, dict) and part.get("text"):
                parts.append(part["text"])
            elif isinstance(part, str):
                parts.append(part)
        text = "\n".join(parts).strip()
        if text:
            return text
    return None

def query_openrouter(messages, model=DEFAULT_MODEL):
    payload = {
        "model": model,
        "messages": messages,
        "max_tokens": 1024,
        "temperature": 0.7
    }
    try:
        response = requests.post(OPENROUTER_URL, headers=HEADERS, json=payload, timeout=60)
        response.raise_for_status()
        data = response.json()
        if "choices" in data and len(data["choices"]) > 0:
            message = data["choices"][0].get("message") or {}
            text = _message_text(message)
            # Some free reasoning models spend a small budget before the answer.
            if text is None and data["choices"][0].get("finish_reason") == "length":
                payload["max_tokens"] = 2048
                retry = requests.post(OPENROUTER_URL, headers=HEADERS, json=payload, timeout=90)
                retry.raise_for_status()
                retry_data = retry.json()
                if retry_data.get("choices"):
                    text = _message_text(retry_data["choices"][0].get("message") or {})
            if text:
                return text
            return "The model did not return an answer. Please try again."
        return str(data)
    except Exception as e:
        return f"Error: {str(e)}"

# Simple geocoding (for demo: add more cities as needed)
CITY_COORDS = {
    "delhi": (28.6139, 77.2090),
    "new delhi": (28.6139, 77.2090),
    "mumbai": (19.0760, 72.8777),
    "bangalore": (12.9716, 77.5946),
    "chennai": (13.0827, 80.2707),
    "kolkata": (22.5726, 88.3639),
    "london": (51.5074, -0.1278),
    "new york": (40.7128, -74.0060),
    "paris": (48.8566, 2.3522),
    "tokyo": (35.6895, 139.6917),
}

def geocode_city(city):
    city_key = city.strip().lower()
    return CITY_COORDS.get(city_key, (28.6139, 77.2090))  # Default: Delhi

@app.get('/')
def root():
    return {"message": "Climate Action AI Agent Minimal Prototype"}

@app.post('/info-assistant')
async def info_assistant(request: Request):
    data = await request.json()
    question = data.get('question', '')
    if not question:
        return {"answer": "Please provide a question."}
    messages = [
        {"role": "system", "content": INFO_CONTEXT},
        {"role": "user", "content": question}
    ]
    answer = query_openrouter(messages)
    return {"answer": answer}

@app.post('/action-advisor')
async def action_advisor(request: Request):
    data = await request.json()
    question = data.get('question', 'What are some ways to reduce my carbon footprint?')
    messages = [
        {"role": "system", "content": ACTION_CONTEXT},
        {"role": "user", "content": question}
    ]
    suggestions = query_openrouter(messages)
    return {"suggestions": suggestions.split('\n') if isinstance(suggestions, str) else suggestions}

@app.post('/chatbot-awareness')
async def chatbot_awareness(request: Request):
    data = await request.json()
    message = data.get('message', '')
    if not message:
        return {"reply": "Please enter a message."}
    messages = [
        {"role": "system", "content": CHATBOT_CONTEXT},
        {"role": "user", "content": message}
    ]
    reply = query_openrouter(messages)
    return {"reply": reply}

@app.get('/data-analyzer')
async def data_analyzer(location: str = "Delhi"):
    lat, lon = geocode_city(location)
    try:
        weather_url = f"https://api.open-meteo.com/v1/forecast?latitude={lat}&longitude={lon}&current_weather=true"
        weather_res = requests.get(weather_url, timeout=10)
        weather_res.raise_for_status()
        weather_data = weather_res.json().get("current_weather", {})
        weather_str = f"Temperature: {weather_data.get('temperature', 'N/A')}°C | Windspeed: {weather_data.get('windspeed', 'N/A')} km/h | Wind direction: {weather_data.get('winddirection', 'N/A')}°"
    except Exception as e:
        weather_str = f"Could not fetch weather data: {str(e)}"
    messages = [
        {"role": "system", "content": DATA_CONTEXT},
        {"role": "user", "content": f"Here is the current weather for {location}: {weather_str}. Output ONLY a short, single-line summary in the format: 'Temperature: ... | Windspeed: ... | Wind direction: ... | Action: ...'. Do not add any extra text."}
    ]
    summary = query_openrouter(messages)
    return {"location": location, "summary": summary, "weather": weather_str}

@app.post('/climate-pledge')
async def climate_pledge(request: Request):
    data = await request.json()
    pledge = data.get('pledge', '')
    if not pledge:
        return {"status": "Please enter a pledge.", "pledge": pledge}
    question = f"Why is it important to make this climate pledge: {pledge}?"
    messages = [
        {"role": "system", "content": PLEDGE_CONTEXT},
        {"role": "user", "content": question}
    ]
    encouragement = query_openrouter(messages)
    return {"status": encouragement, "pledge": pledge}
