export interface Project {
  title: string;
  description: string[];
  techStack: string[];
  github?: string;
  demo?: string;
  /** Path to a short demo video in /public, shown inline on the card. */
  video?: string;
  videoPoster?: string;
  /** Short line shown under the video, e.g. that it is narrated. */
  videoNote?: string;
  /** Full narrated version, e.g. on YouTube. */
  videoUrl?: string;
  /** Shown as a large card at the top of the Projects section. */
  featured?: boolean;
}

export const projectsData: Project[] = [
  {
    title: "Mender — AI CI-Failure Diagnosis GitHub App",
    description: [
      "Built a GitHub App that diagnoses failed CI runs on pull requests with an LLM (Claude or Gemini, typed structured output) and posts the root cause plus a fix, shown only if it applies to the PR's head commit; locally it also runs the tests on the patched code and hides fixes that still fail.",
      "Designed a broker-less Postgres job queue (SKIP LOCKED) with webhook signature checks, deduplication, retries with backoff and crashed-job recovery; a concurrency test shows exactly-once claiming across 8 workers.",
      "Wrote a log extractor covering ~30 failure patterns across 8 toolchains that sends ~0.3% of each log to the model and kept the key error line in 100% of held-out cases; on a 30-case eval, Gemini 3.5 Flash got the failure type right in 25 of 26 answered cases and named the file to fix in 17 of 19."
    ],
    techStack: ["Python", "FastAPI", "PostgreSQL", "Claude API", "Gemini API", "GitHub Apps", "SQLAlchemy", "Docker", "Prometheus", "GitHub Actions"],
    github: "https://github.com/Shibin506/mender",
    featured: true,
    demo: "",
    video: "/projects/mender-demo.mp4",
    videoPoster: "/projects/mender-demo-poster.jpg"
  },
  {
    title: "Spotter — Real-Time AI Form Coach",
    description: [
      "Built an AI form coach that runs entirely in the browser: MediaPipe pose tracking on the phone's GPU feeds a TypeScript analyzer that recognises 6 exercises from the first rep, checks every rep (depth, lockout, knees caving in, hips rising first) and speaks a fix as the rep ends; the video never leaves the device.",
      "Measures bar speed in m/s from the camera alone, says when to stop once speed drops 20% (with a reps-left estimate) and estimates a 1-rep max from a load-velocity fit; makes a shareable highlight clip with a slow-motion freeze on the rep worth a second look, plus hands-free voice commands and an AI coach note from a Llama model on Groq (a serverless API that sends only the set's numbers, never video).",
      "Built a labelling page, an accuracy eval (rep recall and precision, per-flag F1) and a PyTorch → ONNX training pipeline for a learned form model, backed by 68 unit tests on synthetic skeletons and Playwright tests that run the real model in headless Chromium."
    ],
    techStack: ["TypeScript", "React", "MediaPipe", "Computer Vision", "PyTorch", "ONNX", "Groq (Llama)", "Serverless", "WebAssembly", "PWA", "Playwright", "Vercel"],
    github: "https://github.com/Shibin506/Spotter",
    featured: true,
    demo: "https://spotter-gray.vercel.app",
    video: "/projects/spotter-demo.mp4",
    videoPoster: "/projects/spotter-demo-poster.jpg",
    videoNote: "Sample run on a drawn test mannequin"
  },
  {
    title: "Autonomous AI Agent & Serverless Workflow Engine",
    description: [
      "Engineered an autonomous AI agent framework and serverless workflow engine in Go, Python, and Rust, utilizing custom RAG pipelines, LLMs, and Kafka to automate complex manual handoffs.",
      "Designed custom concurrency handlers and event-driven streaming in Apache Flink, lowering real-time queuing latency from 150ms to 95ms across distributed deployments.",
      "Deployed containerized microservice nodes on AWS EKS and Kubernetes with Docker, sustaining 99.5% node reliability in production environments."
    ],
    techStack: ["Go (Golang)", "Python", "Rust", "AWS Lambda", "RAG Pipelines", "Vector Databases", "Kafka", "Apache Flink", "Docker", "Kubernetes", "AWS EKS"]
  },
  {
    title: "Lumen — RAG Analytics & Client Integration Platform",
    description: [
      "Built a multi-service platform in Go, Java and Python: a Go gateway ingests client events over gRPC and REST with per-tenant JSON Schema validation (~78K events/s from one client) into an S3 data lake, and a Java GraphQL API versions schemas and rejects breaking changes.",
      "Orchestrated a nightly Airflow pipeline where Spark compacts raw JSON into partitioned, de-duplicated Parquet and Trino builds rollups with row-count reconciliation, cutting dashboard query latency by 70% over 2.35M events.",
      "Built a RAG assistant with hybrid pgvector + full-text retrieval, cited streaming answers and feedback-aware ranking (0.89 hit@3 on a 26-question eval), plus a React + TypeScript dashboard for real-time telemetry."
    ],
    techStack: ["Go (Golang)", "Java", "Python", "TypeScript", "React.js", "GraphQL", "gRPC", "Apache Spark", "Trino", "Airflow", "PostgreSQL", "pgvector", "S3", "Docker"],
    github: "https://github.com/Shibin506/rag-analytics-platform",
    featured: true,
    video: "/projects/lumen-demo.mp4",
    videoPoster: "/projects/lumen-demo-poster.jpg",
    demo: ""
  },
  {
    title: "StrataKV — Crash-Safe Storage Engine in Rust",
    description: [
      "Built a crash-safe key-value storage engine as a log-structured merge tree, the design behind LevelDB, RocksDB and Cassandra: checksummed write-ahead log, SSTables with Bloom filters and block index, and levelled background compaction.",
      "Added MVCC snapshots and range scans that stay consistent while writers and compaction keep running; crash tests kill a real process at every step of every disk operation.",
      "Benchmarked against RocksDB and SQLite on 1M keys: level with RocksDB on random writes (381K vs 386K ops/s) and 1.6x faster on in-memory point reads."
    ],
    techStack: ["Rust", "LSM Tree", "Write-Ahead Log", "MVCC", "Bloom Filters", "Criterion"],
    github: "https://github.com/Shibin506/StrataKV",
    featured: true,
    video: "/projects/stratakv-demo.mp4",
    videoPoster: "/projects/stratakv-demo-poster.jpg",
    demo: ""
  },
  {
    title: "redos-proof — ReDoS Detector with Proofs",
    description: [
      "Built a tool that finds regular expressions vulnerable to catastrophic backtracking (ReDoS) in JavaScript, TypeScript, Python and Ruby code, using a step-counted model of how each engine backtracks.",
      "Proves every finding by generating the attack input and running it on the real Node, Python and Ruby engines at growing lengths; 100% recall and 0 false positives on a self-verifying corpus.",
      "Ships as a CLI, pre-commit hook and GitHub Action with SARIF output, so it can gate CI."
    ],
    techStack: ["Rust", "Regex Engines", "NFA", "Static Analysis", "GitHub Actions", "SARIF"],
    github: "https://github.com/Shibin506/redos-proof",
    featured: true,
    video: "/projects/redos-proof-demo.mp4",
    videoPoster: "/projects/redos-proof-demo-poster.jpg",
    demo: ""
  },
  {
    title: "MedBridge — AI Discharge-Care Assistant",
    description: [
      "Turns hospital discharge papers into a plan patients can follow: an LLM extracts medicines, appointments and warning signs with source quotes, and code verifies every item, drug name and number against the original paper.",
      "Generates plain-language plans in 8 languages with code-checked safety rules for duplicate ingredients, stopped medicines and daily dose limits.",
      "Runs daily check-ins over SMS (Twilio) and Telegram, escalating worrying replies to a care-team dashboard; covered by 804 automated tests, including a 336-case safety evaluation."
    ],
    techStack: ["Python", "FastAPI", "Next.js", "TypeScript", "LLMs", "Twilio", "Telegram", "SQLite"],
    github: "https://github.com/Shibin506/MedBridge",
    featured: true,
    video: "/projects/medbridge-demo.mp4",
    videoPoster: "/projects/medbridge-demo-poster.jpg",
    demo: ""
  },
  {
    title: "Minutes — AI Meeting Copilot",
    description: [
      "Built an AI meeting copilot (FastAPI, React + TypeScript) that turns Zoom, Meet or Teams transcripts or audio (Whisper on Groq) into notes, decisions and action items linked to the exact second; a live mode transcribes the microphone in 8-second chunks and refreshes the notes every 30 seconds.",
      "Answers questions across meetings with hybrid retrieval: SQLite FTS5 BM25 and vector search fused with reciprocal rank fusion, then re-ranked by gpt-oss-20b on Groq; sources carry meeting dates so answers lead with the current plan, cited and streamed over server-sent events. A \"what changed\" timeline tracks decisions that slipped or were reversed across meetings.",
      "Ships an MCP server (6 tools) for Claude and Cursor, one-click GitHub/Linear issues, .ics calendar and follow-up emails; a 59-question retrieval eval runs in CI, where hybrid search lifts hit@3 from 0.85 to 0.95 on keyword questions and Gemini embeddings lift paraphrased ones from 0.62 to 0.79; 77 tests; deployed on Vercel."
    ],
    techStack: ["Python", "FastAPI", "SQLite FTS5", "Hybrid Search", "RAG", "Groq (gpt-oss, Whisper)", "MCP", "React", "TypeScript", "Vercel", "Docker", "GitHub Actions"],
    github: "https://github.com/Shibin506/minutes-ai",
    featured: true,
    demo: "https://minutes-ai-liard.vercel.app",
    video: "/projects/minutes-demo.mp4",
    videoPoster: "/projects/minutes-demo-poster.jpg",
    videoNote: "🔊 Narrated demo, 1:45 · unmute for the voiceover",
    videoUrl: "https://youtu.be/X2rIOmC_pgo"
  },
  {
    title: "ScreenSensei — On-Screen AI Tutor (Cal Hacks 13.0)",
    description: [
      "Team project built at Cal Hacks 13.0: a desktop tutor for Windows and macOS that reads your screen, points at what matters, draws hand-drawn marks and working beside the problem, and talks you through it step by step.",
      "Fastify orchestrator streams Claude's answer as structured steps, so voice narration starts about 3 seconds after a question while the rest of the lesson is still being generated.",
      "Cartesia text-to-speech drives the timing: each step's pointer and drawings appear when its audio starts, keeping voice and visuals in sync.",
      "Guided lessons for math, chess, software and languages watch the screen for the user's next action and check it before continuing, backed by a 13-case accuracy eval set and 380+ unit tests."
    ],
    techStack: ["TypeScript", "Electron", "React", "Fastify", "Anthropic Claude", "Cartesia", "Convex", "Elastic / OpenTelemetry", "Vitest", "pnpm"],
    github: "https://github.com/Shibin506/ai-desktop",
    featured: true,
    video: "/projects/screensensei-demo.mp4",
    videoPoster: "/projects/screensensei-demo-poster.jpg",
    demo: ""
  },
  {
    title: "GlobalGuide AI Travel Planner",
    description: [
      "Developed an advanced AI application leveraging Groq LLM and LangGraph for comprehensive, personalized travel itinerary generation, integrating real-time data from various APIs.",
      "Architected and implemented a robust agentic workflow using LangGraph enabling multi-step AI reasoning and dynamic tool utilization across 9 distinct custom tools.",
      "Built a full-stack solution with a high-performance FastAPI backend handling API requests in milliseconds."
    ],
    techStack: ["Python", "FastAPI", "Streamlit", "Groq LLM", "LangGraph", "Pydantic", "Requests", "OpenWeatherMap API", "Google Places API", "ExchangeRate-API"],
    github: "https://github.com/Shibin506/GlobalGuide-AI-Travel-Planner",
    demo: ""
  },
  {
    title: "AI Medical Chatbot with RAG",
    description: [
      "Deployed a medical chatbot powered by RAG architecture to assist patients and healthcare providers by retrieving and summarizing relevant medical documents in real time.",
      "Utilized HuggingFace Transformers for text embedding and Faiss for vector search, achieving 91% semantic retrieval accuracy across 5K+ healthcare records."
    ],
    techStack: ["HuggingFace", "Faiss", "LangChain", "Mistral 7B", "Streamlit", "Python"],
    github: "https://github.com/Shibin506/AI-MEDICAL-CHATBOT-with-RAG",
    demo: ""
  },
  {
    title: "Spotify Data Analysis",
    description: [
      "Designed and developed a complete data warehousing solution to analyze Spotify streaming data and deliver actionable insights for music trends.",
      "Utilized Spotify API and Python to extract and preprocess real-time track metadata including artist, genre, popularity.",
      "Modeled data using a star schema in Snowflake, improving query efficiency by 30% for genre/artist insights.",
      "Built over 20+ compelling visualizations using Matplotlib and Power BI, showcasing trends in genres, top artists, and track popularity."
    ],
    techStack: ["AWS S3", "Glue", "Snowflake", "Python", "Matplotlib", "Power BI", "Spotify API"],
    github: "https://github.com/Shibin506/Spotifyzer",
    demo: ""
  },
  {
    title: "Sentiment Analysis on Yelp Reviews",
    description: [
      "Built a real-time sentiment analysis pipeline to classify 5,000+ Yelp reviews as positive, negative, or neutral with 90%+ accuracy, using TextBlob and VADER.",
      "Ingested live review data via Apache NiFi and classified sentiment using PySpark and Python socket programming.",
      "Stored results in AWS S3 for further analysis and historical tracking.",
      "Developed a Streamlit dashboard to visualize sentiment trends in real time, updated every 60 seconds."
    ],
    techStack: ["Python", "PySpark", "TextBlob", "VADER", "Apache NiFi", "AWS S3", "Streamlit"],
    github: "https://github.com/Shibin506/Sentiment-Analysis-on-Yelp-Reviews",
    demo: ""
  }
]; 