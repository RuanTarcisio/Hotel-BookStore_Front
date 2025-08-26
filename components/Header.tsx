"use client";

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
      <div className="container mx-auto px-4">
        <div className="flex flex-col sm:flex-row justify-between items-center gap-6">
          {/* Logo & Social Icons */}
          <div className="flex items-center gap-4 justify-center sm:justify-start w-full sm:w-auto">
            {/* Logo */}
            <Link href="/" className="flex-shrink-0">
              <Image
                src="/assets/logo.svg"
                alt="Logo"
                width={140}
                height={140}
                className="max-w-[120px] sm:max-w-[140px]"
              />
            </Link>
            {/* Separator */}
            <div className="hidden sm:block w-[1px] h-[40px] bg-gray-300" />
            {/* Social Icons */}
            <div className="flex gap-2 justify-center sm:justify-start">
              {socials.map((social, index) => (
                <Link
                  key={index}
                  href={social.url}
                  target="_blank"
                  className="bg-accent text-white rounded-full hover:bg-accent-hover transition-colors duration-300 w-[32px] h-[32px] flex items-center justify-center text-lg"
                  aria-label={social.name}
                >
                  {social.icon}
                </Link>
              ))}
            </div>
          </div>

          {/* Auth & Navigation */}
          <div className="flex items-center justify-center gap-4 w-full sm:w-auto">
            {isAuthenticated ? (
              <Dropdown />
            ) : (
              <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
                <Button
                  variant="outline"
                  onClick={() => router.push("/login")}
                  className="border border-gray-300 bg-green-300 hover:bg-green-400 dark:border-gray-600 dark:text-white dark:bg-green-600 dark:hover:bg-green-800 w-full sm:w-auto"
                >
                  Entrar
                </Button>
                <Button
                  onClick={() => router.push("/register")}
                  className="bg-blue-400 text-white hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 w-full sm:w-auto"
                >
                  Registrar
                </Button>
              </div>
            )}

            {/* Mobile Nav */}
            <div className="block sm:hidden">
              <MobileNav />
            </div>
            {/* Desktop Nav */}
            <div className="hidden sm:block">
              {/* Add desktop navigation links here if needed */}   
              <Nav />
              </div>
          </div>
        </div>
      </div>
    </header>
  );

};

export default Header;