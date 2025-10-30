import Link from "next/link";

export default function Footer() {
  return (
    <footer className='py-4 border-t'>
      <div className='container max-w-6xl mx-auto flex justify-center items-center'>
        {/* left side */}
        <div className='text-center md:text-left'>
          <p className='text-sm text-gray-400'>
            <Link href={"/"} className='text-blue-400'>
              ©{" "}
            </Link>
            {new Date().getFullYear()} MySite. All rights reserved.
          </p>
        </div>

        {/* Right side: Links */}
      </div>
    </footer>
  );
}
