"use client";
import axios from "axios";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function ProfilePage() {
  const router = useRouter();
  const [data, setData] = useState("Empty");
  const logout = async () => {
    try {
      await axios.get("/api/users/logout");
      router.push("/login");
    } catch (error) {
      console.log(error);
    }
  };

  const getUserDetails = async () => {
    const res = await axios.get("/api/users/self");
    console.log(res.data);
    setData(res.data.data._id);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-2">
      <h1>Profile</h1>
      <hr />
      <p>Profile page</p>
      <h2>
        {data === "Empty" ? (
          "Empty"
        ) : (
          <Link href={`/profile/${data}`}>{data}</Link>
        )}
      </h2>
      <hr />
      <button
        onClick={logout}
        className="bg-fuchsia-400 hover:bg-fuchsia-800 text-white font-medium py-2 px-4 rounded mt-4"
      >
        Logout
      </button>

      <button
        onClick={getUserDetails}
        className="bg-blue-400 hover:bg-blue-800 text-white font-medium py-2 px-4 rounded mt-4"
      >
        Get Profile
      </button>
    </div>
  );
}
