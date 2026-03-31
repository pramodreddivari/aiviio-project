import { LucideIcon, Briefcase, GraduationCap, School, Search } from 'lucide-react';

export interface Audience {
    title: string;
    description: string;
    icon: any;
    slug?: string;
}

export const targetAudienceContent = {
    heading: {
        main: "Who is Aiviio",
        highlight: "For?"
    },
    description: "Whether you are a student or a professional, we build a learning path that evolves with you.",
    audiences: [
        {
            title: "Primary School Students",
            description: "Safe & fun introduction to AI through creative storytelling and early tech curiosity.",
            icon: School,
            slug: "primary-students"
        },
        {
            title: "Secondary School Students",
            description: "Learn how to use AI for academic excellence and cool science projects.",
            icon: GraduationCap,
            slug: "secondary-students"
        },
        {
            title: "College Students",
            description: "Build job-ready projects and master AI tools for top tech placements.",
            icon: Search,
            slug: "college-students"
        },
        {
            title: "Working Professionals",
            description: "Automate routine tasks, 3X your productivity, and future-proof your career.",
            icon: Briefcase,
            slug: "working-professionals"
        }
    ]
};
