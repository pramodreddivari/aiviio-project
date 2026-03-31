import { SocialLink } from '../types';

export const contactContent = {
    heading: "Ready to Start?",
    description: "Join the next cohort of AI pioneers. Questions? We're just a text away.",

    buttons: {
        whatsapp: {
            text: "Chat on WhatsApp",
            href: "https://wa.me/917411111198"
        },
        curriculum: {
            text: "View Curriculum",
            href: "#courses"
        }
    },

    social: {
        heading: "Follow Us",
        links: [
            { name: "Facebook", href: "https://www.facebook.com/profile.php?id=61584044043571", icon: "facebook" },
            { name: "Twitter", href: "https://x.com/Aiviio_Edtech", icon: "twitter" },
            { name: "Instagram", href: "https://www.instagram.com/aiviio_edtech/", icon: "instagram" },
            { name: "LinkedIn", href: "#", icon: "linkedin" },
            { name: "YouTube", href: "#", icon: "youtube" }
        ] as SocialLink[]
    },

    form: {
        heading: "Reserve Your Spot",
        fields: {
            name: { label: "Name", placeholder: "John Doe" },
            phone: { label: "Phone", placeholder: "+91 99999 99999" },
            email: { label: "Email", placeholder: "john@example.com" },
            course: { label: "Course", placeholder: "Select a course" }
        },
        courses: [
            { value: "genai", label: "Generative AI Training" },
            { value: "copilot", label: "GitHub Copilot Training" },
            { value: "both", label: "Both Courses" }
        ],
        submitButton: "Enroll Now",
        disclaimer: "No spam."
    },

    footer: {
        copyright: `Copyright © ${new Date().getFullYear()} Aiviio. All rights reserved.`,
        links: [
            { name: "Terms of Service", href: "#" },
            { name: "Privacy Policy", href: "#" }
        ]
    }
};
