# Text-to-Speech Application

A full-stack web app that converts text into natural-sounding speech.
Type or paste text, choose a language and voice, generate the audio, play it in the browser and download it as an MP3.

## Features

- Text input with character count, word count and a 500-character limit
- Languages: English, Hindi, Gujarati, Marathi (male and female voices)
- Text typed in English is translated into the selected language before it is spoken
- Audio player with play, pause, seek and volume
- Download the generated audio as MP3
- Clear error messages for empty text, text that is too long, invalid language or voice, network failure, API-key failure and server errors
- Security: API key kept on the server, input validation, rate limiting, CORS, helmet headers

## Tech stack

| Part | Technology |
|---|---|
| Frontend | React (Vite), Tailwind CSS, Axios |
| Backend | Node.js, Express.js |
| Text-to-Speech and translation | Sarvam AI (bulbul:v3 and sarvam-translate:v1) |
| Security | helmet, cors, express-rate-limit, dotenv |

Sarvam AI was chosen because it supports Indian languages, including Gujarati and Marathi. The available languages depend on the TTS service.

## How it works

```
React frontend -> Express backend -> Sarvam (translate, then speech) -> MP3 saved temporarily -> audio URL -> player and download
```

The frontend never sees the API key. The backend validates every request again and deletes generated audio files after 10 minutes.

## Project structure

```
text-to-speech/
├── client/        React app (components, services)
├── server/        Express API (controllers, routes, services, middleware, utils)
├── .env           secrets (not committed)
├── .env.example   template for .env
└── README.md
```

## Setup

You need Node.js (LTS) and a Sarvam AI API key.

1. Clone the repository and open the project folder.
2. Copy `.env.example` to `.env` and put your key in it:
   ```
   SARVAM_API_KEY=your_key_here
   CLIENT_URL=http://localhost:5173
   ```
3. Install and start the backend:
   ```
   cd server
   npm install
   npm run dev
   ```
4. In a second terminal, install and start the frontend:
   ```
   cd client
   npm install
   npm run dev
   ```
5. Open http://localhost:5173

## Environment variables

| Name | Used by | Meaning |
|---|---|---|
| SARVAM_API_KEY | server | Sarvam AI API key (never commit it) |
| CLIENT_URL | server | Website allowed by CORS (comma-separated for several) |
| PORT | server | Optional, defaults to 5000 |
| VITE_API_URL | client | Backend address, defaults to http://localhost:5000 |

## API

### GET /api/health
Returns `200` with `{ "success": true, "status": "ok" }`.

### GET /api/voices
Returns `200` with the list of voices:
```json
{ "voices": [ { "name": "English Female", "language": "en-IN", "languageName": "English", "gender": "Female" } ] }
```

### POST /api/tts
Request (`Content-Type: application/json`):
```json
{ "text": "Hello, welcome to the Text-to-Speech application.", "language": "en-IN", "voice": "English Female" }
```
Success (`200`):
```json
{ "success": true, "audioUrl": "/audio/generated-file.mp3" }
```

| Status | Meaning |
|---|---|
| 200 | Audio generated |
| 400 | Empty text, text over 500 characters, unsupported language, invalid voice, voice not matching the language, invalid JSON |
| 415 | Content-Type is not application/json |
| 429 | Too many requests (limit: 10 speech requests per minute) |
| 503 | TTS service unavailable or API key rejected |
| 500 | Internal server error |

## Testing

Tested with Postman (all three endpoints and every error case above) and manually in the browser: empty and long input, language and voice selection, loading state, playback and download.

## Screenshots

**Home page**

![Home page](docs/screenshots/01-home.png)

**Text entered, Hindi selected**

![Text entered](docs/screenshots/02-text-entered.png)

**Generated audio with player and download button**

![Audio generated](docs/screenshots/03-audio-generated.png)

**Validation error for empty text**

![Error message](docs/screenshots/04-error.png)

**Gujarati voice**

![Gujarati](docs/screenshots/05-gujarati.png)

## Live demo

- Frontend: https://text-to-speech-phi-ashy.vercel.app
- Backend: https://tts-backend-e50r.onrender.com

Note: the backend runs on a free plan and goes to sleep when idle. The first request after a break can take up to a minute. Open `/api/health` on the backend link first to wake it up.

## Postman collection

The collection is in `docs/postman/TTS.postman_collection.json`. Import it into Postman to test all three endpoints and the error cases.
