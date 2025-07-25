'use client'

import {
    Navbar,
    NavBody,
    NavItems,
    MobileNav,
    NavbarLogo,
    NavbarButton,
    MobileNavHeader,
    MobileNavToggle,
    MobileNavMenu,
} from "@/components/ui/resizable-navbar"
import { useDispatch, useSelector } from "react-redux"
import { toggleDarkMode, logout } from "@/state/Global"
import { themeStatetype } from "@/state/Global"
import { useRouter } from "next/navigation"
import { ReactNode, useState } from "react"
import { BookOpen, ChevronDown, FileArchive, Moon, Notebook, Search, Sparkles, Sun } from "lucide-react"
import { toast } from "sonner"
import type { LucideProps } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion"
import Link from "next/link"

const CustomNavbar = () => {
    const dispatch = useDispatch()
    const router = useRouter()
    const isDarkMode = useSelector((state: { global: themeStatetype }) => state.global.darkMode)
    const isAuthenticated = useSelector((state: { global: themeStatetype }) => state.global.isAuthenticated)
    const userData = useSelector((state: { global: themeStatetype }) => state.global.user)

    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

    const navItems = [
        { name: "Groups", link: "/groups/_auto" },
        { name: "Assistant", link: "/chat" },
        { name: "About", link: "/about" },
    ]

    return (
        <div className="w-full z-50 sticky top-2 md:top-4">
            <Navbar>
                {/* Desktop Navigation */}
                <NavBody>
                    <NavbarLogo />
                    <NavItems items={navItems}>
                        <FeatureComponent />
                    </NavItems>

                    <div className="flex items-center gap-2 ml-10">
                        {/* Dark Mode Toggle */}
                        <NavbarButton
                            variant="primary"
                            onClick={() => dispatch(toggleDarkMode())}
                            className="text-black transition"
                        >
                            {isDarkMode ? <Sun size={15} /> : <Moon size={15} />}
                        </NavbarButton>

                        {/* Auth Buttons */}
                        {isAuthenticated ? (
                            <div className="flex items-center gap-2">

                                <NavbarButton
                                    variant="dark"
                                    className="flex items-center gap-1"
                                    onClick={() => router.push("/profile")}
                                >
                                    <img
                                        src={userData.profileImageUrl || "/meeting4.jpg"}
                                        className="rounded-full size-5 object-cover"
                                        alt="Profile"
                                    />
                                    Profile
                                </NavbarButton>
                                <NavbarButton
                                    variant="dark"
                                    onClick={() => dispatch(logout())}
                                >
                                    Logout
                                </NavbarButton>
                            </div>
                        ) : (
                            <NavbarButton
                                variant="primary"
                                onClick={() => router.push("/auth/login")}
                            >
                                Login
                            </NavbarButton>
                        )}
                    </div>
                </NavBody>

                {/* Mobile Navigation */}
                <MobileNav>
                    <MobileNavHeader>
                        <NavbarLogo />
                        <MobileNavToggle
                            isOpen={isMobileMenuOpen}
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        />
                    </MobileNavHeader>

                    <MobileNavMenu
                        isOpen={isMobileMenuOpen}
                        onClose={() => setIsMobileMenuOpen(false)}
                    >
                        {navItems.map((item, idx) => (
                            <Link
                                key={`mobile-link-${idx}`}
                                href={item.link}
                                onClick={() => setIsMobileMenuOpen(false)}
                                className="relative text-neutral-600 dark:text-neutral-300"
                            >
                                <span className="block">{item.name}</span>
                            </Link>
                        ))}
                        <FeatureComponent />

                        <div className="flex w-full flex-col gap-3 pt-4">
                            {/* Dark Mode Toggle */}
                            <button
                                onClick={() => {
                                    dispatch(toggleDarkMode())
                                    setIsMobileMenuOpen(false)
                                }}
                                className="flex items-center justify-center text-muted-foreground hover:text-primary"
                            >
                                {isDarkMode ? <Sun size={20} /> : <Moon size={20} />} &nbsp;
                                <span>{isDarkMode ? "Light Mode" : "Dark Mode"}</span>
                            </button>

                            {isAuthenticated ? (
                                <>
                                    <NavbarButton
                                        onClick={() => {
                                            router.push("/profile")
                                            setIsMobileMenuOpen(false)
                                        }}
                                        variant="secondary"
                                        className="w-full"
                                    >
                                        Profile
                                    </NavbarButton>
                                    <NavbarButton
                                        onClick={() => {
                                            dispatch(logout())
                                            setIsMobileMenuOpen(false)
                                        }}
                                        variant="dark"
                                        className="w-full"
                                    >
                                        Logout
                                    </NavbarButton>
                                </>
                            ) : (
                                <NavbarButton
                                    onClick={() => {
                                        router.push("/auth/login")
                                        setIsMobileMenuOpen(false)
                                    }}
                                    variant="primary"
                                    className="w-full"
                                >
                                    Login
                                </NavbarButton>
                            )}
                        </div>
                    </MobileNavMenu>
                </MobileNav>
            </Navbar>
        </div>
    )
}

