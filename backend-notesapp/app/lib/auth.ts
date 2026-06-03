

import { supabase } from "./supabase";



export async function getUser() {
  const { data, error } = await supabase.auth.getUser();

  if (error) throw error;

  return data.user;
}

export async function logout() {
  const { error } = await supabase.auth.signOut();
  
  if (error) throw error;

}