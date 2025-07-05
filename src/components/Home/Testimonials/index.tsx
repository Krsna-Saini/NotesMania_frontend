import AnimatedTestimonials from "@/components/ui/animated-testimonials";
import { Cover } from "@/components/ui/cover";
import { Smile } from "lucide-react";

const Testimonials = () => {
    const testimonials = [
        {
            quote:
                "Notes Mania has changed the way I study! Everything from uploading notes to collaborating with friends is super easy and organized.",
            name: "Aarav Sharma",
            designation: "Student at IIT Bombay",
            src: "/review1.jpg",
        },
        {
            quote:
                "The PDF editor and document manager are lifesavers during exam time. I can highlight, annotate, and keep everything in one place.",
            name: "Riya Kapoor",
            designation: "Medical Student at AIIMS Delhi",
            src: "/review2.jpg",
        },
        {
            quote:
                "We use Notes Mania in our study group to share class notes and assignments. It’s fast, clean, and super reliable!",
            name: "Tanmay Gupta",
            designation: "Engineering Student at NIT Trichy",
            src: "/review3.jpg",
        },
        {
            quote:
                "As a teacher, Notes Mania makes it super easy to distribute study materials and keep track of class notes. Love the simplicity!",
            name: "Nisha Verma",
            designation: "Physics Professor at Delhi University",
            src: "/review4.jpg",
        },
        {
            quote:
                "With Notes Mania, I can finally keep my handwritten and digital notes in sync. It’s like having a smart study assistant!",
            name: "Mehul Jain",
            designation: "UPSC Aspirant, Delhi",
            src: "/review5.jpg",
        },
    ];

    return (
        <div>
            <div className='flex flex-col items-center'>

                <div className='flex items-center w-fit px-4 gap-2 rounded-full py-2 border border-gray-400'>
                    <Smile className='size-5 text-pink-500' />
                    <span>Explore Features</span>
                </div>
                <div className='py-6 max-w-2xl text-center'>
                    <h1 className='text-xl md:text-2xl lg:text-4xl font-semibold py-1'>Hear from our <Cover>customers</Cover></h1>
                    <p className='mb-5'>
                        Trusted by customers for results that truly matter.
                    </p>
                </div>
            </div>
            <AnimatedTestimonials testimonials={testimonials} />
        </div>
    );
}
export default Testimonials