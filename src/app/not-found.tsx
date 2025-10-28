import Link from "next/link";

export default function NotFoundPage() {
  return (
    <div className='min-h-svh flex flex-col justify-center items-center bg-slate-200'>
      <h3 className='text-red-500 font-semibold text-2xl'>404</h3>
      <h1 className='text-cyan-800 font-semibold text-4xl '>Page Not Found</h1>
      <Link href={"/"} className='mt-6 custom-btn bg-slate-500 text-white'>
        Home
      </Link>
    </div>
  );
}
