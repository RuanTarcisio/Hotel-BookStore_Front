"use client";

import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";

import { FaYoutube, FaInstagram, FaTwitter, FaFacebook } from "react-icons/fa";
import { useAuthStore } from "@/contexts/AuthStore";
import { Button } from "./ui/button";
import Dropdown from "./Dropdown";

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
  const { isAuthenticated, logout, loading, user } = useAuthStore();
  const router = useRouter();

  console.log(isAuthenticated);
  return (
    <header className="py-6 shadow-md">
      <div className="container mx-auto">
        <div className="flex flex-col sm:flex-row justify-between gap-6">
          {/* logo & social icons */}
          <div className="flex items-center gap-5 justify-center xl:w-max">
            {/* logo */}
            <Link href="/">
              <Image
                src="/assets/logo.svg"
                alt="Logo"
                width={160}
                height={160}
              />
            </Link>
            {/* separator */}
            <div className="w-[1px] h-[40px] bg-gray-300"> </div>
            {/* social icons */}
            <div className="flex gap-2">
              {socials.map((social, index) => {
                return (
                  <Link
                    key={index}
                    href={social.url}
                    target="_blank"
                    className="bg-accent text-white rounded-full hover:bg-accent-hover transition-colors duration-300 w-[28px] h-[28px] flex items-center justify-center text-xl"
                    aria-label={social.name}
                  >
                    {social.icon}
                  </Link>
                );
              })}
            </div>
          </div>
          {/* signin & signup */}
          <div className="">
            <div className="">
              {/* Auth Section */}
              {isAuthenticated ? (
                <Dropdown />
              ) : (
                <div>
                  <div className="flex items-center gap-2">
                    <Button
                      variant="outline"
                      onClick={() => router.push("/login")}
                      className="hidden sm:inline-flex border border-gray-300 bg-green-300 hover:bg-green-400 dark:border-gray-600 dark:text-white dark:bg-green-600 dark:hover:bg-green-800"
                    >
                      Entrar
                    </Button>
                    <Button
                      onClick={() => router.push("/register")}
                      className="hidden sm:inline-flex bg-blue-400 text-white hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600"
                    >
                      Registrar
                    </Button>
                  </div>
                </div>)}
              {/* {isAuthenticated ? (
                <Menu as="div" className="relative">
                  <MenuButton
                    as={Button}
                    variant="ghost"
                    className="hover:bg-gray-100 dark:hover:bg-gray-700"
                  >
                    <div className="w-12 h-12 rounded-full overflow-hidden ring-2 ring-primary-500 dark:ring-primary-400">
                      <img
                        src={avatarSrc}
                        alt="User avatar"
                        width={48}
                        height={48}
                        onError={() => setAvatarError(true)}
                        className="w-full h-full object-cover dark:bg-gray-200"
                      />
                    </div>
                  </MenuButton>

                  <MenuItems className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-md shadow-lg z-50 border border-gray-200 dark:border-gray-700">
                    <div className="p-1">
                      <MenuItem>
                        <button
                          onClick={() => router.push("/me/profile")}
                          className="flex items-center w-full px-4 py-2 text-sm rounded hover:bg-gray-100 dark:hover:bg-gray-700 text-black dark:text-white"
                        >
                          <User className="mr-2 h-4 w-4" />
                          Meu Perfil
                        </button>
                      </MenuItem>
                      <menuitem>
                        <button
                          onClick={() => router.push("/me/settings")}
                          className="flex items-center w-full px-4 py-2 text-sm rounded hover:bg-gray-100 dark:hover:bg-gray-700 text-black dark:text-white"
                        >
                          <Settings className="mr-2 h-4 w-4" />
                          Configurações
                        </button>
                      </MenuItem>
                    </div>
                    <div className="p-1 border-t border-gray-200 dark:border-gray-700">
                      <MenuItem>
                        <button
                          onClick={handleLogout}
                          className="flex items-center w-full px-4 py-2 text-sm rounded text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-900/20"
                        >
                          <LogOut className="mr-2 h-4 w-4" />
                          Sair
                        </button>
                      </MenuItem>
                    </div>
                  </MenuItems>
                </Menu>
              ) : (
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    onClick={() => router.push("/login")}
                    className="hidden sm:inline-flex border border-gray-300 bg-green-300 hover:bg-green-400 dark:border-gray-600 dark:text-white dark:bg-green-600 dark:hover:bg-green-800"
                  >
                    Entrar
                  </Button>
                  <Button
                    onClick={() => router.push("/register")}
                    className="hidden sm:inline-flex bg-blue-400 text-white hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600"
                  >
                    Registrar
                  </Button>
                </div>
              )} */}

            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;

{/*<div className="">
              {socials.map((social, index) => {
                return (
                  <Link
                    key={index}
                    href={social.url}
                    target="_blank"
                    className="inline-block mr-3 last:mr-0"
                    aria-label={social.name}
                  >
                    {social.icon}
                  </Link>}  
*/}