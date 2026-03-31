import { Project } from '../types';

export const projectsContent = {
    heading: {
        main: "Build Real",
        highlight: "Capstone Projects"
    },
    description: "Ship production-ready AI applications, not toy demos.",

    projects: [
        {
            title: "AI Email Architect",
            desc: "Automate your inbox, draft high-converting replies, and prioritize critical communications using AI agents.",
            tags: ["Automation", "LLMs", "Productivity"],
            category: "GenAI",
            icon: "mail"
        },
        {
            title: "LinkedIn Brand Engine",
            desc: "Build a system that generates viral content and automates personalized outreach to your target audience.",
            tags: ["Social Media", "Automation", "CRM"],
            category: "GenAI",
            icon: "share-2"
        },
        {
            title: "Auto-Research Agent",
            desc: "Develop an AI agent that crawls the web, extracts data, and compiles deep market research reports automatically.",
            tags: ["Web Scraping", "RAG", "Agents"],
            category: "GenAI",
            icon: "search"
        },
        {
            title: "Meeting Intelligence Hub",
            desc: "Automatically transcribe recordings, extract action items, and sync them with your project management tools.",
            tags: ["Audio AI", "Automation", "Workflow"],
            category: "GenAI",
            icon: "video"
        },
        {
            title: "Smart Document Scanner",
            desc: "Process invoices and legal documents automatically, extracting key data directly into your database.",
            tags: ["OCR", "NLP", "Data Engineering"],
            category: "GenAI",
            icon: "file-text"
        },
        {
            title: "Personal AI Assistant",
            desc: "Connect Gmail, Notion, and Slack to create a unified AI command center for your entire daily workflow.",
            tags: ["Zapier", "API", "Productivity"],
            category: "Copilot",
            icon: "command"
        }
    ],

    cta: {
        text: "Discover My Path",
        href: "/learning-path-finder"
    }
};
