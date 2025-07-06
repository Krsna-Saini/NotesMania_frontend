import { useState } from "react";
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion";
import { PlaceholdersAndVanishInput } from "@/components/ui/placeholder-and-vanish-input";
import { Cover } from "@/components/ui/cover";
import { StarIcon } from "lucide-react";
import { useCreateQueryMutation } from "@/state/Api/queries";
import { useSelector } from "react-redux";
import { themeStatetype } from "@/state/Global";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
const faqData = [
    {
        question: "What is Notes Mania?",
        answer:
            "Notes Mania is a platform where students can upload, manage, edit, and collaborate on their study materials all in one place.",
    },
    {
        question: "Is Notes Mania free to use?",
        answer:
            "Yes! You can get started for free. Premium features are available if you want more storage, collaboration tools, and AI-powered assistance.",
    },
    {
        question: "Can I edit PDFs directly?",
        answer:
            "Absolutely. Notes Mania includes an integrated PDF editor that lets you highlight, annotate, and comment on your PDFs without leaving the app.",
    },
    {
        question: "Is my data secure?",
        answer:
            "We use modern encryption and secure cloud storage to ensure your notes and documents stay private and safe.",
    },
    {
        question: "Can I share notes with friends?",
        answer:
            "Yes, Notes Mania allows you to collaborate in real-time with classmates, share notes, and even comment on each other’s content.",
    },
];
const placeholders = [
    "What is Notes Mania?",
    "Is Notes Mania free to use?",
    "Can I edit PDFs directly?",
    "Can I share notes with friends?",
    "Is my data secure?",
];
export function FAQSection() {

    const isAuthenticated = useSelector((state: { global: themeStatetype }) => state.global.isAuthenticated)
    const userId = useSelector((state: { global: themeStatetype }) => state.global.user.id)
    const [searchTerm, setSearchTerm] = useState("");
    const router = useRouter()
    const [createQueries] = useCreateQueryMutation()

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setSearchTerm(e.target.value)
    }

    const handleSubmit = () => {
        if (searchTerm.trim() === "") {
            return toast.info("Message is empty")
        }
        if (!isAuthenticated) {

            return toast("You have not logged in yet", {
                description: (
                    <span className="text-gray-800 dark:text-gray-200">
                        Login or create new account to send your feedback
                    </span>
                ),
                action: {
                    label: "Login",
                    onClick: () => router.push("/auth/login"),
                },
            })

        }
        toast.promise(
            createQueries({ userId, Question: searchTerm }).unwrap(),
            {
                loading: 'Sending your query...',
                success: (data) => data.error?"Failed to send query":"Query has been sent successfully.",
                error: 'Failed to send query',
            }
        );
        setSearchTerm("")
    }

    const filteredFAQs = faqData.filter((faq) =>
        faq.question.toLowerCase().includes(searchTerm.toLowerCase())
    );
    return (
        <div className="w-full max-w-4xl mx-auto px-4 py-10">
            <div className='flex flex-col items-center mb-10'>

                <div className='flex items-center w-fit px-4 gap-2 rounded-full py-2 border border-gray-400'>
                    <StarIcon className='size-5 text-pink-500' />
                    <span>Frequently Asked Questions</span>
                </div>
                <div className='py-6 max-w-2xl text-center'>
                    <h1 className='text-xl md:text-3xl lg:text-5xl font-semibold py-4'>Getting reply <Cover>quickly</Cover></h1>
                    <p className='mb-5'>
                        Have questions ? Find answers to common questions below or contact our friendly support team for
                        personalised help.
                    </p>
                </div>
            </div>
            <PlaceholdersAndVanishInput
                placeholders={placeholders}
                onChange={handleChange}
                onSubmit={handleSubmit}
            />

            <Accordion type="single" collapsible className="w-full space-y-2 min-h-90 mt-10">
                {filteredFAQs.length ? (
                    filteredFAQs.map((faq, index) => (
                        <AccordionItem key={index} value={`item-${index}`}>
                            <AccordionTrigger>{faq.question}</AccordionTrigger>
                            <AccordionContent>{faq.answer}</AccordionContent>
                        </AccordionItem>
                    ))
                ) : (
                    <p className="text-gray-500 text-center">No results found.</p>
                )}
            </Accordion>
        </div>
    );
}
