import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion"
import {currentUser} from "@clerk/nextjs/server";
import {redirect} from "next/navigation";
import {getBookmarkedCourses, getUserCourses, getUserSessions} from "@/lib/actions/course.actions";
import Image from "next/image";
import CompanionList from "@/components/CompanionList";


const Profile = async () => {
    const user = await currentUser();

    if (!user) redirect('/sign-in');

    const courses = await getUserCourses(user.id);
    const sessionHistory = await getUserSessions(user.id);
    const bookmarkedCourses = await getBookmarkedCourses(user.id);



    return (
        <main className="min-lg:w-3/4">
           <h1 className="font-bold text-3xl">My Profile</h1>
            <section className="flex gap-4 justify-between items-center max-sm:flex-col">
                <div className="flex gap-4 items-center">
                    <Image src={user.imageUrl} alt={user.firstName!} width={100} height={100} />
                    <div className="flex flex-col gap-2">
                        <h1 className="font-bold text-2xl">
                            {user.firstName} {user.lastName}
                        </h1>
                        <p className="text-sm text-shadow-muted-foreground">
                            {user.emailAddresses[0].emailAddress}
                        </p>
                    </div>
                </div>
                <div className="flex gap-4">
                    <div className="border border-green-700 rounded-lg p-3 gap-2 flex flex-col h-fit">
                        <div className="flex gap-2 items-center">
                            <Image src="/icons/check.svg" alt="chek" width={20} height={20} />
                            <p className="font-bold text-2xl">
                                {sessionHistory.length}
                            </p>
                        </div>
                        <div>Course Done!</div>
                    </div>

                    <div className="border border-green-700 rounded-lg p-3 gap-2 flex flex-col h-fit">
                        <div className="flex gap-2 items-center">
                            <Image src="/icons/cap.svg" alt="cap" width={20} height={20} />
                            <p className="font-bold text-2xl">
                                {courses.length}
                            </p>
                        </div>
                        <div>Course Build!</div>
                    </div>
                </div>
            </section>
            <Accordion type="multiple" >
                <AccordionItem value="recent">
                    <AccordionTrigger className="font-bold text-2xl">Recent Sessions
                        {`(${sessionHistory.length})`}
                    </AccordionTrigger>
                    <AccordionContent>
                        <CompanionList title="Recent Sessions" courses={sessionHistory} />

                    </AccordionContent>
                </AccordionItem>

                <AccordionItem value="courses">
                    <AccordionTrigger className="font-bold text-2xl">My Courses
                        {`(${courses.length})`}
                    </AccordionTrigger>
                    <AccordionContent>
                        <CompanionList title="My Courses" courses={courses} />
                    </AccordionContent>
                </AccordionItem>

                <AccordionItem value="bookmarks">
                    <AccordionTrigger className="text-2xl font-bold">
                        Bookmarked Companions {`(${bookmarkedCourses.length})`}
                    </AccordionTrigger>
                    <AccordionContent>
                        <CompanionList
                            courses={bookmarkedCourses}
                            title="Bookmarked Companions"
                        />
                    </AccordionContent>
                </AccordionItem>
            </Accordion>
        </main>
    );
};

export default Profile;