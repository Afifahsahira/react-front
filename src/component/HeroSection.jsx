import React from "react";

export default function HeroSection() {
  return (
    <div className="sushi grid md:grid-cols-2 grid-cols-1 items-center gap-20 pt-32" id="home">
      <div className="box">
        <h1 className="lg:text-5xl/tight text-3xl font-medium mb-7">
          Selamat Datang di Restoran <span className="font-bold text-sky-400 underline">Panda Sushi</span>
        </h1>
        <p className="text-base/relaxed mb-7">
          Menyediakan berbagai macam sushi premium dengan bahan segar
        </p>
        <a
          href="#layanan"
          className="bg-sky-400 hover:bg-sky-500 transition-all py-2 px-4 text-white shadow rounded-full inline-block"
        >
          Menu Kami<i className="ri-eye-line ms-1"></i>
        </a>
      </div>
      <div className="box">
        <img
          src="/sushi.png"
          alt="Sushi"
          className="md:w-full w-[400px] mx-auto md:m-0"
        />
      </div>
    </div>
  );
}
