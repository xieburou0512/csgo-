import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="relative z-50 flex  flex-col items-center justify-center overflow-hidden  text-center text-white">
      {/* Decorative blurry glows */}
      <div className="pointer-events-none absolute -left-16 -top-16 h-64 w-64 rounded-full bg-orange-500/10 blur-3xl"></div>
      <div className="pointer-events-none absolute -bottom-16 -right-16 h-64 w-64 rounded-full bg-yellow-500/10 blur-3xl"></div>

      <h1 className="-rotate-12 transform font-mono text-9xl font-black text-orange-500 [text-shadow:0_0_15px_rgba(249,115,22,0.5)]">
        404
      </h1>
      <p className="mt-4 font-semibold text-2xl text-slate-200">
        系统故障 // AREA NOT FOUND
      </p>
      <p className="mt-2 text-slate-400">
        警告：您已进入未授权区域。
      </p>
      <Link
        href="/"
        className="mt-8 inline-block border-2 border-yellow-400 bg-yellow-400/20 px-6 py-3 font-mono font-bold text-yellow-400 no-underline transition-all hover:bg-yellow-400 hover:text-slate-900"
      >
        == 返回安全区域 ==
      </Link>
    </div>
  );
}
