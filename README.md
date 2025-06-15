<h1 align="center">💪 AI Fitness Assistant 🤖</h1>

![Demo App](/public/screenshot-for-readme.png)

## Highlights:

- 🚀 Tech stack: Next.js, React, Tailwind & Shadcn UI
- 🎙️ Voice AI Assistant (Vapi)
- 🧠 LLM Integration (OpenRouter)
- 🏋️ Personalized Workout Plans
- 🥗 Custom Diet Programs
- 🔒 No account required
- 💾 Private browser storage
- 🎬 Real-time Program Generation
- 💻 Layouts
- 🎭 Client & Server Components

## Features

- **Smart AI Assistant**: Engage in conversation with an AI that asks about your fitness goals, physical condition, and preferences
- **Personalized Workout Plans**: Get custom exercise routines based on your fitness level, injuries, and goals
- **Diet Recommendations**: Receive personalized meal plans accounting for your allergies and dietary preferences
- **Private Plans**: Generated plans stay in the current browser
- **Program Management**: Create and view multiple fitness programs with only the latest one active
- **Responsive Design**: Beautiful UI that works across all devices

## Setup .env file

```js
# Vapi Voice AI
NEXT_PUBLIC_VAPI_WORKFLOW_ID=
NEXT_PUBLIC_VAPI_API_KEY=

# OpenRouter server key
OPENROUTER_API_KEY=
```

## Getting Started

1. Clone the repository
2. Install dependencies:

```shell
npm install
```

3. Set up your environment variables as shown above
4. Run the development server:

```shell
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

## Deployment

This application can be easily deployed to Vercel:

```shell
npm run build
npm run start
```

Or connect your GitHub repository to Vercel for automatic deployments.

## Technologies Used

- **Next.js**: React framework for building the frontend and API routes
- **Tailwind CSS & Shadcn UI**: For styling and UI components
- **Vapi**: Voice agent platform for conversational AI
- **Browser storage**: Private local plan history
- **OpenRouter**: LLM gateway for generating personalized fitness programs

## Learn More

To learn more about the technologies used in this project:

- [Next.js Documentation](https://nextjs.org/docs)
- [Vapi Documentation](https://docs.vapi.ai)
- [OpenRouter Documentation](https://openrouter.ai/docs)
