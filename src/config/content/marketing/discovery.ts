import { DiscoveryQuestion } from '../types';

export const discoveryQuestions: DiscoveryQuestion[] = [
    {
        id: "persona",
        type: "single-select",
        question: "First, tell us about yourself",
        options: [
            { id: "primary-students", label: "Primary School Student", description: "Grades 1-5, building early curiosity", icon: "GraduationCap" },
            { id: "secondary-students", label: "Secondary School Student", description: "Grades 6-12, academic & tech skills", icon: "BookOpen" },
            { id: "college-students", label: "College Student", description: "Career-ready AI projects & research", icon: "Search" },
            { id: "working-professionals", label: "Working Professional", description: "Automating tasks & advancing career", icon: "Briefcase" }
        ]
    },
    {
        id: "challenges_school_students",
        type: "multi-select",
        question: "What challenges are you facing?",
        subheading: "Select all that apply",
        personaSpecific: true,
        options: [
            { id: "homework", label: "Struggling with homework and assignments", icon: "FileText" },
            { id: "coding", label: "Want to learn coding/tech skills", icon: "Code" },
            { id: "projects", label: "Need help with project work", icon: "Cpu" },
            { id: "exams", label: "Preparing for competitive exams", icon: "Award" },
            { id: "creative", label: "Want to create content (videos, art)", icon: "Palette" },
            { id: "college_prep", label: "Building skills for college applications", icon: "Trophy" }
        ]
    },
    {
        id: "goals_working_pros",
        type: "single-select",
        question: "What's your primary goal right now?",
        personaSpecific: true,
        options: [
            { id: "automate", label: "Automate repetitive tasks in my current role", icon: "Repeat" },
            { id: "accelerate", label: "Accelerate my career growth and promotions", icon: "Rocket" },
            { id: "secure", label: "Build AI skills to avoid being replaced", icon: "ShieldCheck" },
            { id: "side_hustle", label: "Start a side hustle with AI", icon: "Lightbulb" },
            { id: "projects", label: "Build real-world AI projects", icon: "Box" },
            { id: "expert", label: "Become the AI expert in my team", icon: "Star" }
        ]
    },
    {
        id: "experience_college",
        type: "single-select",
        question: "What's your experience with AI tools?",
        personaSpecific: true,
        options: [
            { id: "beginner", label: "Complete Beginner", description: "I've heard of ChatGPT but haven't used it much", icon: "Baby" },
            { id: "explorer", label: "Curious Explorer", description: "I use ChatGPT for basic tasks", icon: "Compass" },
            { id: "active", label: "Active User", description: "I use multiple AI tools regularly", icon: "Activity" },
            { id: "enthusiast", label: "AI Enthusiast", description: "I've built projects or worked with AI APIs", icon: "Flame" }
        ]
    },
    {
        id: "skills_pro",
        type: "multi-select",
        question: "Select 3-5 skills you use in your current role",
        personaSpecific: true,
        options: [
            { id: "programming", label: "Programming", icon: "Code" },
            { id: "data_analysis", label: "Data Analysis", icon: "BarChart" },
            { id: "pm", label: "Project Management", icon: "Layout" },
            { id: "cs", label: "Customer Service", icon: "Headphones" },
            { id: "design", label: "Design", icon: "PenTool" },
            { id: "marketing", label: "Marketing", icon: "Megaphone" },
            { id: "sales", label: "Sales", icon: "DollarSign" },
            { id: "finance", label: "Finance", icon: "PieChart" },
            { id: "hr", label: "HR", icon: "Users" },
            { id: "writing", label: "Content Writing", icon: "Edit3" }
        ]
    },
    {
        id: "learning_style",
        type: "single-select",
        question: "How do you prefer to learn?",
        options: [
            { id: "video", label: "Video tutorials with hands-on practice", icon: "Video" },
            { id: "reading", label: "Reading + Exercises", icon: "Book" },
            { id: "project", label: "Project-based learning", icon: "Wrench" },
            { id: "micro", label: "Quick wins (short, focused courses)", icon: "Timer" },
            { id: "deep", label: "Comprehensive programs", icon: "Target" }
        ]
    },
    {
        id: "time_commitment",
        type: "slider",
        question: "How much time can you dedicate per week?",
        sliderConfig: {
            min: 0.5,
            max: 10,
            step: 0.5,
            unit: " hrs",
            markers: [
                { value: 0.5, label: "Casual" },
                { value: 5, label: "Committed" },
                { value: 10, label: "Intensive" }
            ]
        }
    }
];
