"use client"

import React, {useEffect, useState} from 'react';
import {usePathname, useRouter, useSearchParams} from "next/navigation";
import Image from "next/image";
import {formUrlQuery, removeKeysFromUrlQuery} from "@jsmastery/utils";

const SearchField = () => {
    const pathname = usePathname();
    const router = useRouter();
    const searchParams = useSearchParams();
    const query = searchParams.get('topic') || '';

    const [searchQuery, setSearchQuery] = useState('');

    useEffect(() => {

        const daulydebouce_searchRequest = setTimeout(()=>{
            if (searchQuery){
                const newUrl = formUrlQuery({
                    params: searchParams.toString(),
                    key: "topic",
                    value: searchQuery,
                });

                router.push(newUrl, {scroll: false});
            }else {
                if (pathname === '/companins'){
                    const newUrl = removeKeysFromUrlQuery({
                        params: searchParams.toString(),
                        keysToRemove: ["topic"],
                    });

                    router.push(newUrl, { scroll: false });
                }
            }
        },400)


    }, [searchQuery, router, searchParams, pathname]);



    return (
        <div className="relative border border-slate-400 rounded-lg items-center flex gap-2 px-2 py-1 h-fit">
            <Image src="/icons/search.svg" alt="Search"
            width={15} height={15}/>
            <input placeholder="Search Courses" className="outline-none"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}/>
        </div>
    );
};

export default SearchField;