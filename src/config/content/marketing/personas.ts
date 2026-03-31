import { PersonaContent } from '../types';

export const personasContent: PersonaContent[] = [
    {
        slug: "primary-students",
        name: "Primary School Students",
        age: "6-11 years",
        icon: "",
        description: "Ignite curiosity and build a foundation for the future with fun, safe AI exploration. Learn how AI can help with storytelling and creative play.",
        painPoints: [
            "Finding safe and age-appropriate ways to use technology",
            "Keeping up with school basics manually",
            "Lack of early exposure to futuristic tech skills"
        ],
        goals: [
            "Build early tech confidence",
            "Use AI for creative storytelling and art",
            "Understand concepts visually with AI help"
        ],
        courseNeeds: [
            "Safe AI for kids (Basic prompting)",
            "AI for creative projects (Art, short stories)",
            "Visual learning with AI assistants"
        ],
        pricingSensitivity: "High (₹99-299 per course)",
        recommendedCourses: [
            {
                title: "Fun with AI: Creative Storytelling for Kids",
                description: "A fun and safe introduction to AI for primary schoolers",
                duration: "2 weeks",
                level: "Complete Beginner",
                price: "₹299",
                features: ["8 fun video lessons", "Safe-mode AI templates", "Certificate of completion"],
                curriculum: [
                    { title: "Safe AI Basics", items: ["What is AI?", "How to talk to AI safely"] },
                    { title: "AI Storytelling", items: ["Writing bedtime stories", "Creating AI art for stories"] }
                ],
                bestFor: "Students in grades 1-5 who want to explore AI safely",
                emi: "₹100/month",
                successStory: {
                    text: "My 8-year-old daughter now loves writing stories with AI and creating accompanying art!",
                    author: "Parent of Grade 3 Student"
                }
            }
        ]
    },
    {
        slug: "secondary-students",
        name: "Secondary School Students",
        age: "11-18 years",
        icon: "",
        description: "Transform your school life with AI. From homework help to building cool science projects, learn how GenAI can be your personal tutor.",
        painPoints: [
            "Struggling with homework completion and conceptual understanding",
            "Need help with project work and presentations",
            "Want to learn tech skills but find traditional methods boring"
        ],
        goals: [
            "Excel in academics without excessive tuition",
            "Build impressive school projects",
            "Gain tech skills for college applications"
        ],
        courseNeeds: [
            "ChatGPT for homework help",
            "AI for creative projects (art, stories, presentations)",
            "Basic Python with AI assistance"
        ],
        pricingSensitivity: "High (₹99-299 per course)",
        recommendedCourses: [
            {
                title: "ChatGPT for School Students: Your AI Study Buddy",
                description: "Perfect for students in grades 6-12 who want to excel in studies",
                duration: "2 weeks",
                level: "Complete Beginner",
                price: "₹299",
                features: ["12 bite-sized video lessons", "Parent monitoring dashboard", "Certificate of completion"],
                curriculum: [
                    { title: "Understanding AI Safety", items: ["Safe prompting", "Digital citizenship"] },
                    { title: "Homework Helper", items: ["Math problems", "Essay drafts"] }
                ],
                bestFor: "Students in grades 6-12 who want to excel in studies",
                emi: "₹100/month",
                successStory: {
                    text: "My son Rahul went from struggling in math to scoring 95%! He uses ChatGPT to understand concepts visually.",
                    author: "Parent of Grade 8 Student"
                }
            }
        ]
    },
    {
        slug: "college-students",
        name: "College Students",
        age: "18-23 years",
        icon: "",
        description: "Build job-ready AI skills and create standout portfolio projects that top tech companies look for.",
        painPoints: [
            "Preparing for competitive job market",
            "Need portfolio projects for placements",
            "Balancing academics with skill development"
        ],
        goals: [
            "Build job-ready skills in AI/ML",
            "Create standout portfolio projects",
            "Prepare for technical interviews"
        ],
        courseNeeds: [
            "Prompt engineering fundamentals",
            "AI-assisted coding (GitHub Copilot)",
            "LLM APIs and RAG applications"
        ],
        pricingSensitivity: "Moderate (₹499-1,499 per course)",
        recommendedCourses: [
            {
                title: "GitHub Copilot Mastery for Students",
                description: "Boost your coding productivity for assignments and projects",
                duration: "4 weeks",
                level: "Intermediate",
                price: "₹499",
                features: ["Portfolio project support", "Discord community", "Live Q&A sessions"],
                curriculum: [
                    { title: "Copilot Basics", items: ["Extensions", "Settings"] },
                    { title: "Building Projects", items: ["Frontend with React", "Backend with Node"] }
                ],
                bestFor: "Students building their placement portfolio",
                roi: "Save 10+ hours/week on coding assignments"
            }
        ]
    },
    {
        slug: "working-professionals",
        name: "Working Professionals",
        age: "23+ years",
        icon: "",
        description: "Automate your routine work, 3X your productivity, and future-proof your career against AI replacement.",
        painPoints: [
            "Routine work becoming automated",
            "Fear of being replaced by AI",
            "Stuck in repetitive tasks"
        ],
        goals: [
            "Automate 40-60% of routine work",
            "Transition to AI-augmented roles",
            "Increase productivity to earn promotions"
        ],
        courseNeeds: [
            "AI productivity for role-specific tasks",
            "Workflow automation with AI",
            "Advanced prompt engineering"
        ],
        pricingSensitivity: "Low-Moderate (₹2,999-7,999 per course)",
        recommendedCourses: [
            {
                title: "GitHub Copilot Mastery for Full-Stack Developers",
                description: "Master GitHub Copilot for front-end and back-end workflows",
                duration: "4 weeks",
                level: "Advanced",
                price: "₹4,999",
                features: ["8 real-world projects", "Code review by experts", "Job referral support"],
                curriculum: [
                    { title: "Backend Mastery", items: ["Node.js with AI", "Python scripts"] },
                    { title: "Testing & Debugging", items: ["Unit tests with Copilot", "Debugging faster"] }
                ],
                bestFor: "Developers wanting to ship features 2-3x faster",
                roi: "Reported 30% salary hike on average",
                successStory: {
                    text: "I got promoted to Senior Developer in 4 months. Copilot helped me deliver so fast!",
                    author: "Arjun M., Full-Stack Dev"
                }
            }
        ]
    }
];
