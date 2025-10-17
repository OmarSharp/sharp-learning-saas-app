'use server';

import {auth} from "@clerk/nextjs/server";
import {createSupabaseClient} from "@/lib/supabase";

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