import { Footer } from "@/components/common";
import { CustomText } from "@/components/ui";

type PolicySection = {
    title?: string;
    subtitle?: string;
    content?: string[];
    list?: string[];
};

const privacyContent: PolicySection[] = [
    {
        title: "1. Introduction",
        content: [
            "Welcome to Prepfora.",
            "Prepfora is an examination preparation and personalized learning platform operated by Prepfora Technologies Limited, a company incorporated in Nigeria.",
            "We help students prepare for examinations such as WAEC, NECO, JAMB, and Post-UTME through practice questions, computer-based tests (CBT), mock examinations, personalized study plans, progress tracking, and educational recommendations.",
            "This Privacy Policy explains what personal information we collect, how we use and protect it, when we share it, and the rights you have regarding your information.",
            "By using Prepfora, you acknowledge that you have been provided with this Privacy Policy. Where consent is required, we will request it separately.",
            "We handle personal information in accordance with applicable data protection laws, including the Nigeria Data Protection Act 2023.",
        ],
    },
    {
        title: "2. Who We Are",
        content: [
            "Prepfora Limited is responsible for personal information collected and processed through the platform, except where we process information solely on behalf of a school or another organization.",
            "Company: Prepfora Technologies Limited",
            "Platform: Prepfora",
            "Website: https://prepfora.com/",
            "Privacy Contact: prepforaedu@gmail.com",
            "If you have questions about how we handle your personal information, you can contact us using the details above.",
        ],
    },
    {
        title: "3. Information We Collect",
        content: [
            "We collect information necessary to operate Prepfora, provide educational services, personalize learning, and maintain platform security.",
        ],
    },
    {
        subtitle: "3.1 Account Information",
        content: [
            "When you register or manage an account, we may collect:",
        ],
        list: [
            "Name, username, and email address.",
            "Login and authentication information.",
            "Age or date of birth where necessary.",
            "Examination type and examination year.",
            "Selected subjects, study goals, and learning preferences.",
            "School information, where applicable.",
        ],
    },
    {
        content: [
            "If you sign in using Google, we may receive your name, email address, Google account identifier, and permitted profile information. We do not receive your Google password.",
        ],
    },
    {
        subtitle: "3.2 Learning and Performance Information",
        content: [
            "When you use Prepfora's learning tools, we collect or generate information such as:",
        ],
        list: [
            "Questions attempted and answers submitted.",
            "Practice and mock examination results.",
            "Topics studied and revision history.",
            "Study-plan activity and completion.",
            "Learning progress and performance trends.",
            "Readiness scores and recommendations.",
            "Points, achievements, streaks, and leaderboard rankings.",
        ],
    },
    {
        content: [
            "We use this information to provide learning features and help you understand your examination preparation progress.",
        ],
    },
    {
        subtitle: "3.3 Technical and Usage Information",
        content: [
            "We may automatically collect technical information such as your IP address, device type, browser, login activity, platform usage, and error or security logs.",
            "This helps us operate, secure, troubleshoot, and improve Prepfora.",
        ],
    },
    {
        subtitle: "3.4 Payment Information",
        content: [
            "When you purchase a paid service, payment information may be processed by an authorized third-party payment provider.",
            "Prepfora may receive transaction details such as payment status, amount, date, transaction reference, and subscription information.",
            "Where payments are processed externally, Prepfora does not directly store complete payment-card details.",
        ],
    },
    {
        subtitle: "3.5 Communications",
        content: [
            "When you contact us, we may collect your contact details, messages, feedback, complaints, and related correspondence to provide support and respond to your requests.",
        ],
    },
    {
        title: "4. How We Use Your Information",
        content: [
            "We use personal information to:",
        ],
        list: [
            "Create and manage accounts.",
            "Provide practice questions, CBT tools, and mock examinations.",
            "Develop personalized study plans and learning recommendations.",
            "Track academic progress and generate readiness indicators.",
            "Provide achievements, rewards, and leaderboard features.",
            "Process payments and manage subscriptions.",
            "Provide authorized educational reports to schools, teachers, parents, or guardians.",
            "Send account notifications, study reminders, and important service updates.",
            "Respond to support requests.",
            "Maintain security and prevent fraud or misuse.",
            "Improve platform performance and educational features.",
            "Meet applicable legal and regulatory obligations.",
        ],
    },
    {
        content: [
            "We only process personal information for legitimate, specified purposes and seek to limit collection to what is necessary.",
        ],
    },
    {
        title: "5. Legal Bases for Processing",
        content: [
            "Under applicable Nigerian data protection law, we process personal information using appropriate legal grounds, including:",
        ],
        list: [
            "Contractual necessity: To create accounts and provide the educational services requested by users.",
            "Consent: For optional activities that require permission, such as certain marketing communications, public profile visibility, or non-essential tracking.",
            "Legitimate interests: Where permitted, to maintain platform security, prevent misuse, improve reliability, and support appropriate service operations, after considering users' rights and interests.",
            "Legal obligations: To comply with applicable financial, regulatory, and legal requirements.",
        ],
    },
    {
        content: [
            "Other legally permitted grounds may apply in limited circumstances.",
            "Where we rely on consent, you may withdraw it through available privacy controls or by contacting us.",
        ],
    },
    {
        title: "6. Artificial Intelligence and Personalized Learning",
        content: [
            "Prepfora may use artificial intelligence, automated systems, and learning algorithms to provide educational features.",
            "These systems may analyze your learning activities, practice results, study history, and progress to:",
        ],
        list: [
            "Recommend topics and practice questions.",
            "Suggest revision priorities.",
            "Personalize study plans.",
            "Generate educational explanations.",
            "Identify areas requiring additional preparation.",
            "Produce readiness indicators and performance insights.",
        ],
    },
    {
        content: [
            "Where third-party AI services are used, we will apply appropriate safeguards and limit the personal information shared to what is necessary for the relevant feature.",
            "We will not authorize third-party general-purpose AI providers to train their general-purpose models using identifiable student learning information without an appropriate lawful basis and required safeguards.",
            "Readiness scores and recommendations are educational estimates, not official examination results or guarantees of examination success or admission.",
            "Prepfora does not intend these educational recommendations to independently determine official examination outcomes, school placement, or admission decisions.",
            "Where applicable law grants rights concerning significant decisions made solely through automated processing, we will respect those rights.",
        ],
    },
    {
        title: "7. Children's Privacy",
        content: [
            "Prepfora is designed for students, including users under 18.",
            "We recognize the importance of protecting children's personal information.",
            "Where applicable law requires parental or guardian consent or authorization, we will obtain or facilitate it before processing the relevant information.",
            "We take particular care to:",
        ],
        list: [
            "Collect only information reasonably necessary for educational services.",
            "Protect children's learning and performance information.",
            "Limit unnecessary public disclosure.",
            "Apply appropriate safeguards to leaderboards and shared reports.",
            "Exercise additional care when using AI and personalized recommendations.",
            "Restrict unnecessary tracking and inappropriate advertising practices.",
            "Provide appropriate privacy controls and access restrictions.",
        ],
    },
    {
        content: [
            "Where required, certain features may be unavailable until appropriate parental or guardian authorization has been obtained.",
            "Parents or guardians may contact us regarding concerns about a child's personal information. We may request reasonable verification before responding to requests made on a child's behalf.",
        ],
    },
    {
        title: "8. When We Share Your Information",
        content: [
            "We do not sell users' personal information.",
            "We may share limited information with the following parties where necessary, authorized, and lawful.",
        ],
    },
    {
        subtitle: "Service Providers",
        content: [
            "We may work with trusted providers supporting hosting, authentication, payments, email delivery, artificial intelligence, security, analytics, and other platform operations.",
            "We seek to ensure that providers handling personal information on our behalf are subject to appropriate data protection and security obligations.",
        ],
    },
    {
        subtitle: "Schools and Teachers",
        content: [
            "Where Prepfora is used through a participating school or educational institution, authorized personnel may receive access to relevant student learning activities, results, progress, and educational reports.",
            "Access depends on the applicable service arrangement, permissions, and legal requirements.",
        ],
    },
    {
        subtitle: "Parents and Guardians",
        content: [
            "Students may be able to share educational reports with parents or guardians using supported features.",
            "Additional access may be permitted where appropriately authorized, required by law, or established through a school arrangement.",
        ],
    },
    {
        subtitle: "Leaderboards",
        content: [
            "Where leaderboard features are available, limited profile and performance information, such as display names, points, achievements, and rankings, may be visible to other users.",
            "We will apply appropriate privacy safeguards, particularly for children, and seek consent or provide controls where required.",
        ],
    },
    {
        subtitle: "Legal and Business Requirements",
        content: [
            "We may disclose information when legally required, to investigate security incidents, protect users, establish or defend legal claims, or support a lawful corporate transaction subject to appropriate safeguards.",
        ],
    },
    {
        title: "9. Payments and Third-Party Services",
        content: [
            "Prepfora may use third-party services for account authentication, payment processing, and other essential functionality.",
            "These providers may process certain information in accordance with their own privacy policies or their contractual arrangements with Prepfora.",
            "We encourage users to review relevant third-party privacy notices where those providers independently control personal information.",
        ],
    },
    {
        title: "10. Cookies and Similar Technologies",
        content: [
            "Prepfora may use cookies and similar technologies to maintain user sessions, support authentication, remember preferences, protect accounts, and operate the platform.",
            "Where analytics or other non-essential tracking technologies are used, we will provide appropriate information and obtain consent or offer privacy controls where required by applicable law.",
            "You may also manage certain cookie preferences through your browser settings.",
            "Disabling essential cookies may affect the functionality of Prepfora.",
        ],
    },
    {
        title: "11. Data Storage and International Transfers",
        content: [
            "Prepfora uses third-party technology infrastructure, including Railway, to support its services.",
            "Depending on our hosting configuration and service providers, personal information may be stored or processed outside Nigeria.",
            "Where information is transferred internationally, we will apply appropriate safeguards and comply with applicable Nigerian data protection requirements.",
            "These safeguards may include contractual protections, recognized transfer mechanisms, and other measures permitted by law.",
        ],
    },
    {
        title: "12. Data Retention and Account Deletion",
        content: [
            "We retain personal information only for as long as reasonably necessary to provide our services, meet legal obligations, resolve disputes, and maintain security.",
            "Retention periods may differ depending on the type of information and the purpose for which it was collected.",
            "Account and learning information may be retained while an account remains active and for a justified period afterward.",
            "Payment and transaction records may be retained for applicable legal, accounting, and tax requirements.",
            "Security logs and support records may be retained for legitimate operational, security, and compliance purposes.",
            "You may request account deletion through available account settings or by contacting us at prepforaedu@gmail.com.",
            "Following a valid request, we will delete or anonymize relevant personal information without undue delay, unless retention is legally required or permitted.",
            "Some information may remain temporarily in protected backups until those backups are deleted or overwritten under our backup procedures.",
        ],
    },
    {
        title: "13. Data Security",
        content: [
            "We use appropriate technical and organizational safeguards designed to protect personal information against unauthorized access, loss, misuse, alteration, and disclosure.",
            "These may include access controls, authentication safeguards, secure data transmission, monitoring, restricted administrative access, and infrastructure security measures.",
            "No online platform can guarantee absolute security.",
            "If a personal data breach occurs, we will investigate and respond appropriately, including notifying affected individuals or relevant authorities where required by law.",
        ],
    },
    {
        title: "14. Your Privacy Rights",
        content: [
            "Subject to applicable law, you may have the right to:",
        ],
        list: [
            "Access personal information we hold about you.",
            "Request correction of inaccurate information.",
            "Request deletion of information in appropriate circumstances.",
            "Object to or request restriction of certain processing.",
            "Withdraw consent where processing depends on consent.",
            "Request data portability where applicable.",
            "Exercise applicable rights relating to automated decision-making.",
            "Object to direct marketing.",
            "Lodge a complaint with the Nigeria Data Protection Commission.",
        ],
    },
    {
        content: [
            "To exercise your rights, contact prepforaedu@gmail.com.",
            "We may request reasonable information to verify your identity before processing a request.",
            "You may also contact the Nigeria Data Protection Commission (NDPC) if you have concerns about how your personal information is handled.",
        ],
    },
    {
        title: "15. Changes to This Privacy Policy",
        content: [
            "We may update this Privacy Policy to reflect changes in Prepfora's services, technology, data practices, or legal requirements.",
            "When material changes occur, we will provide appropriate notice through the platform, website, email, or another suitable communication channel.",
            "The date at the beginning of this policy indicates when it was last updated.",
            "Where a change requires consent or another legal action, we will take that step as required.",
        ],
    },
    {
        title: "16. Contact Us",
        content: [
            "If you have questions, concerns, or requests concerning this Privacy Policy or your personal information, please contact:",
            "Email: Info@prepfora.com",
            "Privacy Contact: prepforaedu@gmail.com",
            "We are committed to handling privacy-related requests responsibly and in accordance with applicable law.",
        ],
    },
];

