import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import SourceTracker from "@/components/SourceTracker";

export default function ShopLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navbar />
      <SourceTracker />
      <main className="mx-auto min-h-[60vh] max-w-7xl px-4 py-4">{children}</main>
      <Footer />
    </>
  );
}