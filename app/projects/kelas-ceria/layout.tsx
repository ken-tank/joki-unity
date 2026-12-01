import type { Metadata } from "next";
import "../../globals.css";

export function generateMetadata() {
    return {
        title: "Manual: Kelas Ceria",
        openGraph: {
            title: "Manual: Kelas Ceria",
            url: `https://ken-tank.github.io/joki-unity/projects/kelas-ceria`,
            siteName: "KenTank Joki Project",
        },
    };
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
    return (
        <html lang="id">
            <body>
                {children}
            </body>
        </html>
    );
}