export default function PrivacyPolicy() {
    return (
        <div className="w-full flex flex-col">
            <div className="flex h-full w-full flex-col items-center bg-[#EAEFFA] px-6 py-10 text-neutral-500">
                <div className="flex w-full max-w-[886px] flex-col gap-6 rounded-2xl bg-white p-4 lg:p-10">
                    <CustomText type="display-md">
                        PREPFORA PRIVACY POLICY
                    </CustomText>

                    {privacyContent.map((section, index) => (
                        <div key={section.title ? `${section.title}-${index}` : `section-${index}`} className="flex flex-col gap-2">
                            {section.title && (
                                <CustomText type="display-sm">
                                    {section.title}
                                </CustomText>
                            )}

                            {section.subtitle && (
                                <CustomText type="headline-sm">
                                    {section.subtitle}
                                </CustomText>
                            )}

                            {section.content?.map((paragraph, paragraphIndex) => (
                                <CustomText
                                    key={`${index}-paragraph-${paragraphIndex}`}
                                    type="body-lg"
                                >
                                    {paragraph}
                                </CustomText>
                            ))}

                            {section.list && (
                                <ul className="list-disc space-y-2 pl-6">
                                    {section.list.map((item, itemIndex) => (
                                        <li key={`${index}-item-${itemIndex}`}>
                                            <CustomText type="body-lg">
                                                {item}
                                            </CustomText>
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </div>
                    ))}
                </div>
            </div>
            <Footer />
        </div>
    );
}
