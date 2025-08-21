export default function Footer() {
    return (
        <footer className="bg-gray-200 text-center lg:text-left">
            <div className="container mx-auto p-4">
                <div className="flex flex-col lg:flex-row items-center justify-center lg:justify-between">
                    <p className="mb-4 lg:mb-0">
                        &copy; {new Date().getFullYear()} Laravel React. All
                        rights reserved.
                    </p>
                    <p>
                        Built with{" "}
                        <a
                            href="https://laravel.com"
                            className="text-blue-500 hover:underline"
                        >
                            Laravel
                        </a>{" "}
                        and{" "}
                        <a
                            href="https://reactjs.org"
                            className="text-blue-500 hover:underline"
                        >
                            React
                        </a>
                    </p>
                </div>
            </div>
        </footer>
    );
}
