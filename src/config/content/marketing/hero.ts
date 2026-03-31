import { CTAButton, Stat, HeroContent } from '../types';

export const heroContent: HeroContent = {
    badge: {
        text: "The Future of AI Learning is Personalized"
    },
    heading: {
        main: "Stop Searching pramod.",
        highlight: "Start Mastering AI."
    },
    subheading: "Your personalized AI career path, built in 60 seconds.",
    description: "Don't waste time on generic courses. Discover your unique AI Learning Identity and get a curriculum tailored precisely to your background and career goals.",
    cta: {
        primary: {
            text: "Discover Your Path Now",
            href: "/learning-path-finder"
        } as CTAButton
    },
    stats: [
        { value: "1,200+", label: "Elite Students" },
        { value: "3X", label: "Efficiency" },
        { value: "40%+", label: "Avg. Hike" }
    ] as Stat[]
};
