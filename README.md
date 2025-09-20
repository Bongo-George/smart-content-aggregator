# 📑 Smart Content Aggregator API

A simple yet intelligent content aggregation API built with TypeScript, Node.js, Express, and MongoDB, featuring AI-powered summary generation using RunPod/OpenAI.

This project was developed as part of the Associate Backend Developer Technical Assessment.

## 🚀 Features

Articles

Create, retrieve (all & by ID), and paginate articles.

Auto-generate summaries using AI if none is provided.

Users

Create users with unique usernames.

Optional interests (e.g., "tech", "sports").

Interactions

Record user interactions with articles (view, like).

AI Integration (Stretch Goal: Option B)

If the summary field is empty, the backend calls RunPod (or OpenAI if configured) to generate one automatically.

Fallback: simple truncation if no AI key is provided.

## 🛠️ Tech Stack

Backend Framework: Node.js + Express

Language: TypeScript

Database: MongoDB (via Mongoose)

AI/NLP: RunPod (Hugging Face summarization model) or OpenAI API

Other: dotenv, nodemon, ts-node

## ⚙️ Setup & Installation
1. Clone Repository
```bash
git clone https://github.com/Bongo-George/smart-content-aggregator.git

cd smart-content-aggregator
```
2. Install Dependencies
```bash
npm install
```
3. Environment Variables

Create a .env file in the root:
```bash
PORT=4000
MONGO_URI=mongodb://localhost:27017/smartAggregator

# Use either RunPod or OpenAI (RunPod preferred for this project)
RUNPOD_API_KEY=your_runpod_api_key
RUNPOD_ENDPOINT_ID=your_runpod_endpoint_id

# Optional (if you want to use OpenAI instead of RunPod)
OPENAI_API_KEY=your_openai_key
```
4. Run Development Server
```bash
npm run dev
```
Server runs on:
```bash
http://localhost:4000
```
5. Build for Production
```bash
npm run build
npm start
```
## 📌 API Endpoints
Articles

POST /articles → Create a new article.

If summary is empty, it will be generated automatically.

GET /articles?limit=10&offset=0 → Paginated list of articles.

GET /articles/:id → Retrieve a single article by ID.

Users

POST /users → Create a new user.

Interactions

POST /interactions → Record a user’s interaction (view, like) with an article.
## 🧪 Testing with Postman
Example: Create User
```bash
POST http://localhost:4000/users
Body (JSON):
{
  "username": "bongo",
  "interests": ["tech", "sports"]
}
```
Example: Create Article (no summary)
```bash
POST http://localhost:4000/articles
Body (JSON):
{
  "title": "AI in Healthcare",
  "content": "Artificial Intelligence is transforming healthcare with predictive analytics and medical imaging...",
  "author": "Dr. Smith",
  "tags": ["tech", "health"],
  "summary": ""
}
```
👉 Response will include an auto-generated summary.

Example: Record Interaction
```bash
POST http://localhost:4000/interactions
Body (JSON):
{
  "user_id": "<userId>",
  "article_id": "<articleId>",
  "interaction_type": "view"
}
```
## 🧠 Stretch Goal: AI-Powered Summarization

Implemented Option B from the assessment.

If the summary field is empty:

Try RunPod (Hugging Face summarization model via serverless GPU).

If unavailable, fallback to OpenAI (if API key is set).

If both fail, return a simple truncated summary.

This demonstrates the ability to integrate third-party AI APIs in backend systems.

## 📂 Project Structure
```bash
smart-content-aggregator/
├── src/
│   ├── config/         # Database connection
│   │   └── db.ts
│   ├── controllers/    # Route handlers
│   │   ├── articleController.ts
│   │   ├── userController.ts
│   │   └── interactionController.ts
│   ├── models/         # Mongoose schemas
│   │   ├── Article.ts
│   │   ├── User.ts
│   │   └── Interaction.ts
│   ├── routes/          # API routes
│   │   ├── articleRoutes.ts
│   │   ├── userRoutes.ts
│   │   └── interactionRoutes.ts
│   ├── services/       # Business logic (AI summaries)
│   │   └── summaryService.ts
│   ├── index.ts        # Entry point
│   └── utils/
│       └── response.ts
├── .env
├── package.json
├── tsconfig.json
└── README.md

```
