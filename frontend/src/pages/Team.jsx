import React from "react";
import { motion } from "framer-motion";
import { Linkedin, Twitter, Github, Users, Sparkles, MessageCircle } from "lucide-react";

const teamMembers = [
  {
    name: "Priya Sharma",
    role: "Visionary & Product Lead",
    description: "Orchestrating the perfect harmony between literature and digital innovation. Priya ensures every feature tells a story.",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=400"
  },
  {
    name: "Arjun Patel",
    role: "Architect & Lead Developer",
    description: "The mastermind behind our seamless MERN architecture. Arjun turns complex data into elegant, fluid user experiences.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400"
  },
  {
    name: "Riya Desai",
    role: "Growth & Curation Strategy",
    description: "With an eye for masterpieces, Riya connects our readers with the world's most impactful and transformative literature.",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=400"
  },
];

export default function Team() {
  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen bg-[#1a0405] py-12 lg:py-24 relative overflow-hidden"
    >
      <div className="galaxy-bg" />
      <div className="max-w-7xl mx-auto px-6 relative z-10">

        {/* Header Section */}
        <div className="mb-20 space-y-6 text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 rounded-2xl bg-[#37090B]/40 border border-[#F2F2D8]/10 px-4 py-2 text-xs font-black uppercase tracking-widest text-[#F2F2D8]">
            <Users size={14} />
            Our Collective
          </div>
          <h1 className="text-6xl font-black text-[#F2F2D8] tracking-tight leading-tight neon-glow-primary">
            The Minds Behind the <span className="neon-glow-secondary bg-gradient-to-r from-[#FF4ECD] via-[#FFD700] to-[#00E5FF] bg-clip-text text-transparent animate-pulse-slow">Experience</span>.
          </h1>
          <p className="text-xl text-[#F2F2D8]/40 font-medium leading-relaxed">
            A diverse group of bibliophiles, engineers, and designers dedicated to creating the world's most inspiring bookstore.
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid gap-8 md:grid-cols-3">
          {teamMembers.map((member, idx) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="group cosmic-card p-4"
            >
              <div className="relative aspect-square overflow-hidden rounded-[40px] mb-8">
                <img
                  src={member.image}
                  alt={member.name}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#37090B]/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-3 translate-y-12 group-hover:translate-y-0 transition-transform duration-500">
                  {[Twitter, Linkedin, Github].map((Icon, i) => (
                    <button key={i} className="h-10 w-10 rounded-xl bg-[#F2F2D8]/10 backdrop-blur-md text-[#F2F2D8] border border-[#F2F2D8]/20 hover:bg-[#F2F2D8] hover:text-[#37090B] transition-all">
                      <Icon size={18} />
                    </button>
                  ))}
                </div>
              </div>

              <div className="px-4 pb-6 space-y-3">
                <div>
                  <h3 className="text-2xl font-black text-[#F2F2D8] leading-none">{member.name}</h3>
                  <p className="text-sm font-bold text-[#F2F2D8]/60 mt-2 uppercase tracking-widest">{member.role}</p>
                </div>
                <p className="text-[#F2F2D8]/40 font-medium leading-relaxed">
                  {member.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Culture Section */}
        <div className="mt-32 cosmic-card p-12 lg:p-20 flex flex-col lg:flex-row items-center gap-16 overflow-hidden relative">
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#37090B]/20 rounded-full blur-[100px] -z-10" />

          <div className="lg:w-1/2 space-y-8">
            <div className="inline-flex items-center gap-2 rounded-2xl bg-[#37090B]/40 border border-[#F2F2D8]/10 px-4 py-2 text-xs font-black uppercase tracking-widest text-[#F2F2D8]">
              <Sparkles size={14} />
              Join the Movement
            </div>
            <h2 className="text-4xl lg:text-5xl font-black text-[#F2F2D8] tracking-tight leading-tight neon-glow-primary">
              We're always looking for <span className="neon-glow-secondary bg-gradient-to-r from-[#FF4ECD] via-[#FFD700] to-[#00E5FF] bg-clip-text text-transparent animate-pulse-slow">exceptional</span> talent.
            </h2>
            <p className="text-lg text-[#F2F2D8]/40 font-medium leading-relaxed">
              If you're passionate about books and technology, we'd love to hear from you. We offer a remote-first culture built on autonomy, creativity, and impact.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="btn-primary h-16 px-10 text-base">View Open Positions</button>
              <button className="btn-secondary h-16 px-10 text-base gap-2 hover:bg-[#F2F2D8]/10">
                <MessageCircle size={20} />
                Contact HR
              </button>
            </div>
          </div>

          <div className="lg:w-1/2 grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <div className="h-48 rounded-[32px] overflow-hidden shadow-lg">
                <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=400" className="h-full w-full object-cover" alt="" />
              </div>
              <div className="h-64 rounded-[32px] overflow-hidden shadow-lg">
                <img src="https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=400" className="h-full w-full object-cover" alt="" />
              </div>
            </div>
            <div className="space-y-4 pt-8">
              <div className="h-64 rounded-[32px] overflow-hidden shadow-lg">
                <img src="https://images.unsplash.com/photo-1556761175-b413da4baf72?q=80&w=400" className="h-full w-full object-cover" alt="" />
              </div>
              <div className="h-48 rounded-[32px] overflow-hidden shadow-lg">
                <img src="https://images.unsplash.com/photo-1517048676732-d65bc937f952?q=80&w=400" className="h-full w-full object-cover" alt="" />
              </div>
            </div>
          </div>
        </div>

      </div>
    </motion.main>
  );
}
