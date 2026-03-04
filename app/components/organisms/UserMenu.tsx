"use client";

import React, { useState } from "react";
import { useSession, signOut } from "next-auth/react";
import { useRouter } from "next/navigation";
import { LogOut, User, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function UserMenu() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);

  const handleSignOut = async () => {
    await signOut({ redirect: false });
    router.refresh();
    router.push("/");
  };

  // Loading state
  if (status === "loading") {
    return (
      <div className="h-10 w-10 rounded-full bg-orange-200 animate-pulse" />
    );
  }

  // Not logged in - show login button
  if (!session) {
    return (
      <Button
        onClick={() => router.push("/login")}
        className="bg-orange-600 hover:bg-orange-700"
      >
        <User className="h-5 w-5 mr-2" />
        Login
      </Button>
    );
  }

  // Logged in - show user menu
  const userName = session.user?.name || session.user?.email || "User";
  const userInitial = userName.charAt(0).toUpperCase();

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-orange-100 transition-colors"
      >
        <div className="h-10 w-10 rounded-full bg-orange-600 flex items-center justify-center text-white font-bold">
          {userInitial}
        </div>
        <ChevronDown className="h-4 w-4 text-muted-foreground" />
      </button>

      {isOpen && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 z-40"
            onClick={() => setIsOpen(false)}
          />

          {/* Dropdown Menu */}
          <div className="absolute right-0 mt-2 w-56 bg-white border-2 border-foreground rounded-lg shadow-lg z-50 overflow-hidden">
            {/* User Info */}
            <div className="px-4 py-3 border-b-2 border-foreground/20">
              <p className="font-bold text-sm truncate">{userName}</p>
              <p className="text-xs text-muted-foreground truncate">
                {session.user?.email}
              </p>
            </div>

            {/* Menu Items */}
            <div className="py-2">
              <button
                onClick={handleSignOut}
                className="w-full flex items-center gap-3 px-4 py-2 text-sm hover:bg-orange-100 transition-colors text-destructive"
              >
                <LogOut className="h-4 w-4" />
                Logout
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
