import { Course } from '../types';

export const coursesContent = {
    heading: {
        main: "Core Curriculum.",
        highlight: "Personalized Roadmap."
    },
    description: "Every student begins with these high-impact modules, which are then dynamically tailored to your Learning Identity.",

    courses: [
        {
            title: "Generative AI Training",
            description: "Master Generative AI from foundations to production deployment",
            duration: "8 Weeks",
            price: "₹101",
            level: "Beginner to Advanced",
            badge: "Most Popular",
            features: [],
            curriculum: [
                { title: "GenAI Foundations + Prompting", items: ["Generative AI types", "Foundation models", "Prompting 101"] },
                { title: "APIs, LangChain & RAG", items: ["API integration", "RAG architecture", "Vector databases"] },
                { title: "Fine-tuning & Model Deployment", items: ["PEFT techniques", "Model hosting", "Hugging Face"] },
                { title: "Projects, Multimodal, Evaluation", items: ["Text-to-image", "Safety", "Ethics", "Capstone"] }
            ]
        },
        {
            title: "GitHub Copilot Training",
            description: "Boost your coding productivity with AI-powered development",
            duration: "4 Weeks",
            price: "₹11",
            level: "Intermediate",
            badge: "For Pros",
            features: [],
            curriculum: [
                { title: "Setup & Extension Mastery", items: ["Installation", "Configuration", "Shortcuts"] },
                { title: "Writing, Refactoring & Tests", items: ["Code generation", "Legacy code", "Unit tests"] },
                { title: "Advanced Workflows & Features", items: ["CI/CD", "GitHub Actions", "Copilot Chat"] },
                { title: "Security, Privacy & Performance", items: ["Vulnerabilities", "Telemetry", "Best practices"] }
            ]
        }
    ] as Course[],

    cta: {
        text: "Reserve Your Seat",
        href: "#contact"
    }
};
