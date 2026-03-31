import "./globals.css";

export const metadata = {
  title: "Kennedy Chinedu Osueke — Full Stack Engineer",
  description:
    "Full-stack developer focused on scalable platforms, developer tooling, and high-performance web applications.",
  keywords: [
    "full stack developer",
    "next.js",
    "react",
    "web engineer",
    "product engineer",
  ],
  openGraph: {
    title: "Kennedy Chinedu Osueke — Full Stack Engineer",
    description:
      "Full-stack developer focused on scalable platforms, developer tooling, and high-performance web applications.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
      </head>
      <body>
        <div className="scanline" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
