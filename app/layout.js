import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import FloatingNavbar from "@/components/FloatingNavbar";
import CustomCursor from "@/components/CustomCursor";
import Loader from "@/components/Loader";
import WhatsAppButton from "@/components/WhatsAppButton";

export const metadata = {
  title: "Prime Emmanuel | Elite Portfolio",
  description: "Senior Web Developer specializing in high-end, futuristic SaaS and creative digital experiences.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Loader />
        <SmoothScroll>
          <div className="noise" />
          <CustomCursor />
          <FloatingNavbar />
          <WhatsAppButton />
          <main>{children}</main>
        </SmoothScroll>
      </body>
    </html>
  );
}
