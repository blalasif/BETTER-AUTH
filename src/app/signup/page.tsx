"use client";
import { authClient, signIn, signUp, useSession } from "@/lib/auth-client";
import Link from "next/link";
import { redirect, useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";

const SignUpPage = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState<string | null>(null);

  const router = useRouter();
  const { data: session } = useSession();
  useEffect(() => {
    if (session) {
      redirect("/dashboard");
    }
  }, [session]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }
    const { data, error } = await signUp.email(
      {
        name,
        email,
        password: password,
        callbackURL: "/dashboard",
      },
      {
        onRequest: (ctx) => {
          //show loading
        },
        onSuccess: (ctx) => {
          router.push("/dashboard");
        },
        onError: (ctx) => {
          console.log("🚀 ~ handleSubmit ~ ctx:", ctx.error);
          // display the error message
          alert(ctx.error.message);
        },
      }
    );
    console.log("🚀 ~ handleSubmit ~ data:", data);
  };
  const handleGoogleSignUp = async () => {
    const data = await signIn.social({
      provider: "google",
    });
    console.log("🚀 ~ handleGoogleSignUp ~ data:", data);
  };

  return (
    <div className="max-w-md mx-auto mt-12 px-4">
      <h1 className="text-2xl font-semibold mb-4">Create an account</h1>
      <form onSubmit={handleSubmit}>
        <div className="flex flex-col gap-3">
          <label className="block">
            <div className="mb-1 text-sm font-medium">Name</div>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-800"
            />
          </label>

          <label className="block">
            <div className="mb-1 text-sm font-medium">Email</div>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-800"
            />
          </label>

          <label className="block">
            <div className="mb-1 text-sm font-medium">Password</div>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
              minLength={8}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-800"
            />
          </label>

          <label className="block">
            <div className="mb-1 text-sm font-medium">Confirm Password</div>
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="••••••••"
              required
              minLength={8}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-800"
            />
          </label>

          {error ? <div className="text-red-600 text-sm">{error}</div> : null}

          <button
            type="submit"
            className="mt-2 w-full py-2.5 rounded-md bg-gray-900 text-white font-semibold hover:bg-gray-800 transition-colors"
          >
            Sign up
          </button>
          <button
            onClick={handleGoogleSignUp}
            type="submit"
            className="mt-2 w-full py-2.5 rounded-md bg-gray-900 text-white font-semibold hover:bg-gray-800 transition-colors"
          >
            Continue With Google
          </button>
        </div>
      </form>
      <p className="mt-3 text-sm text-gray-500">
        Already have an account?{" "}
        <Link
          href="/signin"
          className="text-gray-900 font-semibold hover:underline"
        >
          Sign in
        </Link>
      </p>
    </div>
  );
};

export default SignUpPage;
