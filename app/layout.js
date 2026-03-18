import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import FloatingNavbar from "@/components/FloatingNavbar";
import CustomCursor from "@/components/CustomCursor";

export const metadata = {
  title: "Prime Emmanuel | Elite Portfolio",
  description: "Senior Web Developer specializing in high-end, futuristic SaaS and creative digital experiences.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <SmoothScroll>
          <div className="noise" />
          <CustomCursor />
          <FloatingNavbar />
          <main>{children}</main>
        </SmoothScroll>
      </body>
    </html>
  );
}
