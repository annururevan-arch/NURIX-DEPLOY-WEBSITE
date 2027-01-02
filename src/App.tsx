import { useRef, useState } from "react";

type DeployMode = "global" | "private";

export default function App() {
  const [file, setFile] = useState<File | null>(null);
  const [error, setError] = useState("");
  const [dragging, setDragging] = useState(false);
  const [deployMode, setDeployMode] = useState<DeployMode>("global");

  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = (selected: File | undefined) => {
    if (!selected) return;

    const validExtension = /\.(zip|html)$/i.test(selected.name);

    if (!validExtension) {
      setError("Only ZIP and HTML files are supported.");
      setFile(null);
      return;
    }

    if (selected.size > 25 * 1024 * 1024) {
      setError("File size must not exceed 25 MB.");
      setFile(null);
      return;
    }

    setError("");
    setFile(selected);
  };

  return (
    <main className="min-h-screen bg-[#eaf2f0] p-4 text-slate-900 md:p-8">
      <div className="mx-auto flex min-h-[calc(100vh-64px)] max-w-6xl flex-col overflow-hidden rounded-[28px] bg-white shadow-2xl md:grid md:grid-cols-2">

        {/* LEFT PANEL */}
        <section className="relative flex flex-col justify-between overflow-hidden bg-[#063d3b] p-7 text-white md:p-10">
          <video
            className="absolute inset-0 z-0 h-full w-full object-cover"
            src="/waterfall.mp4"
            autoPlay
            muted
            loop
            playsInline
          />

          <div className="absolute inset-0 z-0 bg-[#003b3b]/50" />

          <div className="relative z-10">
            <h1 className="text-3xl font-extrabold tracking-tight">
              NURIX<span className="text-[#a7fff0]">.</span>
            </h1>
            <p className="mt-2 text-xs tracking-[0.25em] text-teal-100">
              DEPLOY WEBSITE PLATFORM
            </p>
          </div>

          <div className="relative z-10 my-12">
            <div className="mb-7 flex h-20 w-20 items-center justify-center overflow-hidden rounded-3xl border border-white/30 bg-white/10 backdrop-blur">
              <img
                src="/logo-nurix.png"
                alt="Logo NURIX"
                className="h-full w-full object-contain"
              />
            </div>

            <p className="mb-4 text-sm font-semibold tracking-[0.25em] text-teal-100">
              BUILD. UPLOAD. DEPLOY.
            </p>

            <h2 className="max-w-lg text-4xl font-bold leading-tight md:text-5xl">
              Your website,
              <span className="text-[#a7fff0]"> everywhere.</span>
            </h2>

            <p className="mt-5 max-w-md leading-7 text-teal-50/80">
              A simple place to prepare and publish your website projects.
              Bring your ideas to the world with NURIX.
            </p>
          </div>

          <div className="relative z-10 text-xs text-teal-100/70">
            © 2027 NURIX DEPLOY WEBSITE
          </div>
        </section>

        {/* RIGHT PANEL */}
        <section className="flex flex-col justify-center bg-white p-7 md:p-10 lg:p-14">
          <div className="mb-8">
            <p className="text-sm font-semibold tracking-widest text-[#079b8e]">
              GET STARTED
            </p>

            <h2 className="mt-3 text-3xl font-bold text-slate-800">
              Deploy your website
            </h2>

            <p className="mt-3 leading-7 text-slate-500">
              Choose your deployment access and upload your website.
            </p>
          </div>

          {/* DEPLOYMENT MODE */}
          <div className="mb-7">
            <h3 className="mb-3 text-sm font-bold text-slate-700">
              Choose deployment type
            </h3>

            <div className="grid grid-cols-2 gap-3">
              {/* GLOBAL */}
              <button
                type="button"
                onClick={() => setDeployMode("global")}
                className={`rounded-2xl border-2 p-4 text-left transition ${
                  deployMode === "global"
                    ? "border-[#079b8e] bg-[#eafaf6]"
                    : "border-slate-200 bg-white hover:border-teal-200"
                }`}
              >
                <div className="h-2" />

                <p className="mt-2 font-bold text-slate-800">
                  Deploy Global
                </p>

                <p className="mt-1 text-xs leading-5 text-slate-500">
                  Public website
                </p>

                <span
                  className={`mt-3 inline-block rounded-full px-2 py-1 text-[10px] font-bold ${
                    deployMode === "global"
                      ? "bg-[#079b8e] text-white"
                      : "bg-slate-100 text-slate-500"
                  }`}
                >
                  {deployMode === "global" ? "SELECTED" : "PUBLIC"}
                </span>
              </button>

              {/* PRIVATE */}
              <button
                type="button"
                onClick={() => setDeployMode("private")}
                className={`rounded-2xl border-2 p-4 text-left transition ${
                  deployMode === "private"
                    ? "border-[#079b8e] bg-[#eafaf6]"
                    : "border-slate-200 bg-white hover:border-teal-200"
                }`}
              >
                <div className="h-2" />

                <p className="mt-2 font-bold text-slate-800">
                  Deploy Private
                </p>

                <p className="mt-1 text-xs leading-5 text-slate-500">
                  Restricted access
                </p>

                <span
                  className={`mt-3 inline-block rounded-full px-2 py-1 text-[10px] font-bold ${
                    deployMode === "private"
                      ? "bg-[#079b8e] text-white"
                      : "bg-slate-100 text-slate-500"
                  }`}
                >
                  {deployMode === "private" ? "SELECTED" : "PRIVATE"}
                </span>
              </button>
            </div>

            <p className="mt-3 text-xs leading-5 text-slate-400">
              {deployMode === "global"
                ? "Your website will be intended for public access."
                : "Your website will require access protection before it can be published privately."}
            </p>
          </div>

          {/* UPLOAD AREA */}
          <div
            onDragOver={(event) => {
              event.preventDefault();
              setDragging(true);
            }}
            onDragLeave={() => setDragging(false)}
            onDrop={(event) => {
              event.preventDefault();
              setDragging(false);
              handleFile(event.dataTransfer.files[0]);
            }}
            className={`rounded-3xl border-2 border-dashed p-6 text-center transition ${
              dragging
                ? "border-[#079b8e] bg-[#e2f8f2]"
                : "border-teal-200 bg-[#f5fbf9]"
            }`}
          >
            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#d9f5ef] text-4xl text-[#078f82]">
              ↑
            </div>

            <h3 className="text-lg font-bold text-slate-800">
              Upload your website
            </h3>

            <p className="mt-2 text-sm text-slate-500">
              Drag and drop your file here or browse.
            </p>

            <div className="mt-5 flex justify-center gap-3 text-xs font-semibold">
              <span className="rounded-lg bg-white px-4 py-2 text-[#078f82]">
                ZIP
              </span>

              <span className="rounded-lg bg-white px-4 py-2 text-[#078f82]">
                HTML
              </span>
            </div>

            <input
              ref={inputRef}
              type="file"
              accept=".zip,.html,application/zip,text/html"
              className="hidden"
              onChange={(event) =>
                handleFile(event.target.files?.[0])
              }
            />

            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              className="mt-6 rounded-xl bg-[#079b8e] px-7 py-3 font-semibold text-white transition hover:bg-[#067e74]"
            >
              Choose File
            </button>

            {file && (
              <div className="mt-5 break-all rounded-xl bg-white p-3 text-sm text-[#078f82]">
                Selected: {file.name}

                <p className="mt-1 text-xs text-slate-400">
                  {(file.size / 1024 / 1024).toFixed(2)} MB
                </p>
              </div>
            )}

            {error && (
              <p className="mt-4 text-sm text-red-600">
                {error}
              </p>
            )}
          </div>

          {/* DEPLOYMENT INFORMATION */}
          <div className="mt-7 rounded-xl bg-[#f1f8f6] p-4">
            <p className="text-sm font-semibold text-slate-700">
              Deployment information
            </p>

            <p className="mt-2 text-xs leading-5 text-slate-500">
              Selected mode:{" "}
              <strong>
                {deployMode === "global"
                  ? "Global / Public"
                  : "Private"}
              </strong>

              <br />

              File selection is available. Deployment and private access
              protection will be connected in the next development stage.
            </p>
          </div>

          <p className="mt-8 text-center text-xs text-slate-400">
            Simple deployment starts with NURIX.
          </p>
        </section>
      </div>
    </main>
  );
}
