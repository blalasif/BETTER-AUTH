"use client";
import { useSession } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";

const DashboardPage = () => {
  const router = useRouter();
  const { data: session, isPending } = useSession();
  const [userName, setUserName] = useState<string | null>(null);

  useEffect(() => {
    if (session?.user?.name) {
      setUserName(session.user.name);
    }
  }, [session]);

  useEffect(() => {
    if (!isPending && !session) {
      router.replace("/signin");
    }
  }, [isPending, session, router]);

  if (isPending) {
    return <div>Loading…</div>;
  }

  if (!session) {
    return null; // redirected
  }

  return <div>Dashboard page {userName ? `- Welcome, ${userName}` : null}</div>;
};

export default DashboardPage;
