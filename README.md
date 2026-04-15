# Meta-Media - Global App

Appiin kun Meta-Media jedhamuun kan beekamu yoo ta'u, biyyoota adda addaa (fakkeenyaaf Saudi Arabia, UAE/Dubai, Ethiopia, fi kkf) irraa namni kamiyyuu akka fayyadamuu danda'utti kan qophaa'e dha.
- **Phone Authentication (Global):** Lakkofsa bilbilaa biyya kamiyyuu galchuun koodii mirkaneessaa argadhaa.
- **Real-time Messaging:** Ergaa waliif barreessuu.
- **Video & Audio Calling:** Viidiyoo fi sagaleen wal qunnamuu.
- **AI Assistant:** Gargaaraa AI gaaffii keessaniif deebii kennu.
- **Dark Mode:** Halluu gannaa fi halkanii.

## Akkaataa Itti Fayyadamaa (Setup)

1.  **Firebase Setup:**
    - [Firebase Console](https://console.firebase.google.com/) irratti proojektii haaraa uumaa.
    - **Authentication** dandeessisaa (Enable Phone Provider):
      - Build > Authentication > Sign-in method > Add new provider > Phone.
      - "Enable" godhii "Save" cuqaasi.
    - **Authorized Domains** (Localhost dabalaa):
      - Build > Authentication > Settings > Authorized domains.
      - `localhost` fi `127.0.0.1` jiraachuu isaa mirkaneessi.
    - **Firestore Database** uumaa (Test Mode filadhaa).
    - **API Key** (Credentials) argachuuf:
      - Project Settings > General > Your apps > SDK setup and configuration.
      - `apiKey` sana copied godhii `src/firebase.ts` keessa galchi.
    - Credentials keessan `src/firebase.ts` keessa galchaa.

2.  **Agora Setup:**
    - [Agora.io](https://www.agora.io/) irratti galmaa'aa App ID argadhaa.
    - App ID keessan `src/components/VideoCall.tsx` keessa galchaa.

3.  **AI Integration (Optional):**
    - `src/components/AIChat.tsx` keessatti Gemini API ykn OpenAI API itti dabaluu dandeessu.

## Appii Jalqabuuf

```bash
npm install
npm run dev
```

Appiin kun halluu miidhagaa fi salphaa ta'een kan qophaa'e dha.
