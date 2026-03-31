export const tutorDashboardContent = {
    greeting: (name: string) => `Hello, ${name}`,
    subtitle: "Here's what's happening with your courses today.",

    stats: {
        totalStudents: {
            label: "Total Students",
            icon: "users"
        },
        activeCourses: {
            label: "Active Courses",
            icon: "book-open"
        },
        avgRating: {
            label: "Avg. Rating",
            icon: "star"
        },
        earnings: {
            label: "This Month",
            icon: "dollar-sign"
        }
    },

    actions: {
        createCourse: "Create New Course",
        viewAnalytics: "View Analytics"
    },

    sections: {
        myCourses: {
            heading: "My Courses",
            emptyState: "You haven't created any courses yet",
            createFirst: "Create Your First Course"
        },
        recentActivity: {
            heading: "Recent Activity",
            emptyState: "No recent activity"
        }
    }
};
