import AddCourseForm from "@/components/AddCourseForm";
import {auth} from "@clerk/nextjs/server";
import {redirect} from "next/navigation";
import {newCoursePermission} from "@/lib/actions/course.actions";
import Image from "next/image";
import Link from "next/link";


const NewCompanion = async () => {

    const {userId} = await auth();
    if (!userId) redirect('/sign-in');

     const ableToCreateCourse = await newCoursePermission();

    return (
        <main className="min-lg:w-2/3 min-md:w-1/3 items-center justify-center">
            {ableToCreateCourse ? (<article className="w-full gap-4 flex flex-col">
                <h1>Create New Course</h1>
                <AddCourseForm />

            </article>) :
                (<article className="companion-limit">
                    <Image src="/images/limit.svg" alt="Course limit" width={350} height={250} />
                    <div className="cta-badge">
                        Upgrade your Plan!
                    </div>
                    <h1>You Have Reached Your Course Limit</h1>
                    <p>You Have Reached Your Course Limit,
                        Upgrade Your Subscription Plan To Create More Courses And Get More Features </p>
                    <Link href='/subscription' className="btn-primary w-full justify-center">
                        Upgrade My Subscription Plan!
                    </Link>


                </article>    )}
        </main>
    );
};

export default NewCompanion;