import "./globals.css";
import Navbar from "./components/Navbar";
import Chatbot from "./components/Chatbot"; // ✅ move to top

export const metadata = {
  title: "Future Tech",
  description: "AI Powered EdTech Platform",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900">

        {/* Navbar */}
        <Navbar />

        {/* Page Content */}
        <main>{children}</main>

        {/* ✅ Chatbot INSIDE body */}
        <Chatbot />

        {/* Footer */}
        <footer className="bg-black text-white mt-20 px-6 md:px-10 py-12">
          <p className="text-center text-gray-500">
            © 2026 Future Tech. All rights reserved.
          </p>
        </footer>

      </body>
    </html>
  );
}