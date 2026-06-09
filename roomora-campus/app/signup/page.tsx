"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { SupabaseClient } from "@supabase/supabase-js";
import { supabase } from "../lib/supabase";

export default function SignupPage() {
  const [submitted, setSubmitted] = useState(false);
  const [email , setemail] = useState("")
  const [name , setname] = useState("")
  const [password , setpassword] = useState("")
  const router = useRouter()
  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

 

  async function SignIn(){
    const{error} = await supabase.auth.signUp({
        email,password
    })
    console.log(email)

    if(error){
        alert(error.message)
        return
    }

    alert("Account created !")
    router.replace("/profile")
  }

  return (
    <main
      className="
        min-h-screen grid place-items-center p-5 sm:p-7
        bg-[radial-gradient(circle_at_top_left,rgba(124,58,237,0.14),transparent_34rem),linear-gradient(135deg,#ffffff_0%,#fbf8ff_48%,#f3ebff_100%)]
        text-[#201629]
      "
      aria-label="University signup page"
    >
      <section
        className="
          grid w-full max-w-[960px] overflow-hidden rounded-lg border border-purple-200/60
          bg-white shadow-[0_24px_70px_rgba(60,22,107,0.18)]
          md:min-h-[510px] md:grid-cols-[0.95fr_1.05fr]
        "
      >
        <section
          className="
            flex min-h-[280px] flex-col justify-between p-6 text-white sm:p-8 md:p-10
            bg-[linear-gradient(rgba(60,22,107,0.72),rgba(60,22,107,0.9)),url('https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1200&q=80')]
            bg-cover bg-center
          "
          aria-label="Welcome"
        >
          <span
            className="
              w-fit rounded-full border border-white/30 bg-white/10 px-3.5 py-2
              text-sm font-bold
            "
          >
            Student Access
          </span>

          <div>
            <h1
              className="
                mb-4 pt-3 max-w-[12ch] text-[2.65rem] font-bold leading-none tracking-normal
                sm:text-6xl lg:max-w-[10ch] lg:text-[4.7rem]
              "
            >
              Join your campus circle
            </h1>

            <p className="max-w-lg text-base leading-relaxed text-white/85">
              Sign up with your university details to get started with a fresh
              student profile.
            </p>
          </div>
        </section>

        <section className="flex items-center p-6 sm:p-8 md:p-12">
          <form className="w-full" onSubmit={handleSubmit}>
            <div className="mb-8">
              <h2 className="mb-2.5 text-[1.65rem] font-bold leading-tight tracking-normal text-[#3c166b] sm:text-3xl">
                Create your account
              </h2>

              <p className="leading-relaxed text-[#695d74]">
                Use your official university information so your profile is easy
                to verify.
              </p>
            </div>

            <div className="mb-5">
              <label
                htmlFor="name"
                className="mb-2 block text-sm font-bold text-[#3c166b]"
              >
                Name
              </label>

              <input
                id="name"
                name="name"
                type="text"
                placeholder="Enter your full name"
                autoComplete="name"
                defaultValue={name}
                onChange={(e)=>{setname(e.target.value)}}
                required
                className="
                  min-h-[52px] w-full rounded-lg border border-[#e7dcf7] bg-white px-4
                  text-[#201629] outline-none transition
                  placeholder:text-[#9a8ba9]
                  focus:border-[#12a3a8] focus:bg-[#fcffff]
                  focus:shadow-[0_0_0_4px_rgba(18,163,168,0.14)]
                "
              />
            </div>

             <div className="mb-5">
              <label
                htmlFor="email"
                className="mb-2 block text-sm font-bold text-[#3c166b]"
              >
                Mail ID
              </label>

              <input
                id="email"
                name="email"
                type="email"
                placeholder="you@university.edu"
                autoComplete="email"
                value={email}
                onChange={(e)=>{setemail(e.target.value)}}
                required
                className="
                  min-h-[52px] w-full rounded-lg border border-[#e7dcf7] bg-white px-4
                  text-[#201629] outline-none transition
                  placeholder:text-[#9a8ba9]
                  focus:border-[#12a3a8] focus:bg-[#fcffff]
                  focus:shadow-[0_0_0_4px_rgba(18,163,168,0.14)]
                "
              />

              <p className="mt-2 text-sm leading-snug text-[#695d74]">
                Please use your college or university email address.
              </p>
            </div>

            <div className="mb-5">
              <label
                htmlFor="Password"
                className="mb-2 block text-sm font-bold text-[#3c166b]"
              >
                Password
              </label>

              <input
                id="Password"
                name="university"
                type="password"
                placeholder="Set Password"
                autoComplete="current-password"
                defaultValue={password}
                onChange={(e)=>setpassword(e.target.value)}
                required
                className="
                  min-h-[52px] w-full rounded-lg border border-[#e7dcf7] bg-white px-4
                  text-[#201629] outline-none transition
                  placeholder:text-[#9a8ba9]
                  focus:border-[#12a3a8] focus:bg-[#fcffff]
                  focus:shadow-[0_0_0_4px_rgba(18,163,168,0.14)]
                "
              />
            </div>

           

            <button
              type="submit"
              className="
                mt-2 min-h-[54px] w-full rounded-lg border-0
                bg-gradient-to-br from-[#6d2ed4] to-[#7c3aed]
                font-extrabold text-white shadow-[0_14px_28px_rgba(109,46,212,0.24)]
                transition hover:-translate-y-px hover:shadow-[0_18px_34px_rgba(109,46,212,0.28)]
                active:translate-y-0
              "
            onClick={SignIn}>
              Sign up
            </button>

            {submitted && (
              <p
                className="
                  mt-2 rounded-lg border border-[#12a3a8]/25 bg-[#effcfc]
                  px-4 py-3.5 font-bold text-[#11666a]
                "
                role="status"
              >
                Thanks! Your signup details are ready.
              </p>
            )}
          </form>
        </section>
      </section>
    </main>
  );
}