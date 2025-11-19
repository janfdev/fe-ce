import React from "react";
import Link from "next/link";
import Image from "next/image";
import Logo from "@/public/logo.png";

const Footer = () => {
  return (
    <footer className="py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <Link href={"/"} className="flex items-center gap-2 mb-4">
              <Image src={Logo} alt="Logo" width={100} />
            </Link>
            <p className=" text-sm">
              Memberdayakan keterampilan digital di kampus
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Navigasi</h4>
            <ul className="space-y-2 text-sm ">
              <li>
                <Link href="/">Home</Link>
              </li>
              <li>
                <Link href="/#about">About Us</Link>
              </li>
              <li>
                <Link href="/courses">Courses</Link>
              </li>
              <li>
                <Link href="/partners">Partners</Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Kontak</h4>
            <p className=" text-sm">Email: info@computereducation.id</p>
            <p className=" text-sm">Campus: Universitas Teknologi</p>
          </div>
        </div>
        <div className="border-t border-white/20 pt-8 text-center text-sm">
          <p>&copy; 2025 Computer Education. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
