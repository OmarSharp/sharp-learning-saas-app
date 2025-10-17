import {getAllCourses} from "@/lib/actions/course.actions";
import CompanionCard from "@/components/CompanionCard";
import {getSubjectColor} from "@/lib/utils";
import SearchField from "@/components/SearchField";
import SubjectFilter from "@/components/SubjectFilter";

const ComponinsLibrary = async ({searchParams}: SearchParams) => {
   const filters = await searchParams;
   const subject = filters.subject ? filters.subject:'';
    const topic = filters.topic ? filters.topic:'';

    const courses = await getAllCourses({subject, topic});

    // console.log(courses);

    // console.log('params', params);

    return (
        <main >
           <section className="flex justify-between gap-4 max-sm:flex-col">
               <h1>Course Library</h1>
               <div className="flex gap-4">
                   <SearchField />
                   <SubjectFilter />
               </div>
           </section>
            <section className="companions-grid">
                {courses.map((course)=>(
                    <CompanionCard key={course.id} {...course}
                    color={getSubjectColor(course.subject)}/>
                ))}

            </section>
        </main>
    );
};

export default ComponinsLibrary;