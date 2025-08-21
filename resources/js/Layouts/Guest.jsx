import AppLogo from "@/Components/AppLogo";
import { usePage, Link } from "@inertiajs/react";

export default function Guest({ children, title, description }) {
    const { auth, appName } = usePage().props;

    if (auth.user) {
        return <Redirect to="/dashboard" />;
    }

    return (
        <div className="min-h-screen flex flex-col px-4 py-8 bg-gradient-to-br from-slate-200 to-gray-100">
            <div className="flex flex-col items-center justify-center max-w-md w-full m-auto">
                <Link href="/" className="mb-6">
                    <AppLogo />
                </Link>
                <div className="w-full rounded-lg bg-white shadow-xs p-4 sm:p-6 border border-gray-200">
                    <div className="mb-6 text-center">
                        <h1 className="text-xl font-bold">{title}</h1>
                        {description && (
                            <p className="mt-2 text-gray-600">{description}</p>
                        )}
                    </div>
                    {children}
                </div>
                <div className="mt-6 text-center">
                    <p className="text-xs text-gray-600">
                        &copy; {new Date().getFullYear()} {appName}. All rights
                        reserved.
                    </p>
                </div>
            </div>
        </div>
    );
}
