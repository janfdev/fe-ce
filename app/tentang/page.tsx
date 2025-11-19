import React from "react";
import Image from "next/image";

const page = () => {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-4xl font-bold text-foreground">Tentang Kami</h2>
            <div className="space-y-4 text-foreground/70">
              <p>
                Computer Education (CE) adalah organisasi kemahasiswaan yang
                didirikan dengan visi untuk memberdayakan mahasiswa dengan
                keterampilan digital yang relevan di era modern.
              </p>
              <p>
                Kami menyediakan program pembelajaran komprehensif mulai dari
                programming, desain grafis, fotografi, hingga videografi dengan
                instruktur berpengalaman.
              </p>
            </div>
            <div className="space-y-3">
              <h3 className="font-semibold text-primary text-lg">Visi Kami</h3>
              <p className="text-foreground/70">
                Menjadi pusat pembelajaran digital terkemuka di kampus yang
                menghasilkan profesional berkompeten
              </p>
            </div>
            <div className="space-y-3">
              <h3 className="font-semibold text-primary text-lg">Misi Kami</h3>
              <p className="text-foreground/70">
                Menyediakan pelatihan berkualitas, membina komunitas pembelajar,
                dan mempersiapkan generasi digital yang siap bersaing
              </p>
            </div>
          </div>
          <div className="relative">
            <Image
              width={500}
              height={500}
              src="/team-collaboration-digital.jpg"
              alt="About Computer Education"
              className="rounded-lg shadow-lg"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default page;
