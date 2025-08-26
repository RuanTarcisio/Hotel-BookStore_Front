"use client";

import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetHeader,
  SheetTitle,
} from "./ui/sheet";
import { VisuallyHidden } from "@radix-ui/react-visually-hidden"

import { FaBars } from "react-icons/fa";
import Link from "next/link";

const navLinks = [
 
    { name: "Inicio", path: "/" },
    { name: "Restaurante", path: "/services" },
    { name: "Piscina", path: "/resume" },
    { name: "Best deals", path: "/work" },
    { name: "Contato", path: "/contact" },
  
];

const MobileNav = () => {
  return (
    <Sheet>
      <SheetTrigger className="text-2xl text-primary items-center">
        <FaBars className="" />
      </SheetTrigger>
      <SheetContent side="left" className="flex justify-center items-center">
         <SheetHeader>
          {/* ✅ Ocultando o título visualmente, mas mantendo acessibilidade */}
          <VisuallyHidden>
            <SheetTitle>Menu de navegação</SheetTitle>
          </VisuallyHidden>
        </SheetHeader>
        <nav className="flex flex-col gap-8 text-center">
          {navLinks.map((link, index) => {
            return (
              <Link 
                key={index} 
                href={link.path} 
                className= "text-2xl font-primary hover:text-accent-hover transition-all"
              >
                {link.name}
              </Link>
            )
          })}
        </nav>
      </SheetContent>
    </Sheet>
  )
}

export default MobileNav

// import { usePathname, useRouter } from "next/navigation";
// import {
//   Sheet,
//   SheetContent,
//   SheetTrigger,
//   SheetHeader,
// } from "./ui/sheet";
// import { CiMenuFries } from "react-icons/ci";
// import Link from "next/link";
// import { motion } from "framer-motion";
// import { useEffect, useState } from "react";

// const navLinks = {
//   en: [
//     { name: "home", path: "/" },
//     { name: "services", path: "/services" },
//     { name: "resume", path: "/resume" },
//     { name: "projects", path: "/work" },
//     { name: "contact", path: "/contact" },
//   ],
//   pt: [
//     { name: "início", path: "/" },
//     { name: "serviços", path: "/services" },
//     { name: "resumo", path: "/resume" },
//     { name: "projetos", path: "/work" },
//     { name: "contato", path: "/contact" },
//   ]
// };

// const MobileNav = () => {
//   const router = useRouter();
//   const { language, setLang } = useLanguage();
//   const [isOpen, setIsOpen] = useState(false);

//   const links = navLinks[language] || navLinks.en;

//   return (
//     <div className="md:hidden">
//       <Sheet open={isOpen} onOpenChange={setIsOpen}>
//         <SheetTrigger className="flex items-center justify-center p-2 rounded-full hover:bg-accent/10 transition-all duration-300 group">
//           <CiMenuFries className="text-3xl text-accent group-hover:text-accent-hover transition-colors" />
//         </SheetTrigger>
        
//         <SheetContent className="flex flex-col bg-gradient-to-b from-primary/90 to-primary/70 backdrop-blur-sm">
//           <SheetHeader className="sr-only">Menu de navegação</SheetHeader>
          
//           <motion.div 
//             className="mt-24 mb-16 text-center"
//             initial={{ opacity: 0, y: -20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ delay: 0.1 }}
//           >
//             <Link 
//               href={`/`} 
//               className="inline-block"
//               onClick={() => setIsOpen(false)}
//             >
//               <h1 className="text-4xl font-bold whitespace-nowrap transition-all duration-500 hover:scale-105">
//                 Dev<span className="text-accent">.</span>Correria
//               </h1>
//             </Link>
//           </motion.div>
          
//           <nav className="flex flex-col items-center gap-6">
//             {links.map((link, index) => {
//               const href = `/${link.path === "/" ? "" : link.path}`;
//               const isActive = pathname === href || 
//                               (link.path === "/" && pathname === `/`);
              
//               return (
//                 <motion.div
//                   key={index}
//                   initial={{ opacity: 0, x: -20 }}
//                   animate={{ opacity: 1, x: 0 }}
//                   transition={{ delay: 0.2 + index * 0.1 }}
//                   className="w-full text-center"
//                 >
//                   <Link
//                     href={href}
//                     onClick={() => setIsOpen(false)}
//                     className={`
//                       relative px-4 py-2 text-xl font-medium capitalize 
//                       transition-all duration-300 hover:text-accent
//                       ${isActive 
//                         ? "text-accent font-semibold" 
//                         : "text-white/90 hover:text-white"}
//                     `}
//                     prefetch={false}
//                   >
//                     {link.name}
//                     {isActive && (
//                       <motion.span 
//                         className="absolute bottom-0 left-0 w-full h-0.5 bg-accent"
//                         layoutId="mobileNavUnderline"
//                         transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
//                       />
//                     )}
//                   </Link>
//                 </motion.div>
//               );
//             })}
            

//           </nav>
//         </SheetContent>
//       </Sheet>
//     </div>
//   );
// };

// export default MobileNav;