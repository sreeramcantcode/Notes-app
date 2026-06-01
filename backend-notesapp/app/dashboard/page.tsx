"use client"

import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";
import { EyeOff } from "lucide-react";
import { error } from "console";
export default function Dashboard() {
   const[user , setuser] = useState<string | null>(null)
   const[loading , setloading] = useState(true)
   

   async function logout(){
    console.log("before login")
    const {error} = await supabase.auth.signOut();
    console.log(error)

    if (error){
         alert(error.message)
    }

    window.location.href = "/signup"

   
   }

   useEffect(()=>{
    getUser();
   
   } , []);
   
    async function getUser() {
        console.log("befite login rbe thfe gurtyr")
        const {data} = await supabase.auth.getUser()
        console.log(data)

        if (!data.user){
            window.location.href = "/signup"
            return
        }

        setuser(data.user?.email ?? null)
        setloading(false)

    }

 
    return (
        <> 
           <div className="space-y-6 flex flex-col items-center min-h-screen">
            <div className="text-2xl flex justify-center">Welcome to dashboard</div>
            <div>{user}</div>
            <div className="text-center">
            <button className="px-4" onClick={()=>logout()}>Logout</button>
            </div>
            </div>
        </>
    );
}