"use client";

import { useState } from "react";
import { supabase } from "../lib/supabase";
import { EyeOff } from "lucide-react";
import { Eye } from "lucide-react";
export default function Signup() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [pass , showpass] = useState(false)

  async function signUp() {
    const { error } = await supabase.auth.signUp({
      email,
      password,
    });

    if (error) alert(error.message);
    else alert("Account created , Check your email to confirm");
  }

  async function login() {
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    console.log(email)

    if (error) alert(error.message);
    else window.location.href = "/dashboard";
  }

  return (
    <main className="flex flex-col gap-4 p-10 max-w-sm mx-auto">
      <h1 className="text-3xl font-bold">Campus Notes</h1>

      <input
        className="border p-2"
        placeholder="Email"
        onChange={(e) => setEmail(e.target.value)}
      />

      
      <div className="flex  relative">
      <input
        className="border p-2 px-4"
        type={pass ? "text" : "password"}
        placeholder="Password"
        onChange={(e) => setPassword(e.target.value)}
        
      />
       <button
        type="button"
        onClick={() => showpass(!pass)}
        className="absolute right-1 top-1/4"
      >
        {pass ? <EyeOff size={18} /> : <Eye size={18} />}
      </button>
       
      </div>

      <button
        onClick={signUp}
        className="bg-black text-white p-2"
      >
        Sign Up
      </button>

      <button
        onClick={login}
        className="bg-blue-500 text-white p-2"
      >
        Login
      </button>
    </main>
  );
}