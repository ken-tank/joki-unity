import { ProjectCard } from "@/app/projects/_components/_components";

export function ManualContent0() {

    return <>
    <ProjectCard title="Download Filenya" className="card gap-y-2 overflow-y-visible">
        <img src="..\images\manual_0\1.png" alt="" className="aspect-auto" loading="lazy"/>
        <p>Pastikan file yg sesuai sudah di download dan di simpan di lokasi yg mudah di ingat</p>
    </ProjectCard>
    <ProjectCard title="Extract File" className="card gap-y-2 overflow-y-visible">
        <img src="..\images\manual_0\2.png" alt="" className="aspect-auto" loading="lazy"/>
        <p>Extract file yg berformat 7zip di folder saat ini dengan aplikasi <a className="link" href="https://www.7-zip.org/download.html" target="_blank">7zip</a></p>
    </ProjectCard>
    <ProjectCard title="Buka Unity Hub" className="card gap-y-2 overflow-y-visible">
        <img src="..\images\manual_0\3.png" alt="" className="aspect-auto" loading="lazy"/>
        <p>Buka Aplikasi <a target="_blank" href="https://unity.com/products/unity-personal" className="link">Unity Hub</a> dan klik Add</p>
    </ProjectCard>
    <ProjectCard title="Import Project" className="card gap-y-2 overflow-y-visible">
        <img src="..\images\manual_0\4.png" alt="" className="aspect-auto" loading="lazy"/>
        <p>Klik pada bagian <b>Add project from disk</b></p>
    </ProjectCard>
    <ProjectCard title="Open Project" className="card gap-y-2 overflow-y-visible">
        <img src="..\images\manual_0\5.png" alt="" className="aspect-auto" loading="lazy"/>
        <p>Arahkan ke folder hasil ekstract tadi</p>
    </ProjectCard>
    <ProjectCard title="Pilih Versi" className="card gap-y-2 overflow-y-visible">
        <img src="..\images\manual_0\6.png" alt="" className="aspect-auto" loading="lazy"/>
        <p>Pilih versi Unity Editor yg di rekomendasikan, dan klik <b>Open</b></p>
    </ProjectCard>
    <ProjectCard title="Tahap Akhir" className="card gap-y-2 overflow-y-visible">
        <img src="..\images\manual_0\7.png" alt="" className="aspect-auto" loading="lazy"/>
        <p>Jika Unity Editor sudah terbuka, pada window <b>Project</b>, klik pada folder <b>Scenes</b> dan klik 2x pada salah satu file yg berlogo gambar Unity</p>
    </ProjectCard>
    <ProjectCard title="Play" className="card gap-y-2 overflow-y-visible">
        <img src="..\images\manual_0\8.png" alt="" className="aspect-auto" loading="lazy"/>
        <p>Setelah tahap di atas, pada window <b>Hierarchy</b> akan berubah menjadi nama scene tadi yg di pilih, dan cukup klik tombol <b>Play</b> di atas</p>
    </ProjectCard>
    </>
}