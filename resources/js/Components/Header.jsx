import { Search, User, LogOut, Settings } from "lucide-react";
import AppLogo from "./AppLogo";
import { usePage, Link, Form } from "@inertiajs/react";
import Dropdown from "@/Components/UI/Dropdown";
import { route } from "ziggy-js";

export default function Header() {
    const { auth } = usePage().props;
    return (
        <header className="bg-white shadow-sm py-3">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-3 justify-between text-sm tracking-tight">
                    <div className="lg:flex items-center justify-start">
                        <button
                            type="button"
                            className="lg:hidden text-gray-700 hover:text-gray-900 hover:bg-gray-100 p-2 rounded-md"
                            onClick={() =>
                                document.body.classList.toggle("menu-open")
                            }
                        >
                            <svg
                                className="w-6 h-6"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                                xmlns="http://www.w3.org/2000/svg"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M4 6h16M4 12h16M4 18h16"
                                />
                            </svg>
                        </button>
                        <div className="hidden lg:inline-flex items-center space-x-4">
                            <Link
                                href="/explore"
                                className="text-gray-700 hover:text-gray-900 hover:bg-gray-100 btn"
                            >
                                Explore
                            </Link>
                            <Link
                                href="/donate"
                                className="text-gray-700 hover:text-gray-900 hover:bg-gray-100 btn"
                            >
                                Donate
                            </Link>
                            <Link
                                href="/about"
                                className="text-gray-700 hover:text-gray-900 hover:bg-gray-100 btn"
                            >
                                About
                            </Link>
                        </div>
                    </div>
                    <div className="flex items-center justify-center">
                        <a href="/">
                            <AppLogo className="h-6 sm:h-8 md:h-8 lg:h-10 w-auto" />
                        </a>
                        {/* <span className="text-xl font-bold">Laravel React</span> */}
                    </div>
                    <div className="flex items-center justify-end gap-4">
                        <Link
                            href="/search"
                            className="text-gray-700 hover:text-gray-900 hover:bg-gray-100 inline-flex items-center justify-center h-10 w-10 rounded-lg"
                        >
                            <Search className="text-gray-700 w-5" />
                        </Link>
                        {auth.isLoggedIn ? (
                            <div className="hidden xs:block">
                                <Dropdown
                                    extraClassName="min-w-60"
                                    trigger={
                                        <img
                                            src={auth.user.profile_photo_url}
                                            alt={auth.user.name}
                                            className="w-10 h-10 rounded-full cursor-pointer border border-gray-300 shadow-xs"
                                        />
                                    }
                                >
                                    <div className="flex items-center p-2 gap-2 border-b border-gray-300">
                                        <img
                                            src={auth.user.profile_photo_url}
                                            alt={auth.user.name}
                                            className="w-10 h-10 rounded-full border border-gray-300 shadow-xs"
                                        />
                                        <div className="truncate">
                                            <h4 className="font-medium text-lg">
                                                {auth.user.name}
                                            </h4>
                                            <span className="text-gray-500 text-sm">
                                                {auth.user.email}
                                            </span>
                                        </div>
                                    </div>
                                    <div className="w-full flex flex-col p-2 gap-2">
                                        <Link
                                            href="/profile"
                                            className="inline-flex gap-2 hover:bg-gray-100 items-center btn"
                                        >
                                            <User className="w-5 h-5" />
                                            Profile
                                        </Link>

                                        <Link
                                            href="/settings"
                                            className="inline-flex gap-2 hover:bg-gray-100 items-center btn"
                                        >
                                            <Settings className="w-5 h-5" />
                                            Settings
                                        </Link>

                                        <Form
                                            method="POST"
                                            action={route("logout")}
                                            className="w-full"
                                        >
                                            <button
                                                type="submit"
                                                className="inline-flex gap-2 w-full hover:bg-red-600 hover:text-red-100 items-center btn"
                                            >
                                                <LogOut className="w-5 h-5" />
                                                Logout
                                            </button>
                                        </Form>
                                    </div>
                                </Dropdown>
                            </div>
                        ) : (
                            <>
                                <Link
                                    href="/login"
                                    className="text-gray-700 hover:text-gray-900 hover:bg-gray-100 btn lg:block hidden"
                                >
                                    Login
                                </Link>
                                <div className="lg:hidden hidden h-10 w-10 xs:inline-flex items-center justify-center bg-gray-200 rounded-full shadow-xs">
                                    <User className="w-5 h-5 text-gray-500" />
                                </div>
                            </>
                        )}
                        <Link
                            href="/start-campaign"
                            className="btn btn-primary lg:block hidden"
                        >
                            Start a Campaign
                        </Link>
                    </div>
                </div>
            </div>
        </header>
    );
}
