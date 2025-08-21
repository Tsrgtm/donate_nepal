import Footer from "@/Components/Footer";
import Header from "@/Components/Header";

export default function App({ children }) {
    return (
        <div className="min-h-screen flex flex-col">
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
        </div>
    );
}
