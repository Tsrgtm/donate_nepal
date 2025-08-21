import { Form, Head, Link } from "@inertiajs/react";
import { route } from "ziggy-js";
import Guest from "@/Layouts/Guest";
import { Check, Eye, EyeOff, LoaderCircle } from "lucide-react";
import Label from "@/Components/UI/Label";
import { useState } from "react";

export default function Register() {
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    return (
        <Guest title="Create a new account">
            <Head title="Create a new account" />
            <Form
                method="POST"
                action={route("register.submit")}
                disableWhileProcessing
            >
                {({ processing, errors }) => (
                    <>
                        <div className="grid gap-6">
                            <div className="grid gap-2">
                                <Label htmlFor="name">Name</Label>
                                <input
                                    type="text"
                                    name="name"
                                    id="name"
                                    required
                                    placeholder="Name"
                                    tabIndex={1}
                                    autoComplete="name"
                                    autoFocus
                                    className="border border-gray-300 rounded-lg px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-green-500 bg-gray-100 shadow-xs"
                                />
                                <span className="text-red-500">
                                    {errors.name}
                                </span>
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="email">Email address</Label>
                                <input
                                    type="text"
                                    name="email"
                                    id="email"
                                    required
                                    placeholder="Email address"
                                    tabIndex={2}
                                    autoComplete="email"
                                    className="border border-gray-300 rounded-lg px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-green-500 bg-gray-100 shadow-xs"
                                />
                                <span className="text-red-500">
                                    {errors.email}
                                </span>
                            </div>
                            <div>
                                <Label htmlFor="password">Password</Label>
                                <div className="relative">
                                    <input
                                        id="password"
                                        type={
                                            showPassword ? "text" : "password"
                                        }
                                        name="password"
                                        required
                                        tabIndex={3}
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

                            <div>
                                <div>
                                    <Label htmlFor="password_confirmation">
                                        Confirm Password
                                    </Label>
                                </div>
                                <div className="relative">
                                    <input
                                        id="password_confirmation"
                                        type={
                                            showConfirmPassword
                                                ? "text"
                                                : "password"
                                        }
                                        name="password_confirmation"
                                        required
                                        tabIndex={4}
                                        placeholder="Confirm password"
                                        className="border border-gray-300 rounded-lg py-2 pl-3 pr-10 w-full focus:outline-none focus:ring-2 focus:ring-green-500 bg-gray-100 shadow-xs"
                                    />

                                    <button
                                        type="button"
                                        onClick={() =>
                                            setShowConfirmPassword(
                                                !showConfirmPassword
                                            )
                                        }
                                        className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700 focus:outline-none"
                                        tabIndex={-1}
                                        aria-label={
                                            showConfirmPassword
                                                ? "Hide confirm password"
                                                : "Show confirm password"
                                        }
                                    >
                                        {showConfirmPassword ? (
                                            <Eye className="w-5 h-5" />
                                        ) : (
                                            <EyeOff className="w-5 h-5" />
                                        )}
                                    </button>
                                </div>

                                <span className="text-red-500">
                                    {errors.password_confirmation}
                                </span>
                            </div>

                            <div className="mt-2 text-sm text-gray-600">
                                By signing up, you agree to our{" "}
                                <a
                                    href="/terms-and-conditions"
                                    className="text-emerald-600 hover:underline"
                                >
                                    Terms and Conditions
                                </a>{" "}
                                and{" "}
                                <a
                                    href="/privacy"
                                    className="text-emerald-600 hover:underline"
                                >
                                    Privacy Policy
                                </a>
                                .
                            </div>

                            <button
                                className="mt-4 w-full inline-flex gap-2 items-center justify-center focus:outline-none focus:ring-2 focus:ring-green-200 focus:ring-offset-0 btn btn-primary"
                                type="submit"
                                tabIndex={5}
                                disabled={processing}
                            >
                                {processing && (
                                    <LoaderCircle className="h-5 animate-spin" />
                                )}
                                Signup
                            </button>
                        </div>

                        <div className="text-center text-sm text-gray-500 mt-4">
                            Already have an account?{" "}
                            <Link
                                href={route("login")}
                                className="text-emerald-600 hover:underline"
                                tabIndex={6}
                            >
                                Login
                            </Link>
                        </div>
                    </>
                )}
            </Form>
        </Guest>
    );
}
