'use server';

import {auth} from "@clerk/nextjs/server";
import {createSupabaseClient} from "@/lib/supabase";

export const createCourse = async (formData:CreateCompanion)=>{
    const {userId: author} = await auth();
    const supabase  = createSupabaseClient();

    const {data, error} = await  supabase.from('courses').insert({...formData, author}).select();

    if (error || !data) throw new Error(error?.message || 'Failed to create a Course');

    return data[0];
}