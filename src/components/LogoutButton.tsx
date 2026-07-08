"use client";

import { signOut } from "next-auth/react";
import { Button } from "@/ui/Button";

export function LogoutButton() {
  return (
    <Button variant="ghost" onClick={() => signOut({ callbackUrl: "/auth/login" })}>
      Çıkış Yap
    </Button>
  );
}


















