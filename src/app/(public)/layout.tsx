import Footer from "@/components/layout/footer/Footer";
import MainNav from "@/components/layout/navigation/MainNavBar";
import { cn } from "@/lib/utils";

export default function PublicLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div
      className={cn(
        "flex flex-col min-h-dvh transition-colors duration-700 bg-linear-to-b",
        "from-white via-sky-50 to-blue-100",
        "dark:from-[#0a1128] dark:via-[#001f54] dark:to-[#034078]"
      )}
    >
      <MainNav />
      <main className='flex-1'>{children}</main>
      <Footer />
    </div>
  );
}
//
