import {getCourseByID} from "@/lib/actions/course.actions";
import {currentUser} from "@clerk/nextjs/server";
import {redirect} from "next/navigation";
import {getSubjectColor} from "@/lib/utils";
import Image from "next/image";
import CourseComponent from "@/components/CourseComponent";


interface CourseSessionPagePrpops{
    params: { id: string };
}

const CourseSession = async ({params}:CourseSessionPagePrpops) => {

    const {id} = await params;
    const course = await getCourseByID(id);
    const user = await currentUser();

    if (!user) redirect('/sign-in');
    if (!course) redirect('/companins');

    const {name, subject, title, topic, duration} = course;


    return (
        <main>
            <article className="flex rounded-border justify-between px-4 py-4">
                <div className="flex items-center gap-2">
                    <div className="size-[72px] flex items-center justify-center rounded-lg max-md:hidden" style={{backgroundColor: getSubjectColor(course.subject)}}>
                        <Image src={`/icons/${course.subject}.svg`} alt={course.subject} width={40} height={40} />
                    </div>

                    <div className="flex flex-col gap-2">
                        <div className="flex items-center gap-2">
                            <p className="font-bold text-2xl">{course.name}</p>
                            <div className="subject-badge max-sm:hidden">
                                {course.subject}
                            </div>
                        </div>
                        <p className="text-lg">
                            {course.topic}
                        </p>
                    </div>
                </div>
                <div className="items-start text-2xl max-md:hidden">
                    {course.duration} MIN
                </div>
            </article>

            <CourseComponent {...course}
                courseId = {id}
                userName={user.firstName!}
                userImage={user.imageUrl!}
            />

        </main>
    );
};

export default CourseSession;