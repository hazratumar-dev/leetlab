import React, { useState } from "react";
import { Code, User, LogOut, ChevronDown } from "lucide-react";
import { useAuthStore } from "../store/useAuthStore";
import { Link } from "react-router-dom";

import LogoutButton from "./LogoutButton";
import { UserRoleEnum } from "../lib/constant.js";

const Navbar = () => {
  const { authUser } = useAuthStore();
  const [failedSrc, setFailedSrc] = useState(null);

  const user = authUser?.data?.user ?? authUser?.data ?? authUser;

  const showImage = user?.image && user.image !== failedSrc;
  const initial = user?.name?.trim().charAt(0).toUpperCase();

  const isAdmin = user?.role === UserRoleEnum?.ADMIN || user?.role === "ADMIN";

  const avatar = (size) => (
    <div
      className={`${size} flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 text-sm font-semibold text-white`}
    >
      {showImage ? (
        <img
          src={user.image}
          alt={user?.name || "User"}
          onError={() => setFailedSrc(user.image)}
          className="h-full w-full object-cover"
        />
      ) : (
        initial || <User className="h-4 w-4" />
      )}
    </div>
  );

  return (
    <nav className="sticky top-0 z-50 w-full px-4 pt-4">
      <div className="relative mx-auto flex w-full max-w-5xl items-center justify-between rounded-2xl border border-white/10 bg-neutral-950/60 px-4 py-2.5 shadow-[0_10px_40px_-10px_rgba(99,102,241,0.35)] backdrop-blur-xl">
        {/* Top par halki glowing line */}
        <div className="pointer-events-none absolute inset-x-10 -top-px h-px bg-gradient-to-r from-transparent via-primary/70 to-transparent" />

        <Link to="/" className="group flex cursor-pointer items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary/40 to-primary/5 ring-1 ring-primary/30 transition duration-300 group-hover:scale-105 group-hover:ring-primary/70">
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
          <span className="hidden bg-gradient-to-r from-white to-indigo-300 bg-clip-text text-xl font-bold tracking-tight text-transparent md:block">
            Leetlab
          </span>
        </Link>

        <div className="dropdown dropdown-end">
          <label
            tabIndex={0}
            className="flex cursor-pointer items-center gap-2 rounded-full border border-white/10 bg-white/5 p-1 pr-2.5 transition hover:border-primary/50 hover:bg-white/10"
          >
            {avatar("h-9 w-9")}
            <span className="hidden max-w-[120px] truncate text-sm font-medium text-neutral-200 sm:block">
              {user?.name}
            </span>
            <ChevronDown className="h-4 w-4 text-neutral-400" />
          </label>

          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content z-[1] mt-3 w-64 space-y-1 rounded-2xl border border-white/10 bg-neutral-950/95 p-2 text-neutral-200 shadow-2xl backdrop-blur-xl"
          >
            <li className="pointer-events-none mb-1 border-b border-white/10 pb-2">
              <div className="flex items-center gap-3 px-2 py-1">
                {avatar("h-10 w-10")}
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-white">
                    {user?.name}
                  </p>
                  <p className="truncate text-xs text-neutral-400">
                    {user?.email}
                  </p>
                </div>
              </div>
            </li>

            <li>
              <Link
                to="/profile"
                className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium text-neutral-300 transition hover:bg-primary/15 hover:text-white"
              >
                <User className="h-4 w-4" />
                My Profile
              </Link>
            </li>

            {/* ✅ Sirf Admin ko Add Problem dikhega */}
            {isAdmin && (
              <li>
                <Link
                  to="/add-problem"
                  className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium text-neutral-300 transition hover:bg-primary/15 hover:text-white"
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
    </nav>
  );
};

export default Navbar;