export default CustomNavbar

const FeatureComponent = () => {
    const router = useRouter();
    const [ShowFeature, setShowFeatures] = useState(false);
    const [showFeatureId, setShowFeatureId] = useState<NodeJS.Timeout | null>(null);

    const toggleShowFeature = () => setShowFeatures(prev => !prev);

    const handleMouseLeave = () => {
        if (window.innerWidth >= 768) {
            const Id = setTimeout(() => setShowFeatures(false), 200);
            setShowFeatureId(Id);
        }
    };

    const handleMouseEnter = () => {
        if (window.innerWidth >= 768) {
            if (showFeatureId) {
                clearTimeout(showFeatureId);
                setShowFeatureId(null);
            }
            setShowFeatures(true);
        }
    };

    const FeatureData = [
        {
            heading: "Docs",
            subHeading: "Upload and download docs",
            Icon: Notebook,
            action: () => {
                router.push("/docs");
                setShowFeatures(false);
            },
            buttonText: "Visit Now",
        },
        {
            heading: "Upgrade",
            subHeading: "Upgrade to advanced features",
            Icon: Sparkles,
            action: () => {
                router.push("/upgrade");
                setShowFeatures(false);
            },
            buttonText: "Upgrade",
        },
        {
            heading: "PDF Editor",
            subHeading: "Edit your PDF while reading",
            Icon: FileArchive,
            action: () => toast.info("Coming soon! We're working on this feature"),
            buttonText: "Checkout",
        },
        {
            heading: "Blogs",
            subHeading: "Read articles & tutorials",
            Icon: BookOpen,
            action: () => {
                router.push("/blogs");
                setShowFeatures(false);
            },
            buttonText: "Explore",
        },
        {
            heading:"Global Search",
            subHeading: "Search across all content",
            Icon: Search,
            action: () => {
                router.push("/global-search");
                setShowFeatures(false);
            },
            buttonText: "Search",
        }
    ];

    return (
        <div
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            onClick={toggleShowFeature}
            className="relative flex flex-col md:items-center"
        >
            <button className="flex items-center text-neutral-700 dark:text-white gap-0.5 md:p-2 rounded dark:hover:bg-neutral-800 hover:bg-gray-100">
                <span>Features</span>
                <ChevronDown size={16} className={`${ShowFeature ? "rotate-180" : ""} transition-all duration-500`} />
            </button>

            <AnimatePresence>
                {ShowFeature && (
                    <motion.div
                        onMouseEnter={handleMouseEnter}
                        onMouseLeave={handleMouseLeave}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="absolute w-80 lg:w-160 z-50 mt-2 grid grid-cols-1 lg:grid-cols-2 rounded-2xl p-2 dark:bg-accent bg-neutral-100 top-full"
                    >
                        {FeatureData.map((item, index) => (
                            <FeatureComponentItem
                                key={index}
                                func={item.action}
                                Icon={item.Icon}
                                heading={item.heading}
                                subHeading={item.subHeading}
                            >
                                <button className="p-1 px-2 bg-gray-100 border-gray-600 rounded-full border dark:border-neutral-200 dark:bg-accent text-xs">
                                    {item.buttonText}
                                </button>
                            </FeatureComponentItem>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};


const FeatureComponentItem = ({ func, heading, subHeading, Icon, children }: {
    func?: () => void
    heading: string,
    subHeading: string,
    Icon: React.FC<LucideProps>
    children?: ReactNode
}) => {
    return (
        <div
            onClick={(e) => {
                e.preventDefault()
                if (func) func()
            }}
            className="w-full cursor-pointer flex gap-1 items-center justify-between rounded-lg p-2 dark:text-white hover:bg-neutral-200 dark:hover:bg-neutral-700"
        >
            <div className="flex items-center gap-2">
                <Icon size={20} />
                <div>
                    <span className="">{heading}</span>
                    <p className="text-xs text-gray-700 dark:text-neutral-200">{subHeading}</p>
                </div>
            </div>
            {children}
        </div>
    )
}