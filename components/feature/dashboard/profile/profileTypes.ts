export interface ProfileBadgeItem {
    id: string;
    name: string;
    description?: string;
    image?: string;
    earnedAt?: string | null;
    isEarned?: boolean;
    type: "percent" | "medal" | "faded";
}

export interface UserProfileData {
    firstName: string;
    lastName: string;
    handle: string;
    email: string;
    phone: string;
    stateOfResidence: string;
    universityOfInterest: string;
    walletBalance: number;
    currentBadge: string;
    avatarUrl?: string;
    examTypes: string[];
    goals: {
        exam: string;
        goal: string;
    }[];
    badges: ProfileBadgeItem[];
}

export const INITIAL_USER_PROFILE: UserProfileData = {
    firstName: "Jane",
    lastName: "Doe",
    handle: "@jane123",
    email: "jan****@gmail.com",
    phone: "+2348066641977",
    stateOfResidence: "Lagos State",
    universityOfInterest: "Obafemi Awolowo University",
    walletBalance: 4000,
    currentBadge: "No badge yet",
    avatarUrl: "",
    examTypes: ["WAEC", "JAMB"],
    goals: [
        { exam: "WAEC", goal: "Get at least 5 A's" },
        { exam: "JAMB", goal: "Score 350+" },
    ],
    badges: [],
};
