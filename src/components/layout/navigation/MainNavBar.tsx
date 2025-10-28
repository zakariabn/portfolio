import Image from "next/image";
import NavLink from "../../shared/NavLink";

interface INavItem {
  href: string;
  label: string;
}

export default function MainNav() {
  const navItems: INavItem[] = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/project", label: "Project" },
    { href: "/blog", label: "Blog" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <nav className='border-b'>
      <div className='container mx-auto flex items-center justify-between px-4 py-2'>
        {/* logo / home link */}
        <div className=''>
          <NavLink href={"/"}>
            <Image
              src={"/signature_logo.png"}
              alt='Logo'
              width={100}
              height={85}
            />
          </NavLink>
        </div>

        {/* navigation links */}
        <ul className='grow flex justify-center gap-6'>
          {navItems.map((item: INavItem) => (
            <li key={item.href}>
              <NavLink href={item.href}>{item.label}</NavLink>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
