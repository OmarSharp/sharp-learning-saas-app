// context/BookmarkContext.tsx
"use client";

import {createContext, useContext, useEffect, useState} from "react";
import {useUser} from "@clerk/nextjs";
import {addBookmark, getUserBookmarks, removeBookmark} from "@/lib/actions/course.actions";

const BookmarkContext = createContext<any>(null);

export const BookmarkProvider = ({ children }: { children: React.ReactNode }) => {

    const { user, isSignedIn } = useUser();
    const [bookmarks, setBookmarks] = useState<string[]>([]);

    // Load from localStorage when not logged in
    useEffect(() => {
            const local = JSON.parse(localStorage.getItem("bookmarks") || "[]");
            setBookmarks(local);
    }, []);

    // When user logs in → Sync localStorage → DB → State

    useEffect(() => {
        if (isSignedIn && user) {
            const syncBookmarks = async () => {
                const local = JSON.parse(localStorage.getItem("bookmarks") || "[]");
                const dbBookmarks = await getUserBookmarks(user.id);

                // Add missing local bookmarks to the database
                const newOnes = local.filter((id: string) => !dbBookmarks.includes(id));
                for (const id of newOnes) {
                    await addBookmark(id, "/companins");
                }

                // Merge and update state
                const merged = Array.from(new Set([...dbBookmarks, ...local]));
                setBookmarks(merged);

                // Clear localStorage after sync
                localStorage.removeItem("bookmarks");
            };

            syncBookmarks();
        }
    }, [isSignedIn, user]);

    // When Logout Clear All State and Local Storage
    useEffect(() => {
        if (!isSignedIn) {
            localStorage.removeItem("bookmarks");
            setBookmarks([]);
        }
    }, [isSignedIn]);

    // Update Local Storage Just When User LogOut
    useEffect(() => {
        if (!isSignedIn) {
            localStorage.setItem("bookmarks", JSON.stringify(bookmarks));
        }
    }, [bookmarks, isSignedIn]);

    const toggleBookmark = (id: string) => {
        setBookmarks((prev) =>
            prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
        );
    };

    // const toggleBookmark = (id: string) => {
    //     setBookmarks((prev) =>
    //         prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    //     );
    // };
    //
    // useEffect(() => {
    //     const saved = localStorage.getItem("bookmarks");
    //     if (saved) setBookmarks(JSON.parse(saved));
    // }, []);
    //
    // useEffect(() => {
    //     localStorage.setItem("bookmarks", JSON.stringify(bookmarks));
    // }, [bookmarks]);





    // //  Handle toggle for both logged-in & guest users
    // const toggleBookmark = async (id: string) => {
    //     const isBookmarked = bookmarks.includes(id);
    //     const updated = isBookmarked
    //         ? bookmarks.filter((x) => x !== id)
    //         : [...bookmarks, id];
    //
    //     setBookmarks(updated);
    //
    //     if (user) {
    //         if (isBookmarked) {
    //             await removeBookmark(id, "/companins");
    //         } else {
    //             await addBookmark(id, "/companins");
    //         }
    //     } else {
    //         // Update localStorage for guest users
    //         localStorage.setItem("bookmarks", JSON.stringify(updated));
    //     }
    // };
    //
    // useEffect(() => {
    //     if (!user) {
    //         // Log Out user
    //         localStorage.removeItem("bookmarks");
    //         setBookmarks([]);
    //     }
    // }, [user]);


    return (
        <BookmarkContext.Provider value={{ bookmarks, toggleBookmark }}>
            {children}
        </BookmarkContext.Provider>
    );
};

export const useBookmarks = () => useContext(BookmarkContext);
