import type { Metadata } from "next";
import "./globals.css";
import { SessionProvider } from "next-auth/react";
import ClientProvider from "@/ClientProvider";
import UserContext from "@/context/UserContext";


export const metadata: Metadata = {
  title: "Authenthication",
  description: "next-auth project",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      
      <body>
    <ClientProvider >
      <UserContext>
        {children}
        </UserContext>
        </ClientProvider>
       
      </body>
    </html>
  );
}
