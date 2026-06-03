"use client";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { supabase } from "../lib/supabase";
import Link from "next/link";


type Note = {
  id: string;
  title: string;
  user_id: string;
  created_at: string;
};

export default function Notes() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [user, setUser] = useState<string | null>(null);
  const [openId, setOpenId] = useState<string | null>(null);
  const [edit, setEdit] = useState("");
  const router = useRouter()
  async function getUser() {
    const { data, error } = await supabase.auth.getUser();
    if(!data.user){
      router.replace("/signup")
    }

    

    setUser(data.user?.email ?? null);
  }

  async function viewNotes() {
    const { data, error } = await supabase
      .from("notes")
      .select("*").order("created_at", { ascending: false })

    if (error) {
      alert(error.message);
      return;
    }

    setNotes(data ?? []);
  }

  useEffect(() => {
    getUser();
    viewNotes();
  }, []);

  async function editNotes(id: string) {
    const { error } = await supabase
      .from("notes")
      .update({
        title: edit,
      })
      .eq("id", id);

    if (error) {
      alert(error.message);
      return;
    }

    setOpenId(null);
    
    await viewNotes();
  }

  async function deletenote(id:string){
    const{error} = await supabase.from("notes").delete().eq("id",id);

    if(error){
      alert(error.message)
    }

    await viewNotes()
  }

  return (
    <main>
      <div className="p-5">
        <h1 className="text-2xl">Hi, {user}</h1>
      </div>

      {notes.map((note) => (
        <div key={note.id}>
          <div className="space-x-4 space-y-4 p-5">

            {openId === note.id ? (
              <>
                <input
                  type="text"
                  className="border border-green-600"
                  value={edit}
                  onChange={(e) => setEdit(e.target.value)}
                />

                <button
                  className="px-4 p-1 border text-white bg-green-600"
                  onClick={() => editNotes(note.id)}
                >
                  Save
                </button>
              </>
            ) : (
              <>
                <h3>{note.title}</h3>

                <button
                  className="px-4 border p-1 text-white bg-blue-500"
                  onClick={() => {
                    setOpenId(note.id);
                    setEdit(note.title);
                  }}
                >
                  Edit
                </button>

                <button onClick={()=>deletenote(note.id)} className="px-4 p-1 border text-white bg-red-500">
                  Delete
                </button>
              </>
            )}

          </div>
        </div>
      ))}
       <div className="p-4">
      <Link href={"/dashboard"}><button className="border p-2 bg-gray-200">Go to Dashboard</button></Link>
      </div>
    </main>
  );
}