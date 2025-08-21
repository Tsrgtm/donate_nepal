import { Form, Head, Link } from "@inertiajs/react";
import { route } from "ziggy-js";
import Guest from "@/Layouts/Guest";
import { Check, Eye, EyeOff, LoaderCircle } from "lucide-react";
import Label from "@/Components/UI/Label";
import { useState } from "react";

export default function Login({ canResetPassword }) {
    const [showPassword, setShowPassword] = useState(false);

    return (
        <Guest title="Login to your account">
            <Head title="Login to your account" />
            <Form
                method="POST"
                action={route("login.submit")}
                disableWhileProcessing
            >
                {({ processing, errors }) => (
                    <>
                        <div className="grid gap-6">
                            <div className="grid gap-2">
                                <Label htmlFor="email">Email address</Label>
                                <input
                                    type="text"
                                    name="email"
                                    id="email"
                                    required
                                    placeholder="Email address"
                                    tabIndex={1}
                                    autoComplete="email"
                                    autoFocus
                                    className="border border-gray-300 rounded-lg px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-green-500 bg-gray-100 shadow-xs"
                                />
                                <span className="text-red-500">
                                    {errors.email}
                                </span>
                            </div>
                            <div>
                                <div>
                                    <Label htmlFor="password">Password</Label>
                                    {canResetPassword && (
                                        <Link
                                            href={route("password.request")}
                                            className="text-emerald-600 hover:underline"
                                        >
                                            Forgot your password?
                                        </Link>
                                    )}
                                </div>
                                <div className="relative">
                                    <input
                                        id="password"
                                        type={
                                            showPassword ? "text" : "password"
                                        }
                                        name="password"
                                        required
                                        tabIndex={2}
                                        autoComplete="current-password"
                                        placeholder="Password"
                                        className="border border-gray-300 rounded-lg py-2 pl-3 pr-10 w-full focus:outline-none focus:ring-2 focus:ring-green-500 bg-gray-100 shadow-xs"
                                    />

                                    <button
                                        type="button"
                                        onClick={() =>
                                            setShowPassword(!showPassword)
                                        }
                                        className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700 focus:outline-none"
                                        tabIndex={-1}
                                        aria-label={
                                            showPassword
                                                ? "Hide password"
                                                : "Show password"
                                        }
                                    >
                                        {showPassword ? (
                                            <Eye className="w-5 h-5" />
                                        ) : (
                                            <EyeOff className="w-5 h-5" />
                                        )}
                                    </button>
                                </div>

                                <span className="text-red-500">
                                    {errors.password}
                                </span>
                            </div>

                            <div className="flex items-center space-x-3 relative">
                                <input
                                    type="checkbox"
                                    name="remember"
                                    id="remember"
                                    tabIndex={3}
                                    className="sr-only peer"
                                />
                                <Label
                                    htmlFor="remember"
                                    className="inline-flex items-center space-x-2 cursor-pointer group"
                                >
                                    <div className="h-5 w-5 rounded-md bg-gray-100 shadow-xs border border-gray-300 group-peer-checked:bg-emerald-600 group-peer-checked:border-green-500 flex items-center justify-center">
                                        <Check className="w-4 text-white group-peer-checked:block hidden" />
                                    </div>
                                    <span>Remember me</span>
                                </Label>
                            </div>

                            <button
                                className="mt-4 w-full inline-flex gap-2 items-center justify-center focus:outline-none focus:ring-2 focus:ring-green-200 focus:ring-offset-0 btn btn-primary"
                                type="submit"
                                tabIndex={4}
                                disabled={processing}
                            >
                                {processing && (
                                    <LoaderCircle className="h-5 animate-spin" />
                                )}
                                Login
                            </button>
                        </div>

                        <div className="text-center text-sm text-gray-500 mt-4">
                            Don't have an account?{" "}
                            <Link
                                href={route("register")}
                                className="text-emerald-600 hover:underline"
                                tabIndex={5}
                            >
                                Sign up
                            </Link>
                        </div>
                    </>
                )}
            </Form>
        </Guest>
    );
}
