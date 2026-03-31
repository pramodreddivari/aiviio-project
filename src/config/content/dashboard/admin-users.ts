// Admin Users Management
export const adminUsersContent = {
    heading: "User Management",
    subtitle: "Manage users, roles, and permissions",

    actions: {
        addUser: "Add User",
        importUsers: "Import Users",
        exportUsers: "Export Users"
    },

    filters: {
        all: "All Users",
        students: "Students",
        tutors: "Tutors",
        admins: "Admins",
        active: "Active",
        inactive: "Inactive"
    },

    table: {
        name: "Name",
        email: "Email",
        role: "Role",
        status: "Status",
        joinedDate: "Joined",
        lastActive: "Last Active",
        actions: "Actions"
    },

    roles: {
        student: "Student",
        tutor: "Tutor",
        admin: "Admin"
    },

    status: {
        active: "Active",
        inactive: "Inactive",
        suspended: "Suspended"
    },

    userActions: {
        edit: "Edit",
        suspend: "Suspend",
        delete: "Delete",
        resetPassword: "Reset Password",
        viewProfile: "View Profile"
    },

    dialog: {
        deleteTitle: "Delete User",
        deleteDescription: "Are you sure you want to delete this user? This action cannot be undone.",
        suspendTitle: "Suspend User",
        suspendDescription: "Are you sure you want to suspend this user?",
        cancel: "Cancel",
        confirm: "Confirm"
    }
};
