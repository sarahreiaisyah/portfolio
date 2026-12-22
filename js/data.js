/* ==========================================================
   EDIT THIS FILE to change what the site shows.
   Then commit + push; Cloudflare redeploys automatically.
   ========================================================== */

/* PROJECTS
   t = title, d = description, tags = small labels
   h = link (optional; a github.com link shows "View on GitHub")
   img = cover photo in assets/images/projects/ (if the file is missing, the red gradient "g" is used)
   cta = link label (optional, default "Open project")
   g = fallback gradient */
var projects=[
  {
    "t": "Deepfake detection under occlusion",
    "d": "Swin Transformer study of how deepfake detectors cope when part of a face is hidden. Accepted at IEEE ICoCSETI 2026.",
    "g": "linear-gradient(135deg,#3a0008,#ff2e43)",
    "tags": [
      "Computer vision",
      "Swin Transformer",
      "Research"
    ],
    "h": "https://deepfake-detector-occluded-media.streamlit.app/",
    "img": "assets/images/projects/deepfake.jpg"
  },
  {
    "t": "Critical minerals public opinion analysis",
    "d": "Big data analysis for INDEF: 1,333 news articles and 27,659 social media posts on Indonesia's critical minerals. 54.7% of the talk was negative, and nickel was the most discussed mineral.",
    "g": "linear-gradient(135deg,#1c0509,#e0263a 65%,#ff7a6b)",
    "tags": [
      "Sentiment analysis",
      "Social media",
      "Big data"
    ],
    "h": "https://docs.google.com/presentation/d/15rFCvMTKCB94eDyrsEo9W1OMpLABb9lMp5YTH9Xb8vI/edit?usp=sharing",
    "cta": "View report \u2197",
    "img": "assets/images/projects/critical-minerals.jpg"
  },
  {
    "t": "ShadeMate",
    "d": "Find the right foundation shade with computer vision: point your camera and get a match on the spot.",
    "g": "linear-gradient(135deg,#240006,#ff2e43 55%,#ffb4a8)",
    "tags": [
      "Computer vision",
      "Live camera",
      "Web app"
    ],
    "h": "https://capstone-shademate.streamlit.app/",
    "img": "assets/images/projects/shademate.jpg"
  },
  {
    "t": "UMKM Banjarsari integration",
    "d": "Web-based platform for Banjarsari Village covering UMKM classification, data management, and location-based mapping.",
    "g": "linear-gradient(135deg,#1a0a0a,#c4162a 70%,#ff8a78)",
    "tags": [
      "Data engineering",
      "Web",
      "Mapping"
    ],
    "h": "https://umkm-banjarsari.vercel.app/",
    "img": "assets/images/projects/umkm-banjarsari.jpg"
  },
  {
    "t": "INDEF news crawler",
    "d": "Crawled structured and unstructured data and built sentiment models to read public opinion and social trends at INDEF.",
    "g": "linear-gradient(135deg,#2b0a14,#ff5a6b)",
    "tags": [
      "NLP",
      "Web crawling",
      "Analytics"
    ],
    "h": "https://github.com/sarahreiaisyah/NewsCrawler",
    "img": "assets/images/projects/indef-news-crawler.jpg"
  },
  {
    "t": "Game market and audience analysis",
    "d": "Business analysis for Missing Red Studio on market potential, audience engagement, and commercial sustainability.",
    "g": "linear-gradient(135deg,#120505,#8f1020 60%,#ff2e43)",
    "tags": [
      "Business analysis",
      "Strategy",
      "Gaming"
    ],
    "img": "assets/images/projects/game-market.jpg"
  }
];

/* EXPERIENCE: [period, role, organization, [bullet points]] */
var xp=[
  ["2026","Deepfake Detection Research","With Dr. Ema Rachmawati and Dr. Hilya Tsania Ismet",["Researched deepfake detection under partial facial occlusion with computer vision and deep learning.","Paper accepted at the 2026 IEEE ICoCSETI international conference."]],
  ["2026","Data Engineer & Data Analyst","UMKM Banjarsari Integration Project",["Worked with Kemas Rahmat Saleh Wiharja on a web-based UMKM integration project for Banjarsari Village.","Focused on UMKM classification, data management, and location-based mapping."]],
  ["2025 – 2026","Data Analyst Intern","INDEF",["Crawled and collected structured and unstructured datasets.","Analyzed and visualized data for research and business insights.","Built sentiment analysis models for public opinion and social trends."]],
  ["2025 – 2026","Business Analyst (Contract)","Missing Red Studio",["Supported business analysis and planning for game development: market potential, audience engagement, and sustainability.","Aligned development decisions with user appeal and commercial goals."]],
  ["2025 – Present","Practice Assistant","Informatics Lab · Algorithms & Programming, Operating Systems",["Teach and score coding and Linux practicals, and help participants who get stuck.","Intermediate in Go, C++, and C."]],
  ["2025","Teaching Assistant","Artificial Intelligence and Mathematical Logic, under Dr. Muhammad Rafif Fajri",["Guided students through course materials, exercises, and assignments.","Supported mentoring and academic assessment."]],
  ["2024 – Present","Lab Member","Big Data Lab",["Analyzed and visualized data with big data tools.","Worked with professors and researchers on applied research."]]
];

/* SKILL CARDS: [title, description, icon path] */
var svc=[
  ["Computer vision & deep learning","Model development with PyTorch, TensorFlow, OpenCV, and Hugging Face.","M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12zM12 9a3 3 0 100 6 3 3 0 000-6z"],
  ["Data engineering","Pipelines, integration, and web scraping on MySQL and PostgreSQL.","M4 6c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3zM4 6v6c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6"],
  ["Analytics & visualization","Statistical analysis and clear dashboards that support decisions.","M3 3v18h18M7 14l4-4 3 3 5-6"],
  ["NLP & sentiment analysis","Turning public text into signals about opinion and trends.","M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"],
  ["Teaching & mentoring","Practicals and coursework in programming, Linux, and AI.","M22 10L12 5 2 10l10 5 10-5zM6 12v5c3 2 9 2 12 0v-5"]
];

/* SKILLS TICKER + PILLS (comma separated) */
var skills="Python,SQL,C,C++,Go,JavaScript,Pandas,NumPy,Scikit-learn,TensorFlow,PyTorch,OpenCV,Hugging Face,MySQL,PostgreSQL,Git,Linux,Google Colab,Data Pipelines,Web Scraping,Statistical Analysis,Business Analysis,Technical Documentation,Leadership,Communication".split(",");
