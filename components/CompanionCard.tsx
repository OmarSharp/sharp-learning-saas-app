"use client";

import Image from "next/image";
import Link from "next/link";
import {usePathname} from "next/navigation";
import {addBookmark, removeBookmark} from "@/lib/actions/course.actions";
import {useState, useTransition} from "react";
import {useBookmarks} from "@/context/BookmarkContext";
import {useUser} from "@clerk/nextjs";

interface CompanionCardprops{
    id: string;
    name: string;
    topic: string;
    subject: string;
    duration: number;
    color: string;
    bookmarked: boolean;
}

const CompanionCard = ({id, name,topic, subject,duration, color, bookmarked}: CompanionCardprops) => {

    const pathname = usePathname();
    // const [isBookmarked, setIsBookmarked] = useState(bookmarked);
    const [isPending, startTransition] = useTransition(); // for smoother UI
    const { bookmarks, toggleBookmark } = useBookmarks();
    const { isSignedIn } = useUser();


    // const handleBookmark = async () => {
    //     if (isBookmarked) {
    //         await removeBookmark(id, pathname);
    //         setIsBookmarked(false);
    //     } else {
    //         await addBookmark(id, pathname);
    //         setIsBookmarked(true);
    //     }
    // };

    // const handleBookmark = async () => {
    //     startTransition(async () => {
    //         if (isBookmarked) {
    //             await removeBookmark(id, pathname);
    //             setIsBookmarked(false); // ✅ update UI immediately
    //         } else {
    //             await addBookmark(id, pathname);
    //             setIsBookmarked(true); // ✅ update UI immediately
    //         }
    //     });
    // };


    const isBookmarked = bookmarks.includes(id);

    const handleBookmark = async () => {
        if (!isSignedIn) {
            alert("⚠️ Please sign in to save bookmarks.");
            return;
        }
        toggleBookmark(id);

        startTransition(async () => {
            if (isBookmarked) await removeBookmark(id, pathname);
            else await addBookmark(id, pathname);
        });
    };


    return (
        <article className="companion-card" style={{backgroundColor: color}}>
           <div className="flex justify-between items-center">
               <div className="subject-badge">
                   {subject}
               </div>
               <button  className="companion-bookmark disabled:opacity-50"
                        onClick={handleBookmark}
                        disabled={isPending} >
                    {/*prevent double click = duplicate */}
                   <Image
                       src={
                           isBookmarked ? "/icons/bookmark-filled.svg" : "/icons/bookmark.svg"
                       }
                       alt="bookmark"
                       width={12.5}
                       height={15}
                   />
               </button>
           </div>
            <h2 className="text-2xl font-bold">{name}</h2>
            <p className="text-sm">{topic}</p>
            <div className="flex items-center gap-2">
                <Image src="/icons/clock.svg" alt="duration" width={13} height={13} />
                <p className="text-sm">{duration} Min</p>
            </div>
            <Link href={`/companins/${id}`} className="w-full">
                <button className="btn-primary w-full justify-center">
                    Start Lesson
                </button>
            </Link>
        </article>
    );
};

export default CompanionCard;