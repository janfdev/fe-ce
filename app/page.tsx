"use client";

import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Code, Palette, Camera, Video, FileText } from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import { useRef, useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Navigation } from "@/components/navigation";
import Footer from "@/components/footer";

export default function Home() {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const courses = [
    {
      icon: FileText,
      title: "Microsoft Office",
      description:
        "Master Word, Excel, PowerPoint and professional document management",
      color: "bg-blue-50",
      iconColor: "text-blue-600",
    },
    {
      icon: Code,
      title: "Programming",
      description:
        "Learn HTML, CSS, JavaScript and web development fundamentals",
      color: "bg-indigo-50",
      iconColor: "text-indigo-600",
    },
    {
      icon: Palette,
      title: "Graphic Design",
      description:
        "Create stunning visuals with Figma, Photoshop and design principles",
      color: "bg-purple-50",
      iconColor: "text-purple-600",
    },
    {
      icon: Camera,
      title: "Photography",
      description: "Master composition, lighting and photo editing techniques",
      color: "bg-pink-50",
      iconColor: "text-pink-600",
    },
    {
      icon: Video,
      title: "Videography",
      description:
        "Learn video production, editing and storytelling through motion",
      color: "bg-red-50",
      iconColor: "text-red-600",
    },
  ];

  const members = [
    { name: "Ahmad Pratama", role: "Ketua", image: "/professional-male.jpg" },
    {
      name: "Siti Nurhaliza",
      role: "Wakil Ketua",
      image: "/professional-female.png",
    },
    {
      name: "Budi Santoso",
      role: "Bendahara",
      image: "/professional-male.jpg",
    },
    {
      name: "Rina Wijaya",
      role: "Sekretaris",
      image: "/professional-female.png",
    },
    { name: "Dani Hermawan", role: "Anggota", image: "/professional-male.jpg" },
    {
      name: "Lina Suryanto",
      role: "Anggota",
      image: "/professional-female.png",
    },
  ];

  const pluginRef = useRef(Autoplay({ delay: 4000, stopOnInteraction: true }));

  return (
    <>
      <Navigation />
      <main className="pt-16">
        {/* Hero Section */}
        <section className="relative min-h-screen flex items-center justify-center bg-linear-to-br from-primary/10 via-background to-secondary/10">
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute top-20 right-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl"></div>
            <div className="absolute bottom-20 left-10 w-96 h-96 bg-secondary/10 rounded-full blur-3xl"></div>
          </div>

          <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="animate-fade-in-up space-y-6">
              <motion.h1
                initial={{ opacity: 0, scale: 0.85 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: false, amount: 0.3 }}
                transition={{
                  duration: 0.6,
                  ease: "easeInOut",
                }}
                className="text-5xl sm:text-6xl lg:text-7xl font-bold text-foreground leading-tight"
              >
                Empowering Digital Skills
                <span className="block text-primary mt-2">in Campus</span>
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.3 }}
                transition={{
                  duration: 0.6,
                  ease: "easeInOut",
                }}
                className="text-lg sm:text-xl text-foreground/70 max-w-2xl mx-auto"
              >
                Computer Education adalah organisasi kampus yang berkomitmen
                untuk mengembangkan keterampilan digital melalui program
                pembelajaran berkualitas tinggi
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 80 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.3 }}
                transition={{
                  duration: 0.6,
                  ease: "easeInOut",
                }}
                className="flex flex-col sm:flex-row gap-4 justify-center pt-4"
              >
                <Button
                  asChild
                  size="lg"
                  className="bg-primary hover:bg-primary/90 text-white"
                >
                  <Link href="/courses">Jelajahi Kursus</Link>
                </Button>
              </motion.div>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-20 bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <h2 className="text-4xl font-bold text-foreground">
                  Tentang Kami
                </h2>
                <div className="space-y-4 text-foreground/70">
                  <p>
                    Computer Education (CE) adalah organisasi kemahasiswaan yang
                    didirikan dengan visi untuk memberdayakan mahasiswa dengan
                    keterampilan digital yang relevan di era modern.
                  </p>
                  <p>
                    Kami menyediakan program pembelajaran komprehensif mulai
                    dari programming, desain grafis, fotografi, hingga
                    videografi dengan instruktur berpengalaman.
                  </p>
                </div>
                <div className="space-y-3">
                  <h3 className="font-semibold text-primary text-lg">
                    Visi Kami
                  </h3>
                  <p className="text-foreground/70">
                    Menjadi pusat pembelajaran digital terkemuka di kampus yang
                    menghasilkan profesional berkompeten
                  </p>
                </div>
                <div className="space-y-3">
                  <h3 className="font-semibold text-primary text-lg">
                    Misi Kami
                  </h3>
                  <p className="text-foreground/70">
                    Menyediakan pelatihan berkualitas, membina komunitas
                    pembelajar, dan mempersiapkan generasi digital yang siap
                    bersaing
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

        {/* Members Section */}
        <section className="py-20 bg-muted/30">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-foreground mb-4">
                Struktur dan Anggota
              </h2>
              <p className="text-foreground/70 text-lg">
                Ketua dan pengurus Computer Education
              </p>
            </div>
            {isMounted && (
              <div className="relative">
                <Carousel
                  opts={{
                    align: "start",
                    loop: true,
                  }}
                  plugins={[pluginRef.current]}
                  className="w-full"
                >
                  <CarouselContent className="-ml-2 md:-ml-4">
                    {members.map((member) => (
                      <CarouselItem
                        key={member.name}
                        className="pl-2 md:pl-4 md:basis-1/2 lg:basis-1/3"
                      >
                        <Card className="text-center overflow-hidden hover:shadow-lg transition-shadow cursor-grab active:cursor-grabbing">
                          <Image
                            width={500}
                            height={500}
                            src={member.image || "/placeholder.svg"}
                            alt={member.name}
                            className="w-full h-48 object-cover"
                          />
                          <div className="p-4">
                            <h3 className="font-bold text-foreground">
                              {member.name}
                            </h3>
                            <p className="text-primary font-semibold">
                              {member.role}
                            </p>
                          </div>
                        </Card>
                      </CarouselItem>
                    ))}
                  </CarouselContent>
                  <CarouselPrevious className="left-0 md:-left-12" />
                  <CarouselNext className="right-0 md:-right-12" />
                </Carousel>
              </div>
            )}
          </div>
        </section>

        {/* Programs Section */}
        <section className="py-20 bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-foreground mb-4">
                Program Pembelajaran
              </h2>
              <p className="text-foreground/70 text-lg">
                Kursus dan pelatihan yang kami tawarkan
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {courses.map((course) => {
                const IconComponent = course.icon;
                return (
                  <Card
                    key={course.title}
                    className={`${course.color} border-0 hover:shadow-lg transition-all hover:scale-105`}
                  >
                    <div className="p-6 space-y-4">
                      <div
                        className={`w-12 h-12 ${course.color} rounded-lg flex items-center justify-center`}
                      >
                        <IconComponent
                          className={`${course.iconColor} w-6 h-6`}
                        />
                      </div>
                      <h3 className="font-bold text-lg text-foreground">
                        {course.title}
                      </h3>
                      <p className="text-foreground/70 text-sm">
                        {course.description}
                      </p>
                      <Button
                        asChild
                        variant="ghost"
                        className="text-primary hover:text-primary/80"
                      >
                        <Link href="/kursus">Pelajari Lebih</Link>
                      </Button>
                    </div>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
