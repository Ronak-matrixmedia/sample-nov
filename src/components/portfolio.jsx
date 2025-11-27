import { useState } from "react";
import { Menu, X } from "lucide-react";

export default function Portfolio() {
  const [open, setOpen] = useState(false);

  return (
    <div className="min-h-screen w-full bg-gray-100 text-gray-800">
      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 h-full w-64 bg-white shadow-xl p-6 z-50 transition-transform duration-300 ${
          open ? "translate-x-0" : "-translate-x-full"
        } lg:translate-x-0`}
      >
        <div className="flex justify-between items-center mb-8 lg:hidden">
          <h1 className="text-xl font-bold">My Portfolio</h1>
          <X className="cursor-pointer" onClick={() => setOpen(false)} />
        </div>

        <nav className="space-y-4 text-lg">
          <a href="#hero" className="block hover:text-blue-600">Home</a>
          <a href="#about" className="block hover:text-blue-600">About</a>
          <a href="#skills" className="block hover:text-blue-600">Skills</a>
          <a href="#resume" className="block hover:text-blue-600">Resume</a>
          <a href="#portfolio" className="block hover:text-blue-600">Projects</a>
          <a href="#contact" className="block hover:text-blue-600">Contact</a>
        </nav>
      </aside>

      {/* Mobile Menu Button */}
      <button
        className="lg:hidden fixed top-4 left-4 z-40 bg-white p-3 rounded-full shadow"
        onClick={() => setOpen(true)}
      >
        <Menu />
      </button>

      {/* Main Content */}
      <main className="lg:ml-64 p-6 space-y-24">
        {/* Hero Section */}
        <section id="hero" className="h-[90vh] flex flex-col justify-center">
          <h1 className="text-5xl font-bold mb-4">Your Name</h1>
          <p className="text-2xl text-gray-600">Full Stack MERN / MEAN Developer</p>
        </section>

        {/* About Section */}
        <section id="about" className="space-y-4">
          <h2 className="text-3xl font-bold">About Me</h2>
          <p className="text-gray-700 leading-relaxed max-w-2xl">
            Write your professional introduction here. This section will replace the
            template's about content.
          </p>
        </section>

        {/* Skills Section */}
        <section id="skills">
          <h2 className="text-3xl font-bold mb-6">Skills</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            <Skill label="JavaScript" percent={90} />
            <Skill label="Node.js" percent={85} />
            <Skill label="React" percent={80} />
            <Skill label="Angular" percent={75} />
            <Skill label="MongoDB" percent={85} />
            <Skill label="Next.js" percent={80} />
          </div>
        </section>

        {/* Resume Section */}
        <section id="resume" className="space-y-4">
          <h2 className="text-3xl font-bold">Resume</h2>
          <p className="text-gray-700">Add resume details here.</p>
        </section>

        {/* Projects Section */}
        <section id="portfolio">
          <h2 className="text-3xl font-bold mb-6">Projects</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <ProjectCard title="Project Title" desc="Short project description" />
            <ProjectCard title="Project Title" desc="Short project description" />
            <ProjectCard title="Project Title" desc="Short project description" />
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="space-y-4">
          <h2 className="text-3xl font-bold">Contact</h2>
          <p>Email: you@example.com</p>
          <p>Location: Your City</p>
        </section>
      </main>
    </div>
  );
}

function Skill({ label, percent }) {
  return (
    <div>
      <div className="flex justify-between mb-1 font-semibold">
        <span>{label}</span>
        <span>{percent}%</span>
      </div>
      <div className="w-full h-3 bg-gray-300 rounded-full">
        <div
          className="h-3 bg-blue-600 rounded-full"
          style={{ width: `${percent}%` }}
        ></div>
      </div>
    </div>
  );
}

function ProjectCard({ title, desc }) {
  return (
    <div className="p-4 bg-white shadow rounded-xl">
      <h3 className="text-xl font-bold mb-2">{title}</h3>
      <p className="text-gray-600 text-sm">{desc}</p>
    </div>
  );
}
