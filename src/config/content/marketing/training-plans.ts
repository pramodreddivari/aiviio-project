import { TrainingPlansContent } from '../types';

export const trainingPlansContent: TrainingPlansContent = {
    heading: "Your Journey to GenAI Mastery",
    subtitle: "Proven curriculum foundations that adapt to your personal learning identity.",
    badge: "Core Curriculum",
    plans: [
        {
            name: "GenAI (4W)",
            weeks: [
                { week: "Week 1", title: "GenAI Foundations + Prompting", desc: "Generative AI types, Foundation models, Prompting 101" },
                { week: "Week 2", title: "APIs, LangChain & RAG", desc: "API integration, RAG architecture, Vector databases" },
                { week: "Week 3", title: "Fine-tuning & Model Deployment", desc: "PEFT techniques, Model hosting, Hugging Face" },
                { week: "Week 4", title: "Projects, Multimodal, Evaluation", desc: "Text-to-image, Safety, Ethics, Capstone" }
            ]
        },
        {
            name: "GenAI (8W)",
            subtitle: "Twice the practice time. Same destination.",
            weeks: [
                { week: "Week 1-2", title: "Deep Dive: Foundations", desc: "Extended practice on Prompt Engineering & Models" },
                { week: "Week 3-4", title: "Advanced RAG & Agents", desc: "Building complex chains and autonomous agents" },
                { week: "Week 5-6", title: "Professional Fine-Tuning", desc: "Custom datasets, QLoRA, optimization" },
                { week: "Week 7-8", title: "Production & Capstone", desc: "Deploying scalable apps, Evaluation frameworks" }
            ]
        },
        {
            name: "Copilot Mastery",
            weeks: [
                { week: "Week 1", title: "Setup & Extension Mastery", desc: "Installation, Configuration, Shortcuts" },
                { week: "Week 2", title: "Writing, Refactoring & Tests", desc: "Code generation, Legacy code, Unit tests" },
                { week: "Week 3", title: "Advanced Workflows & Features", desc: "CI/CD, GitHub Actions, Copilot Chat" },
                { week: "Week 4", title: "Security, Privacy & Performance", desc: "Vulnerabilities, Telemetry, Best practices" }
            ]
        }
    ]
};
