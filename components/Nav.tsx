import Link from "next/link";

const navLinks = [

  { name: "Inicio", path: "/" },
  { name: "Restaurante", path: "/services" },
  { name: "Piscina", path: "/resume" },
  { name: "Best deals", path: "/work" },
  { name: "Contato", path: "/contact" },

];

const Nav = () => {
  return (
    <nav>
      <ul className="flex flex-col sm:flex-row gap-6">
        {navLinks.map((link, index) => {
          return (
            <li key={index} className="">
              <Link href={link.path} className="text-[13px] hover:text-gray-300 uppercase tracking-[3px] transition-all">
                {link.name}
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}

export default Nav