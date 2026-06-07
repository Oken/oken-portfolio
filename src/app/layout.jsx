import "./globals.css";

export const metadata = {
  title: "Dr. Chinonso Oken — Clinical Software Architect",
  description:
    "Accredited medical doctor (MBBS Ife) and senior full-stack engineer bridging the gap between healthcare informatics and scalable system logic.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="bg-[#070a13] text-slate-100 antialiased min-h-screen">
        {children}
      </body>
    </html>
  );
}
