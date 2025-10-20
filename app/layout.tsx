import type { Metadata } from "next";
import "./globals.css";
import ReactQueryProvider from "../lib/Provider";



export const metadata: Metadata = {
  title: "Datos",
  description: "Datos Task",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`antialiased bg-[#020817] text-white`}
      > 
      <ReactQueryProvider>{children} </ReactQueryProvider>
        
      </body>
    </html>
  );
}
