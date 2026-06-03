"use client"
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";

export default function Dashboard() {
   const[user , setuser] = useState<string | null>(null)
   const router = useRouter();
   const [Title, setTitle] = useState("")
   const [name , setname]= useState("")   
 

   async function getUser() {
        console.log("befite login rbe thfe gurtyr")
        const {data} = await supabase.auth.getUser()
        console.log(data.user?.email)
        
        if (!data.user) {
        router.replace("/signup");
        return;
    }
        setuser(data.user?.email ?? null)
        
        
    }

    

   
   async function createnotes(){
    const{ data } =  await supabase.auth.getUser();

    const{error} = await supabase.from("notes").insert(
        [
            {
                title :Title,
                user_id :data.user?.id        }
        ]
    )

    if(error){
        alert(error.message)
        return;
    }

    alert("Note created !")
    setTitle("")

   }
   
   async function logout(){
    console.log("before login")
    const {error} = await supabase.auth.signOut();
    console.log(error)

    if (error){
         alert(error.message)
    }

    router.replace("/signup");

   
   }

   useEffect(()=>{
    getUser();
    

  } , []);

 
   
    

 
    return (
        <> 
           <div className="space-y-6 p-7 flex flex-col items-center min-h-screen">
            <div className="text-2xl flex justify-center">Welcome to dashboard</div>
            <div>{user}</div>
            <input type="text" placeholder="enter title" 
            className="border px-2 py-1" value={Title}
             onChange={(e)=>setTitle(e.target.value)} />

            <input type="text" placeholder="enter name" 
            className="border px-2 py-1" value={name}
             onChange={(e)=>setname(e.target.value)} />

             <button className="p-2 px-4 border" onClick={()=>createnotes()}>Submit</button>

            <div className="text-center">
            <button className="p-2 px-4  border" onClick={()=>logout()}>Logout</button>
            </div>
            </div>
        </>
    );
}