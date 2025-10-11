import React from 'react'
import {Button} from "@/components/ui/button";
import CompanionCard from "@/components/CompanionCard";
import CompanionList from "@/components/CompanionList";
import Cta from "@/components/Cta";
import {recentSessions} from "@/constants";

const Page = () => {
  return (
    <main>
        <h1 className="textt-2xl underline">Sharp-Learning-Saas-App</h1>
        <section className="home-section">
            <CompanionCard
            id ="123"
            name="Neque porro quisquam est qui dolorem ipsum quia dolor sit amet, consectetur"
            topic="Neque porro quisquam est qui dolor"
            subject="Science"
            duration={25}
            color="#ffde7e"
            />
            <CompanionCard
                id ="456"
                name="Neque porro quisquam est qui dolorem ipsum quia dolor sit amet, consectetur"
                topic="Neque porro quisquam est qui dolor"
                subject="Science"
                duration={25}
                color="#efde7e"
            />
            <CompanionCard
                id ="789 "
                name="Neque porro quisquam est qui dolorem ipsum quia dolor sit amet, consectetur"
                topic="Neque porro quisquam est qui dolor"
                subject="Science"
                duration={25}
                color="#cfde7e"
            />
        </section>
        <section className="home-section">
            <CompanionList
                title="Recently Completed Lessons"
                courses={recentSessions}
                classNames="w-2/3 max-lg:w-full"
            />
            <Cta />
        </section>
    </main>
  )
}

export default Page