export default function Label({ children, className, htmlFor }) {
    return (
        <label
            htmlFor={htmlFor}
            className={`text-sm font-medium text-gray-700 tracking-tight ${className}`}
        >
            {children}
        </label>
    );
}
