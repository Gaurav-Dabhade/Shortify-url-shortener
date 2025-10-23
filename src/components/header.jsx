import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "./ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { LinkIcon, LogOut } from "lucide-react";
import { UrlState } from "@/context";
import useFetch from "@/hooks/use-fetch";
import { logout } from "@/db/apiAuth";
import { BarLoader } from "react-spinners";

const Header = () => {
  const navigate = useNavigate();
  const { user, fetchUser } = UrlState();

  const { loading, fn: fnLogout } = useFetch(logout);

  console.log(user);

  return (
    <>
      <nav className='py-4 flex items-center justify-between'>
        <Link to='/'>
          <img src='/logo.png' className='h-20' alt='Shortify logo' />
        </Link>

        <div>
          {!user ? (
            <Button
              variant='outline'
              onClick={() => navigate("/auth")}
              className='border border-gray-300 text-white hover:bg-[#00f4dd] hover:text-black transition-colors duration-200'
            >
              Login
            </Button>
          ) : (
            <DropdownMenu>
              <DropdownMenuTrigger className=' rounded-full overflow-hidden'>
                <Avatar>
                  <AvatarImage src='https://github.com/evilrabbit.png' />
                  <AvatarFallback>Profile</AvatarFallback>
                </Avatar>
              </DropdownMenuTrigger>
              <DropdownMenuContent className='bg-white text-black border border-gray-200 rounded-lg shadow-md w-48'>
                <DropdownMenuLabel>
                  {user?.username ||
                    user?.user_metadata?.name ||
                    user?.email ||
                    "User"}
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem>
                  <Link to='/dashboard' className='flex'>
                    <LinkIcon className='mr-1 h4 w-4' />
                    My Links
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem className='text-red-400'>
                  <LogOut className='mr-1 h4 w-4' />
                  <span
                    onClick={() => {
                      fnLogout().then(() => {
                        fetchUser();
                        navigate("/");
                      });
                    }}
                  >
                    Logout
                  </span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          )}
        </div>
      </nav>
      {loading && <BarLoader className='mb-4' width={"100%"} color='#36d7b7' />}
    </>
  );
};

export default Header;
