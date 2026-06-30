import {
  ChevronDownIcon,
  Cog6ToothIcon,
  UserIcon,
} from "@heroicons/react/24/outline";
import { ArrowRightStartOnRectangleIcon } from "@heroicons/react/24/solid";
import { Popover, PopoverButton, PopoverPanel } from "@headlessui/react";
import { logout } from "@/api/auth";
import { accessTokenAtom, authStatusAtom } from "@/atoms/auth";
import treatGenericError from "@/utils/treatGenericError";
import { useSetAtom } from "jotai";
import { useNavigate } from "react-router-dom";
import UserMenuItem from "./UserMenuItem";
import { cn } from "@/utils/cn";

const USER_NAME = "Usuário";

const UserMenu = () => {
  const navigate = useNavigate();
  const setAccessToken = useSetAtom(accessTokenAtom);
  const setAuthStatus = useSetAtom(authStatusAtom);

  const clearSession = () => {
    setAccessToken(null);
    setAuthStatus("unauthenticated");
    navigate("/login", { replace: true });
  };

  const handleLogout = async () => {
    try {
      await logout();
    } catch (error) {
      treatGenericError(error);
    } finally {
      clearSession();
    }
  };

  return (
    <Popover className="relative">
      {({ open }) => (
        <>
          <PopoverButton className="flex items-center gap-2.5 rounded-xl border-0 bg-transparent py-1.5 pl-1.5 pr-2 text-left transition-colors hover:bg-app-bg focus:outline-none data-open:bg-app-bg">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-linear-to-br from-primary-light to-primary text-sm font-bold text-white">
              {USER_NAME.at(0)}
            </span>
            <span className="hidden md:block">
              <span className="block text-sm font-semibold text-app-text">
                {USER_NAME}
              </span>
              <span className="block text-xs font-normal text-app-text-secondary">
                Gerenciar
              </span>
            </span>
            <ChevronDownIcon
              className={cn(
                "hidden size-4 text-app-text-secondary md:block transition ease-in-out delay-100",
                open ? "rotate-180" : "",
              )}
            />
          </PopoverButton>

          <PopoverPanel
            anchor="bottom end"
            className="z-50 mt-2 w-52 rounded-xl border border-app-border bg-surface p-2 shadow-soft"
          >
            <UserMenuItem
              to="/settings/profile"
              icon={<UserIcon className="size-4 text-app-text-secondary" />}
            >
              Perfil
            </UserMenuItem>
            <UserMenuItem
              to="/settings"
              icon={
                <Cog6ToothIcon className="size-4 text-app-text-secondary" />
              }
            >
              Configurações
            </UserMenuItem>
            <div className="mx-1 my-1.5 h-px bg-app-border" />
            <UserMenuItem
              onClick={handleLogout}
              variant="danger"
              icon={
                <ArrowRightStartOnRectangleIcon className="size-4 text-danger" />
              }
            >
              Sair
            </UserMenuItem>
          </PopoverPanel>
        </>
      )}
    </Popover>
  );
};

export default UserMenu;
