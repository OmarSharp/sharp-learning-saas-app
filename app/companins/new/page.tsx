import AddCourseForm from "@/components/AddCourseForm";
import {auth} from "@clerk/nextjs/server";
import {redirect} from "next/navigation";

const NewCompanion = async () => {

    const {userId} = await auth();
    if (!userId) redirect('/sign-in');

    return (
        <main className="min-lg:w-2/3 min-md:w-1/3 items-center justify-center">
            <article className="w-full gap-4 flex flex-col">
                <h1>Create New Course</h1>
                <AddCourseForm />

            </article>
        </main>
    );
};

export default NewCompanion;