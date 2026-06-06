import "./globals.css";
import AuthProvider from "@/components/AuthProvider";

export const metadata = {
  title: "TradeDesk — Stock Trading App",
  description: "Paper trading dashboard built with Next.js",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900 antialiased">
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
