export const studentDashboardContent = {
    greeting: (name: string) => `Hello, ${name}`,
    subtitle: "Continue your learning journey",

    stats: {
        streak: {
            label: "Day Streak",
            icon: "flame"
        },
        progress: {
            label: "Course Progress"
        },
        certificates: {
            label: "Certificates"
        }
    },

    sections: {
        continue: {
            heading: "Continue Learning",
            emptyState: "No courses in progress"
        },
        recommended: {
            heading: "Recommended for You",
            emptyState: "Check back soon for recommendations"
        }
    },

    quickActions: [
        { label: "Browse Courses", href: "/student/courses", icon: "book-open" },
        { label: "My Certificates", href: "/student/certificates", icon: "award" },
        { label: "Profile Settings", href: "/student/profile", icon: "settings" }
    ]
};
