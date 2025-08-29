

import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";

import { FaYoutube, FaInstagram, FaTwitter, FaFacebook } from "react-icons/fa";
import { useAuthStore } from "@/contexts/AuthStore";
import { Button } from "./ui/button";
import Dropdown from "./Dropdown";
import MobileNav from "./MobileNav";
import Nav from "./Nav";

const socials = [
  {
    name: "YouTube",
    icon: <FaYoutube />, // size={20} color="red" />,
    url: "#",
  },
  {
    name: "Instagram",
    icon: <FaInstagram />, //size={20}      color="#E1306C" />,
    url: "#"
  },
  {
    name: "Facebook",
    icon: <FaFacebook />,
    // size={20}    color="#2416e7ff" 
    url: "#"
  },
  {
    name: "Twitter",
    icon: <FaTwitter />, //     size={20}      color="#1DA1F2" />,
    url: "#"
  }
]

const Header = () => {
  const { isAuthenticated } = useAuthStore();
  const router = useRouter();

  return (
   <header className="py-4 shadow-md">
  <div className="mx-auto px-4">
    <div className="flex items-center justify-between gap-4">
      
      {/* 1 - Logo + Social */}
      <div className="flex items-center px-14 gap-4">
        <Link href="/" className="flex-shrink-0">
          <Image
            src="/assets/logo.svg"
            alt="Logo"
            width={140}
            height={140}
            className="max-w-[140px] sm:max-w-[140px]"
          />
        </Link>
        <div className="hidden sm:block w-px h-10 bg-gray-300" />
        <div className="hidden sm:flex gap-2">
          {socials.map((social, index) => (
            <Link
              key={index}
              href={social.url}
              target="_blank"
              aria-label={social.name}
              className="bg-accent text-white rounded-full hover:bg-accent-hover transition-colors duration-300 w-8 h-8 flex items-center justify-center text-lg"
            >
              {social.icon}
            </Link>
          ))}
        </div>
      </div>

      {/* 2 - Navegação Desktop */}
      <div className="hidden md:block">
        <Nav />
      </div>

      {/* 3 - Autenticação + MobileNav */}
      <div className="flex items-center gap-3">
        {isAuthenticated ? (
          <Dropdown />
        ) : (
          <div className="flex gap-2">
            <Button
              variant="outline"
              onClick={() => router.push("/login")}
              className="border border-gray-300 bg-green-300 hover:bg-green-400 dark:border-gray-600 dark:text-white dark:bg-green-600 dark:hover:bg-green-800"
            >
              Entrar
            </Button>
            <Button
              onClick={() => router.push("/register")}
              className="bg-blue-400 text-white hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600"
            >
              Registrar
            </Button>
          </div>
        )}
        {/* Mobile Navigation */}
        <div className="block md:hidden">
          <MobileNav />
        </div>
      </div>
    </div>
  </div>
</header>

  );

};

export default Header;