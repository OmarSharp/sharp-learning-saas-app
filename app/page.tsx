import React from 'react'
import {Button} from "@/components/ui/button";
import CompanionCard from "@/components/CompanionCard";
import CompanionList from "@/components/CompanionList";
import Cta from "@/components/Cta";
import {recentSessions} from "@/constants";
import {getAllCourses, getRecentSessions} from "@/lib/actions/course.actions";
import {getSubjectColor} from "@/lib/utils";

const Page = async () => {
    const courses = await getAllCourses({limit:5});
    const recentSessionCourses = await getRecentSessions({limit: 10});

  return (
    <main>
        <h1 className="textt-2xl underline">Sharp-Learning-Saas-App</h1>
        <section className="home-section">
            {courses.map((course)=>(
                <CompanionCard
                  key={course.id}
                  {...course}
                    color={getSubjectColor(course.subject)}
                />
            ))}


        </section>
        <section className="home-section">
            <CompanionList
                title="Recently Completed Lessons"
                courses={recentSessionCourses}
                classNames="w-2/3 max-lg:w-full"
            />
            <Cta />
        </section>
    </main>
  )
}

export default Page