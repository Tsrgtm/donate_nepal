import { usePage } from "@inertiajs/react";

export default function AppLogo({ className, style, children, ...props }) {
    const { appName } = usePage().props;
    return (
        <img
            className={className ? className : "h-8 w-auto"}
            style={style}
            src="/assets/images/new-logo.png"
            alt={appName}
            {...props}
        />
    );
}
