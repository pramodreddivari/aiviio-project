export const signupContent = {
    brand: {
        name: "Aiviio",
        tagline: "Master Generative AI & Copilot"
    },

    steps: [
        {
            question: "What brings you to Aiviio?",
            options: [
                { value: "career", label: "Career Growth", icon: "briefcase" },
                { value: "learning", label: "Learn AI Skills", icon: "brain" },
                { value: "project", label: "Build Projects", icon: "code" },
                { value: "other", label: "Other", icon: "sparkles" }
            ]
        },
        {
            question: "What's your current skill level?",
            options: [
                { value: "beginner", label: "Beginner", icon: "seedling" },
                { value: "intermediate", label: "Intermediate", icon: "chart" },
                { value: "advanced", label: "Advanced", icon: "rocket" }
            ]
        },
        {
            question: "Which course interests you?",
            options: [
                { value: "genai", label: "Generative AI", icon: "sparkles" },
                { value: "copilot", label: "GitHub Copilot", icon: "code" },
                { value: "both", label: "Both Courses", icon: "star" }
            ]
        }
    ],

    finalStep: {
        heading: "Create your account",
        form: {
            name: { label: "Full Name", placeholder: "John Doe" },
            email: { label: "Email", placeholder: "you@example.com" },
            password: { label: "Password", placeholder: "••••••••" }
        },
        submitButton: "Get Started",
        terms: "By signing up, you agree to our Terms of Service and Privacy Policy"
    },

    login: {
        text: "Already have an account?",
        link: "Sign in"
    },

    navigation: {
        back: "Back",
        next: "Next",
        skip: "Skip"
    }
};
