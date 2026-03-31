// Admin Settings Page
export const adminSettingsContent = {
    heading: "Platform Settings",
    subtitle: "Configure platform preferences and integrations",

    sections: {
        general: {
            heading: "General Settings",
            platformName: "Platform Name",
            platformDescription: "Description",
            contactEmail: "Contact Email",
            supportUrl: "Support URL"
        },

        features: {
            heading: "Feature Flags",
            enableSignup: "Enable User Signup",
            enablePayments: "Enable Payments",
            enableCertificates: "Enable Certificates",
            enableNotifications: "Enable Notifications"
        },

        integrations: {
            heading: "Integrations",
            emailProvider: "Email Provider",
            paymentGateway: "Payment Gateway",
            analyticsProvider: "Analytics Provider",
            storageProvider: "Storage Provider"
        },

        security: {
            heading: "Security",
            twoFactorAuth: "Two-Factor Authentication",
            sessionTimeout: "Session Timeout (minutes)",
            passwordPolicy: "Password Policy",
            ipWhitelist: "IP Whitelist"
        }
    },

    actions: {
        save: "Save Changes",
        cancel: "Cancel",
        reset: "Reset to Defaults"
    },

    notifications: {
        saved: "Settings saved successfully",
        error: "Failed to save settings"
    }
};
