'use server';

import {auth} from "@clerk/nextjs/server";
import {createSupabaseClient} from "@/lib/supabase";
import {revalidatePath} from "next/cache";

export const createCourse = async (formData:CreateCourses)=>{
    const {userId: author} = await auth();
    const supabase  = createSupabaseClient();

    const {data, error} = await  supabase.from('courses').insert({...formData, author}).select();

    if (error || !data) throw new Error(error?.message || 'Failed to create a Course');

    return data[0];
}

export const getAllCourses = async ({limit = 10, page = 1, subject, topic}: GetAllCourses)=>{
  const supabase = createSupabaseClient();

  let query = supabase.from('courses').select();

  if (subject && topic){
      query = query.ilike('subject', `%${subject}%`)
          .or(`topic.ilike.%${topic}%,name.ilike.%${topic}%`)
  }else if(subject){
      query = query.ilike('subject', `%${subject}%`)
    }else if (topic){
      query = query.or(`topic.ilike.%${topic}%,name.ilike.%${topic}%`)
  }

  query = query.range((page - 1) * limit, page * limit -1);

  const {data: courses, error} = await query;

  if (error) throw  new Error(error.message);
  return courses;


}

export const getCourseByID = async (id:string)=>{
    const supabase = createSupabaseClient();
    const {data, error} = await supabase
        .from('courses').select().eq('id',id);

    if (error) return console.log(error.message);
    return data[0];

}

export const addSessionToHistory = async (course_id: string) => {
    const {userId} = await auth();
    const supabase = createSupabaseClient();
    const {data, error} = await supabase.from('session-history')
        .insert({ course_id: course_id, user_id: userId})

    if (error) throw new Error(error.message);
    return data;

}

export const getRecentSessions = async ({limit = 10}) => {
    const supabase = createSupabaseClient();
    const {data, error} = await supabase.from('session-history')
        .select(`courses:course_id (*)`)
        .order('created_at', {ascending: false}).limit(limit)

    if (error) throw new Error(error.message);
    return data.map(({courses}) => courses);

}

export const getUserSessions = async (userId:string, limit = 10) => {
    const supabase = createSupabaseClient();
    const {data, error} = await supabase.from('session-history')
        .select(`courses:course_id (*)`)
        .eq('user_id', userId)
        .order('created_at', {ascending: false}).limit(limit)

    if (error) throw new Error(error.message);
    return data.map(({courses}) => courses);

}

export const getUserCourses = async (userId:string) => {
    const supabase = createSupabaseClient();
    const {data, error} = await supabase.from('courses')
        .select().eq('author', userId)

    if (error) throw new Error(error.message);
    return data;

}

 export const newCoursePermission = async () =>{
    const {userId, has} = await auth();
    const supabase = createSupabaseClient();

    let limit = 0;

    if (has({plan: 'professional'})){
        return true;
    }else if (has({feature:'5_free_course_limit'})){
        limit = 5;
    }else if (has({feature: '10_free_course_limit'})){
        limit = 10;
    }

     const {data, error} = await supabase.from('courses').select('id', {count:'exact'}).eq('author', userId)

     if (error) throw new Error(error.message);

     const courseCount = data?.length;

     if (courseCount >= limit){
         return false
     }else {
         return true;
     }

 }

// Bookmarks
export const addBookmark = async (course_id: string, path: string) => {
    const { userId } = await auth();
    if (!userId) return;
    const supabase = createSupabaseClient();
    const { data, error } = await supabase.from("bookmarks").insert({
        course_id: course_id,
        user_id: userId,
    });
    if (error) {
        throw new Error(error.message);
    }
    // Revalidate the path to force a re-render of the page
    revalidatePath("/");         // Home page
    revalidatePath("/companins");  // Courses page
    revalidatePath(path);
    return data;
};

export const removeBookmark = async (course_id: string, path: string) => {
    const { userId } = await auth();
    if (!userId) return;
    const supabase = createSupabaseClient();
    const { data, error } = await supabase
        .from("bookmarks")
        .delete()
        .eq("course_id", course_id)
        .eq("user_id", userId);
    if (error) {
        throw new Error(error.message);
    }
    revalidatePath("/");         // Home page
    revalidatePath("/companins");  // Courses page
    revalidatePath(path);
    return data;
};

// It's almost the same as getUserCompanions, but it's for the bookmarked companions
export const getBookmarkedCourses = async (userId: string) => {
    const supabase = createSupabaseClient();
    const { data, error } = await supabase
        .from("bookmarks")
        .select(`courses:course_id (*)`) // Notice the (*) to get all the companion data
        .eq("user_id", userId);
    if (error) {
        throw new Error(error.message);
    }
    // We don't need the bookmarks data, so we return only the companions
    return data.map(({ courses }) => courses);
};

export const getUserBookmarks = async (userId: string) => {
    const supabase = createSupabaseClient();
    const { data, error } = await supabase
        .from("bookmarks")
        .select("course_id")
        .eq("user_id", userId);

    if (error) {
        throw new Error(error.message);
    }

    // Return an array of course IDs
    return data.map((item) => item.course_id);
};