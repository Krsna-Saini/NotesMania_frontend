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
import { useState } from "react"
import { Moon, Sun } from "lucide-react"
import Link from "next/link"
const CustomNavbar = () => {
    const dispatch = useDispatch()
    const router = useRouter()

    const isDarkMode = useSelector((state: { global: themeStatetype }) => state.global.darkMode)
    const isAuthenticated = useSelector((state: { global: themeStatetype }) => state.global.isAuthenticated)
    const userData = useSelector((state: { global: themeStatetype }) => state.global.user)

    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

    const navItems = [
        { name: "Docs", link: "/docs" },
        { name: "Groups", link: "/groups/_auto" },
        { name: "AI Assistance", link: "/ai-assistance" },
        { name: "About", link: "/about" },
    ]

    return (
        <div className="w-full z-40 sticky top-2 md:top-4">
            <Navbar>
                {/* Desktop Navigation */}
                <NavBody>
                    <NavbarLogo />

                    <NavItems items={navItems} />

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
