import { Footer } from "@/components/common";
import { CustomText } from "@/components/ui";

type TermSection = {
    title?: string;
    subtitle?: string;
    content?: string[];
    list?: string[];
};


const termsContent: TermSection[] = [
    {
        content: [
            "Welcome to Prepfora.",
            'These Terms and Conditions (“Terms”) govern your use of Prepfora\'s website, mobile application, learning platform and related services (collectively, the “Services”).',
            "By creating an account, purchasing a plan or using Prepfora, you agree to these Terms. If you are a minor, a parent or legal guardian must provide any consent required by applicable law.",
            "Please also read our Privacy Policy, which explains how we collect, use and protect personal data.",
        ],
    },
    {
        title: "Important Things to Know",
        content: [
            "Before using Prepfora, please understand that:",
        ],
        list: [
            "Prepfora is an exam-preparation and educational support platform.",
            "We do not guarantee examination scores, grades, admission, scholarships or other academic outcomes.",
            "Readiness scores and personalized recommendations are preparation tools, not official predictions or substitutes for the complete examination syllabus.",
            "Practice questions and mock examinations are for preparation purposes; we do not guarantee that Prepfora questions will appear in an actual examination.",
            "Unless expressly stated otherwise, Prepfora is not affiliated with or endorsed by JAMB, WAEC, NECO, universities or other examination bodies.",
            "Your statutory rights as a consumer are not excluded by these Terms.",
        ],
    },
    {
        title: "1. About Prepfora",
        content: [
            "Prepfora is an educational technology platform designed to help students prepare for examinations including JAMB/UTME, WAEC, NECO and Post-UTME examinations.",
            "Depending on your plan and the features currently available, Prepfora may provide:",
        ],
        list: [
            "CBT practice and mock examinations;",
            "practice questions and explanations;",
            "personalized study plans and recommendations;",
            "progress and performance tracking;",
            "readiness scores and preparation insights;",
            "study resources;",
            "PrepPoints and rewards; and",
            "other educational tools introduced from time to time.",
        ],
    },
    {
        content: [
            "Features may differ between free and paid plans and may evolve as Prepfora develops.",
        ],
    },
    {
        title: "2. Eligibility and Students Under 18",
        content: [
            "Prepfora may be used by students who are under 18.",
            "Where applicable law requires parental or guardian consent before a minor may create an account, purchase a service or have personal data processed, the required consent must be obtained.",
            "Parents and guardians who authorize a minor to use Prepfora should review these Terms and our Privacy Policy and, where appropriate, supervise the minor's use of the Services.",
            "We may use reasonable age or parental-consent verification measures where required for legal, privacy or safety purposes.",
            "Further information about how we handle children's personal data is provided in our Privacy Policy.",
        ],
    },
    {
        title: "3. Accounts and Account Security",
        content: [
            "You may need an account to access certain Prepfora features.",
            "You agree to:",
        ],
        list: [
            "provide accurate information;",
            "keep your login details secure;",
            "not sell, transfer or improperly share your account;",
            "not impersonate another person; and",
            "notify us if you reasonably believe your account has been accessed without authorization.",
        ],
    },
    {
        content: [
            "We may request additional verification where we reasonably suspect fraud, unauthorized access or misuse.",
        ],
    },
    {
        title: "4. Educational Services, Recommendations and Exam Results",
        content: [
            "Prepfora provides educational tools to support examination preparation. Your results, however, depend on many factors outside our control.",
        ],
    },
    {
        subtitle: "No Guarantee of Results",
        content: [
            "Prepfora does not guarantee:",
        ],
        list: [
            "any particular JAMB/UTME score;",
            "any particular WAEC or NECO grade;",
            "any particular Post-UTME result;",
            "admission to an educational institution;",
            "a scholarship; or",
            "any other specific academic outcome.",
        ],
    },
    {
        content: [
            "Performance information provided by Prepfora should therefore not be interpreted as a promise of future examination results.",
        ],
    },
    {
        subtitle: "Readiness Scores and Performance Insights",
        content: [
            "Prepfora may provide readiness scores, progress indicators and other performance insights based on available information such as practice results, mock examinations, study activity and topic coverage.",
            "A Prepfora readiness score is an internal preparation indicator. It is not an official examination assessment, guaranteed prediction or assurance of your actual examination result.",
        ],
    },
    {
        subtitle: "Personalized Recommendations",
        content: [
            "Prepfora may recommend subjects, topics, questions or revision activities based on your activity and performance.",
            "These recommendations are intended to help you prioritize your preparation. They do not replace the complete applicable examination syllabus or mean that topics not recommended by Prepfora can safely be ignored.",
        ],
    },
    {
        subtitle: "Practice Questions and Mock Examinations",
        content: [
            "Prepfora's practice questions, CBT exercises and mock examinations are provided for educational and preparation purposes.",
            "We do not guarantee that:",
        ],
        list: [
            "Prepfora questions will appear in an actual examination;",
            "a Prepfora mock examination will exactly reproduce an official examination; or",
            "your Prepfora performance will match your actual examination result.",
        ],
    },
    {
        title: "5. Examination Bodies and Third Parties",
        content: [
            "Prepfora may refer to JAMB, WAEC, NECO, universities and other organizations to identify examinations for which we provide preparation support.",
            "Unless we expressly announce an official partnership, such references do not mean that Prepfora is affiliated with, sponsored by, approved by or endorsed by those organizations.",
            "JAMB, WAEC, NECO and other third-party names and trademarks belong to their respective owners.",
        ],
    },
    {
        title: "6. Paid Plans and Payments",
        content: [
            "Some Prepfora Services may be free while others require payment.",
            "Before payment, we will provide the material information applicable to your purchase, including, where relevant:",
        ],
        list: [
            "the price;",
            "what the plan includes;",
            "the duration of access;",
            "whether access expires;",
            "whether payment is one-time or recurring; and",
            "any applicable renewal or material usage conditions.",
        ],
    },
    {
        content: [
            "The information presented at checkout forms part of the terms of your purchase.",
            "Where a plan automatically renews, the recurring nature of the payment and applicable renewal conditions will be disclosed before purchase as required by law.",
            "Payments may be processed by third-party payment providers. You must use a payment method you are authorized to use.",
            "If payment fails, is reversed, charged back or is reasonably suspected of fraud, we may temporarily restrict the corresponding paid access while the matter is investigated.",
        ],
    },
    {
        title: "7. Refunds and Cancellations",
        content: [
            "Refunds and cancellations will be handled in accordance with applicable Nigerian consumer-protection law.",
            "A refund or other appropriate remedy may be available where, for example:",
        ],
        list: [
            "you were charged more than once for the same purchase;",
            "payment was taken but paid access was not provided because of a verified technical problem attributable to Prepfora;",
            "an incorrect amount was charged;",
            "Prepfora cannot provide a material part of the paid service purchased; or",
            "applicable law otherwise entitles you to a refund, cancellation or other remedy.",
        ],
    },
    {
        content: [
            "A change of mind after substantial use of a digital service may not automatically qualify for a refund, except where applicable law provides otherwise.",
            "To request a refund, contact prepforaedu@gmail.com with sufficient information for us to identify and investigate the transaction.",
            "Approved refunds will be processed through the applicable payment process. Processing times may depend on your bank or payment provider.",
            "Nothing in these Terms limits any refund, cancellation or other consumer right that cannot lawfully be excluded.",
        ],
    },
    {
        title: "8. PrepPoints and Rewards",
        content: [
            "Prepfora may provide PrepPoints or other rewards to eligible users.",
            "Unless otherwise stated:",
        ],
        list: [
            "PrepPoints are platform rewards and are not money;",
            "they have no cash value and cannot be exchanged for cash;",
            "they cannot be sold or transferred;",
            "they may only be redeemed for eligible benefits made available by Prepfora; and",
            "expiry periods or additional conditions may apply where disclosed.",
        ],
    },
    {
        content: [
            "You must not obtain or manipulate PrepPoints through bots, fraudulent accounts, exploits, manipulated activity or other improper methods. Fraudulently obtained points may be cancelled.",
            "We may reasonably modify or discontinue a rewards programme. If a change materially affects already-earned rewards, we will take reasonable steps to notify affected users and handle those rewards fairly, subject to applicable law.",
        ],
    },
    {
        title: "9. Intellectual Property and Acceptable Use",
        content: [
            "Prepfora and its licensors own or have rights to the intellectual property used in the Services, including our original questions, explanations, study materials, software, graphics, branding, databases, recommendations and other original content.",
            "We grant you a limited, personal, non-exclusive and non-transferable right to use Prepfora for lawful educational purposes.",
            "You must not, without authorization:",
        ],
        list: [
            "copy, sell or commercially redistribute Prepfora content;",
            "systematically download or reproduce our question bank;",
            "scrape or extract our content or data;",
            "use Prepfora content to create an unauthorized competing product;",
            "hack or disrupt the platform;",
            "introduce malware or harmful code;",
            "manipulate scores, results or PrepPoints;",
            "create fraudulent accounts or impersonate another person;",
            "sell or improperly transfer accounts; or",
            "use Prepfora for fraudulent or unlawful purposes.",
        ],
    },
    {
        content: [
            "We may investigate suspected misuse and take reasonable action where appropriate.",
        ],
    },
    {
        title: "10. Privacy and Personal Data",
        content: [
            "Our Privacy Policy explains what personal data we collect, why we collect it, how we use and share it, how long it may be retained, the rights available to users and how we handle children's personal data.",
            "Please read the Privacy Policy together with these Terms.",
            "Where consent is legally required for particular processing activities, we will seek that consent in accordance with applicable law.",
        ],
    },
    {
        title: "11. Service Availability and Changes",
        content: [
            "We may update, improve, replace or discontinue Prepfora features as the platform develops.",
            "Access may occasionally be interrupted because of maintenance, security issues, technical problems or circumstances outside our reasonable control.",
            "Where a change materially affects a paid service, we will take reasonable steps to communicate it and provide any remedy required by applicable law.",
            "We may also update these Terms to reflect changes to Prepfora, legal requirements, security practices or our operations. Where changes are material, we will take reasonable steps to notify affected users.",
            "The latest version will display its effective or last-updated date.",
        ],
    },
    {
        title: "12. Suspension and Termination",
        content: [
            "We may restrict, suspend or terminate an account where we reasonably believe this is necessary because of:",
        ],
        list: [
            "fraud or attempted fraud;",
            "hacking or security threats;",
            "serious or repeated breaches of these Terms;",
            "manipulation of PrepPoints, scores or platform systems;",
            "unauthorized copying or commercial distribution of Prepfora materials;",
            "unlawful activity; or",
            "legal or regulatory requirements.",
        ],
    },
    {
        content: [
            "Where appropriate, we may provide notice or an opportunity to address the issue.",
            "If a paid account is terminated, any remaining paid access will be handled fairly and in accordance with applicable law.",
            "You may stop using Prepfora at any time, subject to any applicable subscription or cancellation conditions.",
        ],
    },
    {
        title: "13. Third-Party Services, Liability and Consumer Rights",
        content: [
            "Prepfora may use or link to third-party services, including payment processors, communications providers, analytics services and external educational resources. Those services may have their own terms and privacy policies.",
            "To the extent permitted by law, Prepfora is not responsible for independent third-party services or circumstances outside our reasonable control.",
            "Prepfora's educational tools, readiness indicators and recommendations are preparation aids and not guarantees of examination, admission or academic outcomes.",
            "Nothing in these Terms excludes or limits any liability, consumer right or remedy that cannot lawfully be excluded or limited.",
        ],
    },
    {
        title: "14. Complaints, Support and Contact Information",
        content: [
            "For account problems, technical support, billing questions, refund requests or complaints, please contact us:",
            "Email : prepforaedu@gmail.com",
            "We will aim to acknowledge and resolve complaints within a reasonable period, taking into account the nature of the issue.",
            "Privacy-related enquiries should be made using the contact details provided in our Privacy Policy.",
        ],
    },
    {
        title: "15. Governing Law and Disputes",
        content: [
            "These Terms are governed by the laws of the Federal Republic of Nigeria, subject to any mandatory rights and protections that apply to you.",
            "If you have a complaint or dispute, we encourage you to contact Prepfora first so that we can try to resolve it fairly and promptly.",
            "Nothing in these Terms prevents you from exercising any right available under applicable law to approach a competent court, regulator, consumer-protection authority or other appropriate body.",
        ],
    },
    {
        title: "16. General Terms and Acceptance",
        content: [
            "If any part of these Terms is found to be unlawful or unenforceable, the remaining provisions will continue to apply to the extent permitted by law.",
            "Our failure to enforce a provision immediately does not mean that we have permanently waived our right to enforce it.",
            "These Terms, together with our Privacy Policy, applicable checkout information and any other terms expressly incorporated into them, govern your use of Prepfora.",
            "By creating an account, purchasing a plan or otherwise accepting these Terms through Prepfora, you confirm that you have had a reasonable opportunity to read and understand them and agree to be bound by them.",
            "Where parental or guardian consent is required by applicable law, the relevant parent or guardian must provide that consent.",
            "Nothing in these Terms is intended to waive or restrict any statutory right that cannot legally be waived or restricted.",
        ],
    },
];

export default function TermAndCondition() {
    return (
        <div className="w-full flex flex-col">
            <div className="flex h-full w-full flex-col items-center bg-[#EAEFFA] px-6 py-10 text-neutral-500">
                <div className="flex w-full max-w-[886px] flex-col gap-6 rounded-2xl bg-white p-4 lg:p-10">
                    <CustomText type="display-md">
                        PREPFORA TERMS AND CONDITIONS
                    </CustomText>

                    {termsContent.map((section, index) => (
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
