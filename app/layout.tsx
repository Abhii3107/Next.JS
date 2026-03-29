import Navbar from "./component/Navbar";
import "./globals.css";
import Providers from "./providers";

export const metadata = {
  title: "Next Pratice",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased">
        <Providers>
          <Navbar />
          {children}
        </Providers>
      </body>
    </html>
  );
}
