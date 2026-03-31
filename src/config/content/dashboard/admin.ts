export const adminDashboardContent = {
    greeting: "Admin Dashboard",
    subtitle: "Manage your platform",

    stats: {
        totalUsers: {
            label: "Total Users",
            icon: "users"
        },
        activeCourses: {
            label: "Active Courses",
            icon: "book-open"
        },
        revenue: {
            label: "Revenue",
            icon: "dollar-sign"
        },
        engagement: {
            label: "Engagement Rate",
            icon: "trending-up"
        }
    },

    actions: {
        addUser: "Add User",
        serverLogs: "Server Logs",
        exportData: "Export Data"
    },

    sections: {
        recentUsers: {
            heading: "Recent Users",
            viewAll: "View All Users"
        },
        systemHealth: {
            heading: "System Health",
            status: {
                operational: "Operational",
                degraded: "Degraded Performance",
                down: "System Down"
            }
        }
    }
};
