import type { Metadata } from "next";
import "../../../globals.css";

export function generateMetadata() {
    return {
        title: "Privacy Policy: Kelas Ceria",
        openGraph: {
            url: `https://ken-tank.github.io/joki-unity/projects/kelas-ceria/privacy-policy`,
            siteName: "KenTank Joki Project",
        },
    };
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
    return (
        <html lang="id">
            <body>
                <div className="flex size-full justify-center items-center">
                    <div className="h-screen w-4xl xl:shadow-2xl not-xl:w-full">
                        {children}
                    </div>
                </div>
            </body>
        </html>
    );
}