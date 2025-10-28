import Footer from "@/components/layout/footer/Footer";
import MainNav from "@/components/layout/navigation/MainNavBar";

export default function PublicLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className='flex flex-col min-h-dvh'>
      <MainNav />
      <main className='flex-1'>{children}</main>
      <Footer />
    </div>
  );
}
