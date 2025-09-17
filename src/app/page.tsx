import MyWebchat from "@/components/mywebchat";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0B0E12] text-white relative">
      {/* Top bar */}
      <header className="w-full border-b border-white/10">
        <div className="mx-auto max-w-6xl px-4 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2 font-semibold">
            <span className="inline-block size-6 rounded-full bg-white" />
            <span className="tracking-tight">Scout</span>
          </div>
        </div>
      </header>

      {/* Simple grid backdrop */}
      <div
        aria-hidden
        className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.06)_1px,transparent_1px)] bg-[size:24px_24px]"
      />

      {/* Hero */}
      <main className="relative z-10">
        <section className="mx-auto max-w-6xl px-4 pt-14 pb-8 grid place-items-center text-center">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl leading-tight">
              <p className="uppercase tracking-wider text-emerald-300/90 bg-emerald-300/10 border border-emerald-300/20 rounded px-2 py-1 mb-4">
                Track companies · Research new ones
              </p>
            </h1>
            <p className="text-3xl text-white/70">
              Log companies you encounter and get quick market snapshots—competitors, funding, and highlights—on demand.
            </p>
          </div>
        </section>
      </main>

      {/* Chat launcher placeholder (bottom-right) */}
      <MyWebchat/>

      {/* Decorative shapes with colors */}
      <div className="absolute left-8 top-40 size-24 rounded-full bg-purple-500/30 border border-purple-500/50" />
      <div className="absolute right-10 top-48 h-24 w-24 rotate-12 bg-sky-500/30 border border-sky-500/50" />
      <div className="absolute left-1/2 bottom-20 -translate-x-1/2 h-20 w-20 rounded-lg bg-pink-500/30 border border-pink-500/50" />
      <div className="absolute left-1/4 top-1/3 h-16 w-16 rounded-full bg-emerald-400/25 border border-emerald-400/40" />
      <div className="absolute right-1/4 top-1/4 h-28 w-28 rounded-lg rotate-6 bg-yellow-400/20 border border-yellow-400/40" />
      <div className="absolute left-12 bottom-28 h-14 w-14 rotate-45 bg-red-400/20 border border-red-400/40" />
      <div className="absolute right-12 bottom-36 h-16 w-16 rounded-full bg-indigo-400/20 border border-indigo-400/40" />
      <div className="absolute left-24 top-24 size-12 rounded-full bg-rose-400/20 border border-rose-400/40" />
      <div className="absolute right-24 top-28 h-10 w-10 rotate-45 bg-teal-400/20 border border-teal-400/40" />
      <div className="absolute left-40 top-56 h-20 w-20 rounded-lg rotate-3 bg-orange-400/20 border border-orange-400/40" />
      <div className="absolute right-40 top-72 size-16 rounded-full bg-violet-400/20 border border-violet-400/40" />
      <div className="absolute left-10 bottom-16 h-12 w-12 rotate-12 bg-lime-400/20 border border-lime-400/40" />
      <div className="absolute right-16 bottom-24 h-14 w-14 rounded-lg -rotate-6 bg-cyan-400/20 border border-cyan-400/40" />
      <div className="absolute left-1/2 top-80 -translate-x-1/2 h-24 w-24 rounded-full bg-fuchsia-400/15 border border-fuchsia-400/40" />
      <div className="absolute left-56 top-32 h-8 w-8 rotate-12 bg-amber-400/25 border border-amber-400/40" />
      <div className="absolute right-56 top-40 h-16 w-16 rounded-lg rotate-45 bg-emerald-400/15 border border-emerald-400/40" />
      <div className="absolute left-32 bottom-40 h-20 w-20 rounded-full bg-sky-400/15 border border-sky-400/40" />
      <div className="absolute right-32 bottom-16 h-12 w-12 rotate-3 bg-red-400/20 border border-red-400/40" />
      <div className="absolute left-72 top-24 h-16 w-16 rounded-lg -rotate-12 bg-indigo-400/15 border border-indigo-400/40" />
      <div className="absolute right-72 top-24 size-10 rounded-full bg-pink-400/20 border border-pink-400/40" />
      <div className="absolute left-20 top-80 h-14 w-14 rotate-6 bg-purple-400/20 border border-purple-400/40" />
      <div className="absolute right-20 top-80 h-14 w-14 rounded-lg rotate-12 bg-yellow-400/20 border border-yellow-400/40" />
      <div className="absolute left-1/3 top-24 h-10 w-10 rounded-full bg-emerald-300/20 border border-emerald-300/40" />
      <div className="absolute right-1/3 top-64 h-12 w-12 rotate-45 bg-sky-300/20 border border-sky-300/40" />
      <div className="absolute left-1/4 bottom-24 h-16 w-16 rounded-lg -rotate-6 bg-rose-300/20 border border-rose-300/40" />
      <div className="absolute right-1/4 bottom-40 h-20 w-20 rounded-full bg-cyan-300/20 border border-cyan-300/40" />
    </div>
  );
}
