import { Feature, FeaturesContent } from '../types';

export const featuresContent: FeaturesContent = {
    badge: {
        text: "The Aiviio Edge"
    },
    heading: "Why Top Performers Choose Aiviio",
    description: "The AI revolution is moving at a speed that traditional courses can't match. We provide the proprietary logic to stay ahead of 99% of the market.",

    features: [] as Feature[],

    tools: [
        { name: "ChatGPT", icon: "chatgpt", logo: "/assets/images/marketing/features/tool_logo1.png" },
        { name: "Claude", icon: "claude", logo: "/assets/images/marketing/features/tool_logo3.png" },
        { name: "Gemini", icon: "gemini", logo: "/assets/images/marketing/features/tool_logo4.png" },
        { name: "Perplexity AI", icon: "perplexity", logo: "/assets/images/marketing/features/tool_logo5.png" },
        { name: "Midjourney", icon: "midjourney", logo: "/assets/images/marketing/features/tool_logo6.png" }
    ],

    bonuses: [
        {
            title: "The Ultimate AI Toolbelt",
            description: "Access to 150+ hand-picked AI tools for every professional use case.",
            value: "Worth ₹10,000",
            icon: "wrench"
        },
        {
            title: "AI Career Framework",
            description: "Step-by-step guide to landing high-paying AI-focused roles in 90 days.",
            value: "Worth ₹5,000",
            icon: "briefcase"
        },
        {
            title: "High-Output Prompt Templates",
            description: "Proven prompts for marketing, coding, and professional productivity.",
            value: "Worth ₹3,000",
            icon: "file-text"
        }
    ],

    cta: {
        text: "Discover My Path",
        href: "/learning-path-finder"
    }
};
