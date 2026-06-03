"use client"

import Link from "next/link"
import { logout } from "../lib/auth"
import { useRouter } from "next/navigation"
function Navbar(){
    const router = useRouter()

    function redirect (){
        router.replace("/signup")
    }
    return(
        <>
        <nav className="w-full border-b p-4 flex justify-center gap-6">
    <Link href={"/dashboard"}><button className="hover:underline">
        Dashboard
    </button></Link>

   <Link href={"/notes"}><button className="hover:underline">
        Notes
    </button></Link> 

    <button onClick={()=>{logout() , redirect()}} className="hover:underline">
        Logout
    </button>

   
</nav>
        </>
    )
}
export default Navbar