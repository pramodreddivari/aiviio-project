import { Testimonial } from '../types';

export const testimonialsContent = {
    heading: {
        main: "Loved by",
        highlight: "Learners"
    },
    description: "Real stories from students who transformed their careers with Aiviio.",

    testimonials: [
        {
            text: "Reviewing code manually feels archaic now. Aiviio's AI feedback is instant and 10x more detailed.",
            author: "Sarah Chen",
            role: "Senior Dev @ TechCorp",
            rating: 5
        },
        {
            author: "Priya Sharma",
            role: "Marketing Manager",
            text: "The prompt engineering frameworks alone saved me 10+ hours a week. I used my extra time to launch an AI agency on the side.",
            rating: 5,
            image: "https://i.pravatar.cc/150?u=priya",
            before: "Overwhelmed by AI noise",
            after: "Launched AI-Agency, ₹1.2L extra/mo"
        },
        {
            author: "Arjun Mehta",
            role: "Full-stack Developer",
            text: "Finally understood how to build custom GPTs that actually work for enterprise data. Got a 30% hike right after the certification.",
            rating: 5,
            image: "https://i.pravatar.cc/150?u=arjun",
            before: "Stagnant salary, legacy tech",
            after: "30% Salary Hike, Lead AI Dev"
        },
        {
            text: "I learned Generative AI in 2 weeks. The personalized curriculum is a game changer.",
            author: "Rahul V.",
            role: "Student, IIT Delhi",
            rating: 5
        },
        {
            text: "Finally, a platform that doesn't just show videos but actually makes you build.",
            author: "Mike T.",
            role: "Freelancer",
            rating: 5
        }
    ] as Testimonial[]
};
