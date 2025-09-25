"use client";

import React from "react";

const CreativeHassanStudio: React.FC = () => {
  const splitSections = [
    {
      img: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?crop=entropy&cs=tinysrgb&fit=max&w=600&q=80",
      title: "Modern Design",
      desc: "Creative UI/UX and branding projects by Hassan."
    },
    {
      img: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?crop=entropy&cs=tinysrgb&fit=max&w=600&q=80",
      title: "Photography",
      desc: "Professional photography with creative vision."
    }
  ];

  const masonryProjects = [
    "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?crop=entropy&cs=tinysrgb&fit=max&w=400&q=80",
    "https://images.unsplash.com/photo-1504198453319-5ce911bafcde?crop=entropy&cs=tinysrgb&fit=max&w=400&q=80",
    "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?crop=entropy&cs=tinysrgb&fit=max&w=400&q=80",
    "https://images.unsplash.com/photo-1506765515384-028b60a970df?crop=entropy&cs=tinysrgb&fit=max&w=400&q=80",
    "https://images.unsplash.com/photo-1498050108023-c5249f4df085?crop=entropy&cs=tinysrgb&fit=max&w=400&q=80"
  ];

  const heroImg = "https://images.unsplash.com/photo-1504198458649-3128b932f49b?crop=entropy&cs=tinysrgb&fit=max&w=1200&q=80";

  return (
    <div className="bg-gray-50 min-h-screen font-sans text-gray-800">
      {/* Header */}
      <header className="bg-gray-900 text-white px-8 py-4 flex justify-between items-center shadow-md sticky top-0 z-50">
        <h1 className="text-2xl font-bold">Creative Hassan Studio</h1>
        <nav className="flex gap-6 font-medium">
          <a href="#split" className="hover:text-gray-300 transition">Services</a>
          <a href="#masonry" className="hover:text-gray-300 transition">Projects</a>
          <a href="#contact" className="hover:text-gray-300 transition">Contact</a>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="relative w-full h-96 mt-6 mx-8 rounded-3xl overflow-hidden shadow-xl">
        <img src={heroImg} alt="Hero Hassan" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/30 flex flex-col justify-center items-center text-center">
          <h2 className="text-5xl font-extrabold text-white">Innovate & Inspire with Hassan</h2>
          <p className="mt-3 text-xl text-white/90">Creative projects in design, photography, and digital art.</p>
        </div>
      </section>

      {/* Split Sections */}
      <section id="split" className="mt-16 space-y-16">
        {splitSections.map((section, i) => (
          <div key={i} className={`flex flex-col md:flex-row ${i % 2 === 0 ? "" : "md:flex-row-reverse"} items-center mx-8 gap-8`}>
            <div className="md:w-1/2">
              <h3 className="text-3xl font-bold mb-4">{section.title}</h3>
              <p className="text-gray-700">{section.desc}</p>
            </div>
            <div className="md:w-1/2">
              <img src={section.img} alt={section.title} className="rounded-xl shadow-lg w-full h-64 object-cover" />
            </div>
          </div>
        ))}
      </section>

      {/* Masonry Projects */}
      <section id="masonry" className="p-8 columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
        {masonryProjects.map((img, i) => (
          <div key={i} className="mb-4 break-inside rounded-xl overflow-hidden shadow-lg">
            <img src={img} alt={`Project ${i}`} className="w-full object-cover" />
          </div>
        ))}
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-center py-6 text-gray-300 text-sm mt-12">
        © {new Date().getFullYear()} Creative Hassan Studio
      </footer>
    </div>
  );
};

export default CreativeHassanStudio;
