import React from "react";


type HeadingComponentProps = {
    text: string;
    size?: 'sm' | 'md' | 'lg';
    centered?: boolean;
    bold?: boolean;
};

const HeadingComponent = ({
    text,
    size = 'md',
    centered = false,
    bold = true,
}: HeadingComponentProps) => {

    const sizeClasses = {
        sm: 'text-base md:text-lg',
        md: 'text-lg md:text-xl lg:text-2xl',
        lg: 'text-2xl md:text-3xl lg:text-4xl',
    };

    return (
        <div className={`relative w-full flex flex-col justify-center my-6 ${centered ? 'items-center' : ''}`}>
            <div className="w-full border border-gray-200 dark:border-gray-700"></div>
            <div className={`absolute top-1/2 -translate-y-1/2 bg-white dark:bg-black px-3 py-1 ${centered ? 'left-1/2 -translate-x-1/2' : ''}`}>
                <span className={`${sizeClasses[size]} ${bold ? 'font-semibold' : 'font-normal'}`}>
                    {text}
                </span>
            </div>
        </div>
    );
};

export default HeadingComponent