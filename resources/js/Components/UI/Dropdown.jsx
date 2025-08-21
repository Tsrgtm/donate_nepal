import { useState, useEffect, useRef, cloneElement } from "react";

export default function Dropdown({ trigger, children, extraClassName }) {
    const [open, setOpen] = useState(false);
    const menuRef = useRef();

    // Close dropdown if clicked outside
    useEffect(() => {
        function handleClickOutside(event) {
            if (menuRef.current && !menuRef.current.contains(event.target)) {
                setOpen(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () =>
            document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    // Clone the trigger element to add onClick handler
    const triggerElement = cloneElement(trigger, {
        onClick: () => setOpen(!open),
    });

    return (
        <div className="relative" ref={menuRef}>
            {triggerElement}
            {open && (
                <div
                    className={`absolute right-0 mt-2 min-w-48 w-full bg-white border border-gray-200 rounded-lg overflow-hidden shadow-sm z-50 ${extraClassName}`}
                >
                    {children}
                </div>
            )}
        </div>
    );
}
