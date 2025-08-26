import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuTrigger
} from './ui/dropdown-menu';

import { Avatar, AvatarImage, AvatarFallback } from './ui/avatar';
import Link from 'next/link';
import { FaCalendarCheck, FaHome, FaSignOutAlt } from 'react-icons/fa';
import { useAuthStore } from '@/contexts/AuthStore';

const Dropdown = () => {
  const { loading, user, logout } = useAuthStore();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button className="flex items-center gap-3 p-2 rounded-md hover:bg-accent/10 transition cursor-pointer">
          <Avatar className="w-10 h-10">
            <AvatarImage
              src={user?.profileImage || '/assets/avatar-placeholder.png'}
              alt={user?.name || 'Usuário'}
            />
            <AvatarFallback>{user?.name ? user.name.charAt(0) : 'U'}</AvatarFallback>
          </Avatar>
          <div className="flex flex-col items-start">
            <p className="text-sm font-medium leading-none">{user?.name || 'Usuário'}</p>
            <p className="text-xs text-muted-foreground">{user?.email || 'Email'}</p>
          </div>
        </button>
      </DropdownMenuTrigger>

      <DropdownMenuContent
        className="w-72 mt-4 flex flex-col gap-2"
        align="start"
      >
        <DropdownMenuLabel className="text-base">Minha Conta</DropdownMenuLabel>
        <DropdownMenuSeparator />

        <DropdownMenuGroup className="font-medium flex flex-col">
          <Link href="/" passHref>
            <DropdownMenuItem>
              Início
              <DropdownMenuShortcut className="text-lg">
                <FaHome className="mr-2 text-accent" />
              </DropdownMenuShortcut>
            </DropdownMenuItem>
          </Link>

          <Link href="/dashboard" passHref>
            <DropdownMenuItem>
              Reservas
              <DropdownMenuShortcut className="text-lg">
                <FaCalendarCheck className="mr-2 text-accent" />
              </DropdownMenuShortcut>
            </DropdownMenuItem>
          </Link>
        </DropdownMenuGroup>

        <DropdownMenuSeparator />

        <DropdownMenuItem
          onClick={logout}
          className=""
        >
          Sair
          <DropdownMenuShortcut className="text-lg">
            <FaSignOutAlt className="mr-2 text-accent" />
          </DropdownMenuShortcut>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default Dropdown;
