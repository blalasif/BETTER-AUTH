"use client";
import { signOut } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import React from "react";

import { useSession } from "@/lib/auth-client";

const Logout = () => {
  const router = useRouter();
  const { data: session, isPending } = useSession();

  const handleLogout = async () => {
    try {
      await signOut();
    } catch (error) {
      console.log("🚀 ~ handleLogout ~ error:", error);
    } finally {
      router.replace("/signin");
    }
  };

  if (isPending) return null;

  if (!session) return null;

  return (
    <>
      <button onClick={handleLogout}>Logout</button>
    </>
  );
};

export default Logout;
