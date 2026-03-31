export const sidebarContent = {
    brand: {
        name: "Aiviio"
    },

    proAccount: {
        label: "Pro Account",
        validUntil: "Valid until Feb 2026"
    },

    student: {
        links: [
            { label: "Dashboard", href: "/student", icon: "layout-dashboard" },
            { label: "My Courses", href: "/student/courses", icon: "book-open" },
            { label: "Certificates", href: "/student/certificates", icon: "award" },
            { label: "Profile", href: "/student/profile", icon: "user" }
        ]
    },

    admin: {
        links: [
            { label: "Dashboard", href: "/admin", icon: "layout-dashboard" },
            { label: "Users", href: "/admin/users", icon: "users" },
            { label: "Courses", href: "/admin/courses", icon: "book-open" },
            { label: "Settings", href: "/admin/settings", icon: "settings" }
        ]
    },

    tutor: {
        links: [
            { label: "Dashboard", href: "/tutor", icon: "layout-dashboard" },
            { label: "My Courses", href: "/tutor/courses", icon: "book-open" },
            { label: "Create Course", href: "/tutor/courses/create", icon: "plus-circle" },
            { label: "Analytics", href: "/tutor/analytics", icon: "bar-chart" }
        ]
    },

    productOwner: {
        links: [
            { label: "Dashboard", href: "/product-owner", icon: "layout-dashboard" },
            { label: "All Admins", href: "/product-owner/admins", icon: "shield-check" },
            { label: "All Tutors", href: "/product-owner/tutors", icon: "graduation-cap" },
            { label: "All Students", href: "/product-owner/students", icon: "users" },
            { label: "Payments", href: "/product-owner/payments", icon: "credit-card" },
            { label: "Access Control", href: "/product-owner/access-control", icon: "key" },
        ]
    }
};
