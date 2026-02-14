"use client";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";

export default function SignUpPage() {
  const router = useRouter();
  const [user, setUser] = useState({
    email: "",
    password: "",
    username: "",
  });

  const [buttonDisabled, setButtonDisabled] = useState(false);
  const [loading, setLoading] = useState(false);

  const onSignUp = async () => {
    try {
      setLoading(true);
      const response = await axios.post("/api/users/signup", user);
      console.log("Signup Successful", response.data);
      router.push("/login");
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (
      user.email.length > 0 &&
      user.password.length > 0 &&
      user.username.length > 0
    ) {
      setButtonDisabled(false);
    } else {
      setButtonDisabled(true);
    }
  }, [user]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-2">
      <h1>{loading ? "Processing" : "SignUp"}</h1>
      <hr />
      <div className="flex flex-col items-center">
        <label htmlFor="username" className="w-55 text-left">
          username
        </label>
        <input
          className="p-2 border-2 border-gray-300 rounded-2xl bg-cyan-700 mt-2 mb-2 focus:outline-none focus:border-gray-600"
          type="text"
          id="username"
          value={user.username}
          onChange={(e) => setUser({ ...user, username: e.target.value })}
          placeholder="username"
        />

        <label htmlFor="email" className="w-55 text-left">
          email
        </label>
        <input
          className="p-2 border-2 border-gray-300 rounded-2xl bg-cyan-700 mt-2 mb-2 focus:outline-none focus:border-gray-600"
          type="text"
          id="email"
          value={user.email}
          onChange={(e) => setUser({ ...user, email: e.target.value })}
          placeholder="email"
        />
        <label htmlFor="password" className="w-55 text-left">
          password
        </label>
        <input
          className="p-2 border-2 border-gray-300 rounded-2xl bg-cyan-700 mt-2 mb-2 focus:outline-none focus:border-gray-600"
          type="password"
          id="password"
          value={user.password}
          onChange={(e) => setUser({ ...user, password: e.target.value })}
          placeholder="password"
        />
        <button
          onClick={onSignUp}
          className="p-2 border-2 border-gray-300 rounded-2xl mb-2 focus:outline-none focus:border-gray-600"
        >
          {buttonDisabled ? "No SignUp" : "SignUp"}
        </button>
      </div>
      <Link href="/login" className="text-green-300 cursor-pointer">
        Visit Login Page
      </Link>
    </div>
  );
}
