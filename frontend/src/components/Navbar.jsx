import React from "react";
import { Code, User, LogOut } from "lucide-react";
import { useAuthStore } from "../store/useAuthStore";
import { Link } from "react-router-dom";

import LogoutButton from "./LogoutButton";
import { UserRoleEnum } from "../lib/constant.js";

const Navbar = () => {
  const { authUser } = useAuthStore();

  return (
    <nav className="sticky top-0 z-50 w-full px-4 pt-4">
      <div className="mx-auto flex w-full max-w-5xl items-center justify-between rounded-2xl border border-white/10 bg-neutral-950/70 px-5 py-3 shadow-[0_8px_30px_rgb(0,0,0,0.12)] ring-1 ring-white/5 backdrop-blur-xl">
        <Link to="/" className="group flex items-center gap-3 cursor-pointer">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary/30 to-primary/10 ring-1 ring-primary/30 transition group-hover:ring-primary/60">
            {/* Inline SVG Logo */}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 64 64"
              className="h-6 w-6 text-primary"
              fill="none"
            >
              <path
                d="M22 20L10 32L22 44"
                stroke="currentColor"
                strokeWidth="4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M42 20L54 32L42 44"
                stroke="currentColor"
                strokeWidth="4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M36 14L28 50"
                stroke="currentColor"
                strokeWidth="4"
                strokeLinecap="round"
              />
            </svg>
          </div>
          <span className="hidden text-lg font-semibold tracking-tight text-white md:block">
            Leetlab
          </span>
        </Link>

        {/* User Profile and Dropdown */}
        <div className="flex items-center gap-2">
          <div className="dropdown dropdown-end">
            <label
              tabIndex={0}
              className="btn btn-ghost btn-circle avatar h-10 w-10 min-h-0 flex-none rounded-full p-0 ring-2 ring-white/10 transition hover:ring-primary/50"
            >
              <div className="h-10 w-10 overflow-hidden rounded-full">
                <img
                  src={authUser?.image || "hello"}
                  alt="User Avatar"
                  className="h-full w-full object-cover"
                />
              </div>
            </label>

            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content z-[1] mt-3 w-60 space-y-1 rounded-xl border border-white/10 bg-neutral-950/95 p-2 text-neutral-200 shadow-2xl ring-1 ring-white/5 backdrop-blur-xl"
            >
              <li className="px-3 py-2">
                <p className="truncate text-sm font-semibold text-white">
                  {authUser?.name}
                </p>
                <hr className="mt-2 border-white/10" />
              </li>

              <li>
                <Link
                  to="/profile"
                  className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium text-neutral-300 transition hover:bg-white/10 hover:text-white"
                >
                  <User className="h-4 w-4" />
                  My Profile
                </Link>
              </li>

              {authUser.data.role === UserRoleEnum.ADMIN && (
                <li>
                  <Link
                    to="/add-problem"
                    className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium text-neutral-300 transition hover:bg-white/10 hover:text-white"
                  >
                    <Code className="h-4 w-4" />
                    Add Problem
                  </Link>
                </li>
              )}

              <li>
                <LogoutButton className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium text-neutral-300 transition hover:bg-red-500/10 hover:text-red-400">
                  <LogOut className="h-4 w-4" />
                  Logout
                </LogoutButton>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
