# Sweethearts — AI Boyfriends & Girlfriends

Standalone web app: swipe a Tinder-style discover deck of large portrait cards, tap ♥ to chat or ☎ to call, choose a particular personality type, pick a look in "Create your own", and give them a name. The chosen type shapes greetings, replies, mood, portrait choice, and voice. Starter cast: Adaeze, Zara, Mide, Tunde, Jay, Nonso. Chats, moods and custom companions are saved in the browser (localStorage), and to a free Supabase account when login is switched on.

Voice: no key is ever asked for in the app. Listen buttons and calls first try the same-origin server voice at `POST /api/tts`, which reads `GEMINI_API_KEY` from the host's server environment variables only (never from client code, `/api/config`, or this repo) and returns audio mapped by role/type/emotion (warm, laughing, comforted/crying, excited, love-struck). If that env var is missing, quota is hit, or the request fails, the app falls back seamlessly to the browser's built-in voices, pitch/rate-matched to each type. Shared server voice uses the project owner's key/quota for every visitor, so limits and possible charges apply. Voices are shaped synthesis, not cloned real people.

To switch the server voice on: in Vercel project `ai-companions` (team auguredu) → Settings → Environment Variables, add `GEMINI_API_KEY` for Production (paste it directly into Vercel — never into chat or code), then redeploy. Until then the built-in browser voice is used automatically.

18+ AI companions — not real people. Portraits are AI-generated people, not photographs of real people.
