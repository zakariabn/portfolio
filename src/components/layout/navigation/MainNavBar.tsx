import ThemeSupportedLogo from "@/components/shared/ThemeSupportedLogo";
import ToggleThemeButton from "@/components/shared/ToggleTheme";
import Link from "next/link";
import NavLink from "../../shared/NavLink";

interface INavItem {
  href: string;
  label: string;
}

export default function MainNav() {
  const navItems: INavItem[] = [
    { label: "home", href: "/" },
    { label: "about", href: "/about" },
    { label: "project", href: "/project" },
    { label: "blog", href: "/blog" },
    { label: "contact", href: "/contact" },
  ];

  return (
    <nav className=''>
      <div className='container z-100 mx-auto flex items-center justify-between px-4 py-2'>
        {/* logo / home link */}
        <div className='mt-3'>
          <NavLink href={"/"}>
            <ThemeSupportedLogo />
          </NavLink>
        </div>

        {/* navigation links */}
        <ul className={`grow flex font-normal justify-center gap-6`}>
          {navItems.map((item: INavItem) => (
            <li key={item.href}>
              <NavLink href={item.href}>{item.label}</NavLink>
            </li>
          ))}

          {/* portfolio owner section */}
          <li key={"dashboard"} className=''>
            <Link href={"/dashboard"} className='text-foreground/30'>
              Dashboard
            </Link>
          </li>
        </ul>

        <ToggleThemeButton />
      </div>
    </nav>
  );
}
