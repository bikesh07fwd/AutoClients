import React from "react";
import { Rocket, Brain, FileText, Mail } from "lucide-react";
import { Link } from "react-router-dom";

function LandingPage() {
  return (
    <div className="min-h-screen bg-gray-100 text-gray-900">
      {/* Navbar */}
      <nav className="flex items-center justify-between px-6 py-4 bg-white shadow">
        <h1 className="text-2xl font-bold">AutoClients</h1>
        <div className="space-x-4">
          <button className="text-gray-700 hover:text-black">Home</button>
          <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
            Try it Free
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="px-6 py-20 text-center bg-white">
        <h2 className="text-4xl font-extrabold mb-4">
          Win Clients. Close Deals. Instantly.
        </h2>
        <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
          Auto-generated proposals and cold emails for freelancers, consultants,
          and agencies.
        </p>
        <Link to="/generate-proposal">
          <button className="bg-blue-600 text-white text-lg px-8 py-6 rounded hover:bg-blue-700 flex items-center justify-center gap-2">
            <Rocket size={20} />
            Generate Proposal
          </button>
        </Link>
      </section>

      {/* Features Section */}
      <section className="px-6 py-16 bg-gray-50 grid md:grid-cols-3 gap-6">
        {[
          {
            icon: <Brain size={32} />,
            title: "Personalized AI",
            desc: "Crafted to match your tone, service, and client type.",
          },
          {
            icon: <FileText size={32} />,
            title: "Proposal PDFs",
            desc: "One-click generation of clean, professional proposals.",
          },
          {
            icon: <Mail size={32} />,
            title: "Cold Email Assistant",
            desc: "Land more clients with high-converting outreach.",
          },
        ].map((f, i) => (
          <div key={i} className="bg-white shadow p-6 rounded-lg">
            <div className="mb-4 text-blue-600">{f.icon}</div>
            <h3 className="text-xl font-semibold mb-2">{f.title}</h3>
            <p className="text-gray-600">{f.desc}</p>
          </div>
        ))}
      </section>

      {/* Footer */}
      <footer className="px-6 py-6 bg-white text-center text-gray-500">
        &copy; {new Date().getFullYear()} AutoClients · Built by Bikesh
      </footer>
    </div>
  );
}

export default LandingPage;
