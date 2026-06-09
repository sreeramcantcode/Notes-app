import { supabase } from "./supabase";

export async function createProfile(profile: {
  user_id: string;
  name: string;
  batch: number;
  course: string;
  sleep_schedule: string;
  cleanliness: string;
  diet: string;
  housing_type: string;
  minimum_budget: number;
  maximum_budget: number;
  room_type: string;
  room_preference: string;
  preferred_location: string;
}) {
  const { data, error } = await supabase
    .from("roomora_users")
    .insert(profile)
    .select()
    .single();

  if (error) throw error;

  return data;
}

export async function getProfile(userId: string) {
  const { data, error } = await supabase
    .from("roomora_users")
    .select("*")
    .eq("user_id", userId)
    .single();

  if (error) throw error;

  return data;
}

export async function updateProfile(
  userId: string,
  updates: Partial<{
    name: string;
    batch: number;
    course: string;
    sleep_schedule: string;
    cleanliness: string;
    diet: string;
    housing_type: string;
    minimum_budget: number;
    maximum_budget: number;
    room_type: string;
    room_preference: string;
    preferred_location: string;
  }>
) {
  const { data, error } = await supabase
    .from("roomora_users")
    .update(updates)
    .eq("user_id", userId)
    .select()
    .single();

  if (error) throw error;

  return data;
}

export async function deleteProfile(userId: string) {
  const { error } = await supabase
    .from("roomora_users")
    .delete()
    .eq("user_id", userId);

  if (error) throw error;
}