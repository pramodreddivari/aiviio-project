import { Link } from '../types';

export const navbarContent = {
    brand: {
        name: "Aiviio",
        tagline: "Master Generative AI & Copilot"
    },
    logo: {
        src: "/assets/images/common/logo.png",
        alt: "Aiviio Logo",
        width: 220,
        height: 60
    },
    links: [
        { name: "About", href: "#about" },
        { name: "Find My Path", href: "/learning-path-finder" },
        { name: "Career AI", href: "/career-ai/" },
        { name: "For You", href: "#audience" }
    ] as Link[],
    cta: {
        text: "Connect with Us",
        href: "#contact"
    }
};
