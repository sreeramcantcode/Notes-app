
"use client"

import { useRouter } from "next/navigation";


export default function LandingPage() {
  const router = useRouter();
  function signIn(){
    router.replace("/signup")

}

  return (
    <main className="min-h-screen bg-slate-50">
      {/* Navbar */}
     
      <div className=" fixed w-full backdrop-blur-2xl bg-black/10">
      <nav className="flex items-center justify-between px-8 py-6 max-w-7xl mx-auto">
        <h1 className="text-2xl font-bold text-indigo-600">
          Roomora
        </h1>

        <button onClick={signIn} className="bg-indigo-600 text-white px-5 py-2 rounded-lg hover:bg-indigo-700 transition">
          Sign Up
        </button>
      </nav>
      </div>
    

      {/* Hero Section */}
      <section className="max-w-5xl mx-auto px-8 py-24 text-center">
        

        <h1 className="text-5xl md:text-6xl font-bold mt-8 text-slate-900 leading-tight">
          Find Roomies
          <span className="text-indigo-600"> Now.</span>
        </h1>

        <p className="text-xl text-slate-600 mt-6 max-w-3xl mx-auto">
          Put an end to sending messages across 100 different WhatsApp groups.
          Find the right roommate based on lifestyle, habits, budget, and
          preferences—all in one place.
        </p>

        <div className="mt-10 flex justify-center gap-4">
          <button onClick={signIn} className="bg-indigo-600 text-white px-8 py-4 rounded-xl font-semibold hover:bg-indigo-700 transition">
            Get Started
          </button>

        
        </div>
      </section>

      {/* Features */}
      <section className="max-w-6xl mx-auto px-8 py-20">
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-2xl shadow-sm border">
            <div className="text-4xl mb-4">👤</div>

            <h3 className="text-xl font-semibold text-slate-900">
              Create Your Profile
            </h3>

            <p className="mt-3 text-slate-600">
              Share your lifestyle, budget, sleeping habits, cleanliness
              preferences, and interests.
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-sm border">
            <div className="text-4xl mb-4">🎯</div>

            <h3 className="text-xl font-semibold text-slate-900">
              Get Smart Matches
            </h3>

            <p className="mt-3 text-slate-600">
              Discover roommates who match your personality and living style,
              reducing conflicts before they happen.
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-sm border">
            <div className="text-4xl mb-4">🤝</div>

            <h3 className="text-xl font-semibold text-slate-900">
              Build a Healthy Room Environment
            </h3>

            <p className="mt-3 text-slate-600">
              Connect, chat, and move in with confidence knowing you are sharing
              your space with someone compatible.
            </p>
          </div>
        </div>
      </section>

      {/* Problem Statement */}
      <section className="bg-white py-24">
        <div className="max-w-4xl mx-auto px-8 text-center">
          <h2 className="text-4xl font-bold text-slate-900">
            Stop Hunting Through Endless WhatsApp Groups
          </h2>

          <p className="mt-6 text-lg text-slate-600">
            No more posting the same message across dozens of hostel, college,
            and apartment groups hoping someone replies.
          </p>

          <p className="mt-4 text-lg text-slate-600">
            Roomora helps you discover verified, compatible roommates through a
            dedicated platform built for students and young professionals.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24">
        <div className="max-w-4xl mx-auto px-8 text-center">
          <h2 className="text-4xl font-bold text-slate-900">
            Ready to Find Your Next Roommate?
          </h2>

          <p className="mt-6 text-lg text-slate-600">
            Join Roomora today and find roommates that actually fit your
            lifestyle.
          </p>

          <button className="mt-10 bg-indigo-600 text-white px-8 py-4 rounded-xl font-semibold hover:bg-indigo-700 transition">
            Sign Up Free
          </button>
        </div>
      </section>
    </main>
  );
}

