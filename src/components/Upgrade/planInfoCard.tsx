import { AnimatePresence,motion } from "framer-motion";
import { CheckCircle } from "lucide-react";
import { NavbarButton } from "../ui/resizable-navbar";

interface PriceAndInfoCardArgs {
    heading: string;
    subHeading: string;
    MonthlyPricing: string;
    YearlyPricing: string;
    planDuration: "month" | "year";
    Services: Array<string>;
    func?: () => void;
    actionLabel: string;
}
const PriceAndInfoCard = ({
    heading,
    subHeading,
    MonthlyPricing,
    YearlyPricing,
    planDuration,
    Services,
    func,
    actionLabel
}: PriceAndInfoCardArgs) => {
    return (
        <div className='lg:w-1/3 hover:bg-accent/50 max-w-fit mx-auto w-full flex flex-col justify-between p-4 md:p-8 '>
            <div>
                <h1 className='font-bold py-4'>{heading}</h1>

                {/* Price Info */}
                <AnimatePresence mode="wait">
                    <motion.strong
                        key={planDuration}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 20 }}
                        transition={{ duration: 0.3 }}
                        className=' text-3xl md:text-5xl py-4 inline-block'
                    >
                        {planDuration === "month" ? MonthlyPricing : YearlyPricing}
                    </motion.strong>
                </AnimatePresence>

                <p className='py-5 text-sm'>{subHeading}</p>

                {/* Rendering Services */}
                <div className='space-y-2 my-8 md:space-y-4 text-gray-700 dark:text-gray-400 text-sm'>
                    {
                        Services.map((service, index) => {
                            return (
                                <div key={index} className='flex gap-2 md:gap-3'>
                                    <CheckCircle size={18} className='translate-y-1 min-w-6' />
                                    <span className='text-sm md:text-base '>{service}</span>
                                </div>
                            )
                        })
                    }
                </div>

            </div>
            <NavbarButton
                onClick={func}
            >
                {actionLabel}
            </NavbarButton>
        </div>
    )
}
export default PriceAndInfoCard