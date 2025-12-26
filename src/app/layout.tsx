import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
    title: "praKsis | Educational Intelligence OS",
    description: "The Operating System for Modern Education Networks.",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="pt-BR" className={inter.variable}>
            <body className="bg-platinum text-titanium-800 antialiased selection:bg-karteira-orange selection:text-white">
                {children}
            </body>
        </html>
    );
}
