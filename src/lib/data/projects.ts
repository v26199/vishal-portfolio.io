import { Project } from "@/types/project";

export const projects: Project[] = [
  {
    id: "realtime-call-center-ai",
    title: "Real-Time Call Center AI Assistant",
    slug: "call-center-ai-assistant",
    description:
      "Live agent assist system with speech-to-text, sentiment analysis, and real-time recommendations reducing handle time by 28%.",
    longDescription:
      "Built production AI system for call centers processing 50K+ daily calls with real-time transcription, emotion detection, and intelligent agent prompting.",
    image: "/images/projects/call-center-ai.jpg",
    tags: ["Real-time AI", "Speech-to-Text", "Sentiment Analysis", "Streaming"],
    technologies: ["Whisper", "Deepgram", "WebRTC", "Redis Streams", "FastAPI", "React", "WebSocket"],
    featured: true,
    date: "2024-09-20",
    github: "https://github.com/v26199",
    metrics: [
      { label: "Handle Time Reduction", value: "28%" },
      { label: "Daily Calls Processed", value: "50K+" },
      { label: "Sentiment Accuracy", value: "91%" },
      { label: "Agent Satisfaction", value: "87%" },
    ],
    problem:
      "Call center agents struggled with long handle times, inconsistent customer experience, and high training costs for 50K+ daily customer calls.",
    solution:
      "Developed real-time AI assistant using Whisper/Deepgram for <300ms transcription, DistilBERT for sentiment analysis, and GPT-4 for contextual agent prompts delivered via WebSocket.",
    results: [
      "28% reduction in average handle time (6min → 4.3min)",
      "91% sentiment detection accuracy enabling proactive escalation",
      "50K+ daily calls processed with <500ms end-to-end latency",
      "87% agent satisfaction (vs. 62% baseline) through intelligent prompting",
    ],
  },
  {
    id: "marketing-analytics-platform",
    title: "Marketing Analytics & Churn Prediction Platform",
    slug: "marketing-analytics-platform",
    description:
      "Customer segmentation and churn prediction system using ensemble ML models, reducing churn by 19% and boosting LTV by $180.",
    longDescription:
      "Built end-to-end marketing analytics platform processing 5M+ customer records with predictive models for churn, LTV forecasting, and automated segmentation.",
    image: "/images/projects/marketing-analytics.jpg",
    tags: ["Marketing Analytics", "Churn Prediction", "Customer Segmentation", "ML"],
    technologies: ["XGBoost", "LightGBM", "PySpark", "Airflow", "Snowflake", "Looker", "scikit-learn"],
    featured: true,
    date: "2023-11-10",
    github: "https://github.com/v26199",
    metrics: [
      { label: "Churn Reduction", value: "19%" },
      { label: "LTV Increase", value: "$180" },
      { label: "Prediction Accuracy", value: "88%" },
      { label: "Customer Records", value: "5M+" },
    ],
    problem:
      "E-commerce company faced 22% annual churn rate with no visibility into customer lifetime value or effective segmentation strategy across 5M+ customers.",
    solution:
      "Built ensemble ML pipeline (XGBoost + LightGBM) with 200+ engineered features using PySpark, automated daily predictions via Airflow, and Looker dashboards for marketing activation.",
    results: [
      "Reduced churn from 22% → 18% (19% improvement) through targeted retention campaigns",
      "Increased average customer LTV by $180 via personalized upsell/cross-sell recommendations",
      "Achieved 88% churn prediction accuracy (AUC-ROC 0.91) on 3-month horizon",
      "Automated daily segmentation for 5M+ customers with <2hr pipeline runtime",
    ],
  },
  {
    id: "immigration-rag",
    title: "Enterprise RAG System for Immigration Firm",
    slug: "immigration-rag-system",
    description:
      "Automated legal document analysis with 92% accuracy, processing 500+ daily queries across 25 countries.",
    longDescription:
      "Built a production RAG system that transformed an immigration firm's operations by automating legal document analysis and query responses.",
    image: "/images/projects/immigration-rag.jpg",
    tags: ["RAG", "LangChain", "Pinecone", "Production"],
    technologies: ["Llama2-7B", "LangChain", "Pinecone", "FastAPI", "AWS SageMaker"],
    featured: true,
    date: "2023-06-15",
    github: "https://github.com/v26199",
    metrics: [
      { label: "Accuracy", value: "92%" },
      { label: "Processing Speed", value: "40% faster" },
      { label: "Revenue Impact", value: "$1.2M" },
      { label: "Daily Queries", value: "500+" },
    ],
    problem:
      "Immigration firm faced 40% query response delays handling 500+ daily cases across 25 countries.",
    solution:
      "Developed a RAG system with Llama2-7B and Pinecone vector database, integrated with LangChain for document processing.",
    results: [
      "40% faster processing via GPU acceleration",
      "18% accuracy improvement over baseline GPT-3.5",
      "$1.2M revenue growth through 20% CSAT increase",
      "Processed 500+ daily queries with 92% accuracy",
    ],
  },
  {
    id: "multimodal-ai",
    title: "Multimodal AI Pipeline (Voice + Text)",
    slug: "multimodal-ai-pipeline",
    description:
      "Built OpenAI Whisper-Llama3-ElevenLabs pipeline supporting English/Hindi with <35s response time.",
    image: "/images/projects/multimodal-ai.jpg",
    tags: ["AI Agents", "Multimodal", "Voice AI"],
    technologies: ["Whisper", "Llama3", "ElevenLabs", "Redis", "Docker", "AWS EC2"],
    featured: true,
    date: "2024-02-10",
    metrics: [
      { label: "Latency Reduction", value: "35%" },
      { label: "Daily Interactions", value: "15k+" },
      { label: "Languages", value: "3" },
      { label: "SaaS Growth", value: "20%" },
    ],
    problem:
      "Enterprise clients required multi-channel AI solutions handling 10k+ daily interactions across voice/text inputs.",
    solution:
      "Architected AWS EC2 Docker deployment for OpenAI Whisper-Llama3-ElevenLabs pipeline with Redis caching.",
    results: [
      "35% latency reduction through GPU optimization",
      "20% increase in recurring SaaS usage",
      "15k+ daily interactions across 3 languages",
      "25% cost reduction through efficient resource utilization",
    ],
  },
  {
    id: "product-recommendation",
    title: "E-Commerce Recommendation System",
    slug: "ecommerce-recommendation",
    description:
      "Personalized product recommendations using collaborative and content-based filtering.",
    image: "/images/projects/recommendation.jpg",
    tags: ["ML", "Recommendation", "Flask"],
    technologies: ["Python", "scikit-learn", "Flask", "Pandas"],
    featured: false,
    date: "2022-08-20",
    github: "https://github.com/v26199/E-Commerce-Product-Recommodation",
    problem: "E-commerce platform needed personalized recommendations to boost engagement.",
    solution:
      "Built hybrid recommendation system using collaborative filtering and content-based approaches.",
    results: [
      "Improved user engagement",
      "Better product discovery",
      "Increased conversion rates",
    ],
  },
  {
    id: "crop-disease",
    title: "Crop Disease Detection (CNN)",
    slug: "crop-disease-detection",
    description:
      "Real-time crop health monitoring using hybrid CNN (VGG16 + ResNet50) on 20TB+ satellite imagery.",
    image: "/images/projects/crop-disease.jpg",
    tags: ["Computer Vision", "CNN", "Agriculture"],
    technologies: ["PyTorch", "VGG16", "ResNet50", "PySpark", "TensorRT", "AWS"],
    featured: true,
    date: "2019-09-15",
    metrics: [
      { label: "Accuracy", value: "95%" },
      { label: "Speed Improvement", value: "40%" },
      { label: "Crop Loss Reduction", value: "18%" },
    ],
    problem:
      "Farmers experienced 30% crop loss due to delayed disease detection in 100k+ acres.",
    solution:
      "Built hybrid CNN model with PySpark for distributed training and TensorRT optimization.",
    results: [
      "95% accuracy (30% improvement)",
      "40% faster processing via quantization",
      "Reduced crop loss from 30% to 12%",
      "16% revenue growth for clients",
    ],
  },
  {
    id: "sales-forecast",
    title: "Time Series Sales Forecasting",
    slug: "sales-forecasting",
    description:
      "Machine learning models for retail sales forecasting with time series analysis.",
    image: "/images/projects/sales-forecast.jpg",
    tags: ["Time Series", "Forecasting", "ML"],
    technologies: ["Python", "ARIMA", "Prophet", "scikit-learn"],
    featured: false,
    date: "2021-11-10",
    github: "https://github.com/v26199/Time-Series-Sales-Forecasting",
    problem: "Retail store needed accurate sales predictions for inventory planning.",
    solution: "Developed multiple ML models for time series forecasting.",
    results: ["Improved forecast accuracy", "Better inventory management"],
  },
  {
    id: "construction-safety",
    title: "Construction Safety Object Detection (YOLOv5)",
    slug: "construction-safety-detection",
    description:
      "Real-time detection and classification of safety hazards on construction sites.",
    image: "/images/projects/construction-safety.jpg",
    tags: ["Object Detection", "YOLO", "Computer Vision"],
    technologies: ["YOLOv5", "PyTorch", "OpenCV"],
    featured: false,
    date: "2022-03-25",
    github: "https://github.com/v26199/construction-safety-object-detection",
    problem: "Construction sites needed real-time safety hazard detection.",
    solution: "Developed YOLOv5 system for real-time object detection and classification.",
    results: ["Improved worker safety", "Real-time hazard alerts"],
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
