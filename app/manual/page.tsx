'use client'

import { ReactElement, useEffect, useRef, useState } from "react"
import { ManualContent0 } from "./_view/view_0";
import { ManualContent1 } from "./_view/view_1";
import { useSearchParams } from "next/navigation";
import { ManualContent2 } from "./_view/view_2";

const navItems: string[] = [
    "Membuka Proyek Unity",
    "Mengupdate Proyek Unity (.unitypackage)",
    "Mengupdate Proyek Unity (.7zip)"
]

const contentItems: (ReactElement | null)[] = [
    ManualContent0(),
    ManualContent1(),
    ManualContent2(),
]

export default function ManualPage() {

    const params = useSearchParams();
    const initialPage = () => {
        const x = params.get("page");
        if (x != null) {
            let q = parseInt(x);
            if (isNaN(q)) q = 0;
            return Math.min(Math.abs(q), navItems.length - 1);
        }
        return 0;
    }

    const [activeNav, setActiveNav] = useState<number>(initialPage);
    const [bookmark, setBookmark] = useState<String[]>([]);
    const contentParent = useRef<HTMLDivElement | null>(null);
    const bookmarkElement = useRef<(HTMLDivElement | null)[]>([]);
    const navElement = useRef<HTMLDivElement|null>(null);
    const bookElement = useRef<HTMLDivElement|null>(null);

    useEffect(() => {
        const childs = contentParent.current?.children;
        setBookmark(Array.from({ length: childs?.length ?? 0 }).map((_, i) => {
            return (childs?.item(i)?.firstChild as HTMLElement).innerHTML;
        }));
        bookmarkElement.current = Array.from({ length: childs?.length ?? 0 }).map((_, i) => {
            return (childs?.item(i) as HTMLDivElement) ?? null;
        });

        const bookmarkParams = params.get("bookmark");
        if (bookmarkParams !== null) {
            if (params.get("page") != null) {
                const bookmarkIndex = parseInt(bookmarkParams);
                if (!isNaN(bookmarkIndex)) {
                    let finalIndex = Math.min(bookmarkElement.current.length - 1, Math.abs(bookmarkIndex));
                    bookmarkElement.current[finalIndex]?.scrollIntoView({
                        behavior: "instant",
                        inline: "nearest"
                    });
                }
            }
        }
    }, [activeNav])

    return <>
    <div className="flex items-center justify-center">
        <div className="h-screen w-screen grid grid-cols-[25%_1fr_18%] grid-rows-1 gap-6 xl:p-6 not-xl:p-0">
            <nav ref={navElement} className="not-xl:fixed not-xl:z-10 not-xl:hidden">
                <div className="card h-full px-0">
                    <div className="overflow-scroll flex flex-col gap-2 px-6">
                        {navItems.map((x, i) => {
                            return <div key={i} className={
                                "bg-gray-700 p-3 rounded-lg rounded-l-none border-l-4 hover:bg-gray-600 duration-200 cursor-pointer"
                                + (activeNav === i ? " border-amber-700" : " border-l-gray-500")
                            }
                                onClick={() => {
                                    setActiveNav(i);
                                    navElement.current?.classList.add("not-xl:hidden");
                                }}>
                                {x}
                            </div>
                        })}
                    </div>
                </div>
            </nav>
            <div className="flex flex-col not-xl:absolute not-xl:p-2 gap-3">
                <div className="xl:hidden sticky top-2 flex flex-row justify-between items-center">
                    <div className="button hover:button-shade p-3 px-5" onClick={() => {
                        navElement.current?.classList.remove("not-xl:hidden");
                    }}>
                        =
                    </div>
                    <div className="button hover:button-shade p-3 px-5" onClick={() => {
                        bookElement.current?.classList.remove("not-xl:hidden")
                    }}>
                        ...
                    </div>
                </div>
                <div className="overflow-scroll grow flex flex-col gap-4" ref={contentParent}>
                    {contentItems[activeNav]}
                </div>
            </div>
            {bookmark.length > 0
                ? <div ref={bookElement} className="not-xl:fixed not-xl:hidden">
                    <nav className="card max-h-full overflow-scroll">
                        <div className="flex flex-col gap-2">
                            {bookmark.map((x, i) => {
                                return x
                                    ? <div key={i} className="bg-amber-800 py-1 px-2 hover:bg-amber-700 duration-200 rounded-md cursor-pointer"
                                        onClick={() => {
                                            bookmarkElement.current[i]?.scrollIntoView({
                                                behavior: "smooth",
                                                inline: "nearest"
                                            });
                                            bookElement.current ?.classList.add("not-xl:hidden");
                                        }}>
                                        {x}
                                    </div>
                                    : undefined;
                            })}
                        </div>
                    </nav>
                </div> : undefined
            }
        </div>
    </div>
    </>
}