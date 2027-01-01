import { useState } from "react";

export default function App() {
  const [file, setFile] = useState<File | null>(null);

  return (
    <main className="min-h-screen bg-[#07111f] text-white">
      <nav className="flex items-center justify-between px-6 py-5 md:px-16">
        <h1 className="text-2xl font-bold tracking-wider">
          NURIX<span className="text-cyan-400">.</span>
        </h1>

        <div className="hidden gap-8 text-sm text-gray-300 md:flex">
          <a href="#features">Features</a>
          <a href="#how">How it works</a>
          <a href="#start">Get started</a>
        </div>
      </nav>

      <section className="px-6 pb-20 pt-20 text-center md:px-16">
        <p className="mb-5 text-sm font-semibold tracking-[0.3em] text-cyan-400">
          BUILD. UPLOAD. DEPLOY.
        </p>

        <h2 className="mx-auto max-w-4xl text-4xl font-bold leading-tight md:text-7xl">
          Your website,
          <span className="text-cyan-400"> ready for the world.</span>
        </h2>

        <p className="mx-auto mt-6 max-w-xl text-gray-400">
          Upload your website project and prepare it for deployment
          through one simple platform.
        </p>

        <a
          href="#start"
          className="mt-9 inline-block rounded-xl bg-cyan-400 px-8 py-3 font-bold text-[#07111f] transition hover:bg-cyan-300"
        >
          Get Started
        </a>
      </section>

      <section id="start" className="mx-auto max-w-3xl px-6 pb-20">
        <div className="rounded-3xl border border-cyan-900 bg-[#101e30] p-7 text-center md:p-12">
          <div className="mb-5 text-5xl">⇧</div>

          <h3 className="text-2xl font-bold">Upload your website</h3>

          <p className="mt-3 text-sm text-gray-400">
            Select a ZIP file containing your website files.
          </p>

          <label className="mt-8 inline-block cursor-pointer rounded-xl bg-cyan-400 px-7 py-3 font-bold text-[#07111f] hover:bg-cyan-300">
            Choose ZIP file
            <input
              type="file"
              accept=".zip,application/zip"
              className="hidden"
              onChange={(event) =>
                setFile(event.target.files?.[0] ?? null)
              }
            />
          </label>

          {file && (
            <p className="mt-5 break-all text-sm text-cyan-300">
              Selected: {file.name}
            </p>
          )}

          <p className="mt-5 text-xs text-gray-500">
            Deployment service is not connected yet.
          </p>
        </div>
      </section>

      <section id="features" className="px-6 py-16 md:px-16">
        <h3 className="text-center text-3xl font-bold">Platform Features</h3>

        <div className="mx-auto mt-10 grid max-w-5xl gap-5 md:grid-cols-3">
          {[
            ["ZIP Upload", "Prepare your website from a ZIP archive."],
            ["Project Management", "Keep your website projects organized."],
            ["Deployment Overview", "A central place for deployment information."],
          ].map(([title, description]) => (
            <div
              key={title}
              className="rounded-2xl border border-slate-700 bg-[#101e30] p-7"
            >
              <h4 className="text-lg font-bold text-cyan-400">{title}</h4>
              <p className="mt-3 text-sm leading-6 text-gray-400">
                {description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section id="how" className="px-6 py-16 text-center">
        <h3 className="text-3xl font-bold">How It Works</h3>
        <p className="mt-5 text-gray-400">
          01. Prepare your website → 02. Upload ZIP → 03. Publish
        </p>
      </section>

      <footer className="border-t border-slate-800 px-6 py-8 text-center text-sm text-gray-500">
        © 2027 NURIX DEPLOY WEBSITE. All rights reserved.
      </footer>
    </main>
  );
}
