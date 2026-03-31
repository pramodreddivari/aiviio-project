// Common content types
export interface Link {
    name: string;
    href: string;
}

export interface SocialLink extends Link {
    icon: string;
}

export interface SocialProofContent {
    heading: string;
    logos: {
        name: string;
        src: string;
        alt: string;
    }[];
}

export interface Testimonial {
    text: string;
    author: string;
    role: string;
    rating?: number;
    image?: string;
    before?: string;
    after?: string;
}

export interface ResultMetric {
    value: string;
    label: string;
    description: string;
    icon?: string;
}

export interface ResultsContent {
    heading: string;
    subtitle: string;
    metrics: ResultMetric[];
    disclaimer: string;
    cta: CTAButton;
}

export interface ComparisonFeature {
    name: string;
    aiviio: boolean | string;
    youtube: boolean | string;
    others: boolean | string;
    selfLearning: boolean | string;
}

export interface ComparisonContent {
    heading: string;
    columns: string[];
    features: ComparisonFeature[];
}

export interface GuaranteeContent {
    heading: string;
    text: string;
    icon: string;
}

export interface Course {
    title: string;
    description: string;
    duration: string;
    level: string;
    badge?: string;
    features: string[];
    price: string;
    curriculum: {
        title: string;
        items: string[];
    }[];
}

export interface Feature {
    title: string;
    description: string;
    icon: string;
}

export interface Project {
    title: string;
    desc: string;
    tags: string[];
    category: string;
    icon: string;
}

export interface Stat {
    value: string;
    label: string;
}

export interface CTAButton {
    text: string;
    href: string;
}

export interface Urgency {
    text: string;
    endDate?: string;
    seatsLeft?: number;
}

export interface HeroContent {
    badge: {
        text: string;
    };
    heading: {
        main: string;
        highlight: string;
    };
    subheading: string;
    description: string;
    cta: {
        primary: CTAButton;
        secondary?: CTAButton;
    };
    stats: Stat[];
    urgency?: Urgency;
}

// Auth types
export interface FormField {
    label: string;
    placeholder: string;
}

export interface LoginContent {
    brand: {
        name: string;
        tagline: string;
    };
    heading: string;
    subheading: string;
    form: {
        email: FormField;
        password: FormField;
        rememberMe: string;
        forgotPassword: string;
        submitButton: string;
    };
    divider: string;
    socialButtons: {
        github: string;
        google: string;
    };
    signup: {
        text: string;
        link: string;
    };
    testimonials: Testimonial[];
}

export interface SignupStep {
    question: string;
    options: {
        value: string;
        label: string;
        icon: string;
    }[];
}

export interface SignupContent {
    brand: {
        name: string;
        tagline: string;
    };
    steps: SignupStep[];
    finalStep: {
        heading: string;
        form: {
            name: FormField;
            email: FormField;
            password: FormField;
        };
        submitButton: string;
        terms: string;
    };
    login: {
        text: string;
        link: string;
    };
    navigation: {
        back: string;
        next: string;
        skip: string;
    };
}

// Dashboard types
export interface DashboardStat {
    label: string;
    icon: string;
}

export interface DashboardLink {
    label: string;
    href: string;
    icon: string;
}

export interface HeaderContent {
    search: {
        placeholder: string;
    };
    notifications: {
        title: string;
        empty: string;
        markAllRead: string;
    };
    profile: {
        viewProfile: string;
        settings: string;
        logout: string;
    };
    logoutDialog: {
        title: string;
        description: string;
        cancel: string;
        confirm: string;
    };
}

export interface SidebarContent {
    brand: {
        name: string;
    };
    proAccount: {
        label: string;
        validUntil: string;
    };
    student: {
        links: DashboardLink[];
    };
    admin: {
        links: DashboardLink[];
    };
    tutor: {
        links: DashboardLink[];
    };
}

export interface StudentDashboardContent {
    greeting: (name: string) => string;
    subtitle: string;
    stats: {
        streak: DashboardStat;
        progress: Omit<DashboardStat, 'icon'>;
        certificates: Omit<DashboardStat, 'icon'>;
    };
    sections: {
        continue: {
            heading: string;
            emptyState: string;
        };
        recommended: {
            heading: string;
            emptyState: string;
        };
    };
    quickActions: DashboardLink[];
}

export interface ProfileContent {
    heading: string;
    subtitle: string;
}

// About Section
export interface Instructor {
    name: string;
    role: string;
    bio: string;
    image: string;
    achievements: string[];
}

export interface AboutContent {
    heading: {
        main: string;
        highlight: string;
    };
    description: string[];
    features: {
        title: string;
        description: string;
    }[];
    instructor?: Instructor;
}

// Features Section
export interface Tool {
    name: string;
    icon: string;
    logo?: string;
}

export interface Bonus {
    title: string;
    description: string;
    value: string; // e.g. "Worth ₹5000"
    image?: string;
    icon?: string;
}

export interface FeaturesContent {
    badge: {
        text: string;
    };
    heading: string;
    description: string;
    features: Feature[];
    tools?: Tool[];
    bonuses?: Bonus[];
    cta: CTAButton;
}

// FAQ Section
export interface FAQContent {
    heading: string;
    subtitle: string;
    faqs: {
        question: string;
        answer: string;
    }[];
}

// Training Plans Section
export interface TrainingPlansContent {
    heading: string;
    subtitle: string;
    badge: string;
    plans: {
        name: string;
        subtitle?: string;
        weeks: {
            week: string;
            title: string;
            desc: string;
        }[];
    }[];
}
export interface AdminDashboardContent {
    greeting: string;
    subtitle: string;
    stats: {
        totalUsers: DashboardStat;
        activeCourses: DashboardStat;
        revenue: DashboardStat;
        engagement: DashboardStat;
    };
    actions: {
        addUser: string;
        serverLogs: string;
        exportData: string;
    };
    sections: {
        recentUsers: {
            heading: string;
            viewAll: string;
        };
        systemHealth: {
            heading: string;
            status: {
                operational: string;
                degraded: string;
                down: string;
            };
        };
    };
}

export interface TutorDashboardContent {
    greeting: (name: string) => string;
    subtitle: string;
    stats: {
        totalStudents: DashboardStat;
        activeCourses: DashboardStat;
        avgRating: DashboardStat;
        earnings: DashboardStat;
    };
    actions: {
        createCourse: string;
        viewAnalytics: string;
    };
    sections: {
        myCourses: {
            heading: string;
            emptyState: string;
            createFirst: string;
        };
        recentActivity: {
            heading: string;
            emptyState: string;
        };
    };
}

export interface PersonaCourse extends Course {
    bestFor: string;
    successStory?: {
        text: string;
        author: string;
    };
    roi?: string;
    emi?: string;
}

export interface PersonaContent {
    slug: string;
    name: string;
    age: string;
    icon: string;
    description: string;
    painPoints: string[];
    goals: string[];
    courseNeeds: string[];
    pricingSensitivity: string;
    recommendedCourses: PersonaCourse[];
}


export interface DiscoveryOption {
    id: string;
    label: string;
    description?: string;
    icon?: string;
}

export interface DiscoveryQuestion {
    id: string;
    type: 'single-select' | 'multi-select' | 'slider';
    question: string;
    subheading?: string;
    options?: DiscoveryOption[];
    personaSpecific?: boolean;
    sliderConfig?: {
        min: number;
        max: number;
        step: number;
        unit?: string;
        markers: { value: number; label: string }[];
    };
}
