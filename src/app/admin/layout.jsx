import Navbar from "@/components/Navbar";
import "../globals.css";
export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-gray-700">
        <Navbar></Navbar>
        {children}
      </body>
    </html>
  );
}
