import { usePage } from "@inertiajs/react";
import App from "@/layouts/App";

export default function Home() {
    const { auth } = usePage().props;
    return (
        <App>
            <div className="container mx-auto py-8">
                {auth.isLoggedIn ? (
                    <h1 className="text-4xl font-bold">
                        Welcome, {auth.user.name}!
                    </h1>
                ) : (
                    <h1 className="text-4xl font-bold">Welcome to the app!</h1>
                )}
                <p className="mt-4">
                    This is a demo app built with Laravel and React.
                </p>
            </div>
        </App>
    );
}
