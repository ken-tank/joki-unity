import { ProjectCard } from "@/app/projects/_components/_components";

export function ManualContent1() {

    return <>
    <ProjectCard title="Download Filenya" className="card gap-y-2 overflow-y-visible">
        <img src="..\images\manual_1\1.png" alt="" className="aspect-auto" loading="lazy"/>
        <p>Pastikan file yg sesuai sudah di download dan di simpan di lokasi yg mudah di ingat</p>
    </ProjectCard>
    </>
}