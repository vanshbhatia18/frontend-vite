import { Outlet } from "react-router-dom";
import lottieAnimation from "../../assets/animations/lottieAnimation.json"
import Lottie from "lottie-react";
function AuthLayout() {
  return (
    <div className="flex min-h-screen w-full bg-[radial-gradient(circle_at_top_left,_rgba(37,99,235,0.16),_transparent_35%),linear-gradient(135deg,#f8fafc_0%,#eef2ff_48%,#ffffff_100%)]">
      <div className="relative hidden w-1/2 overflow-hidden bg-slate-950 px-12 lg:flex lg:flex-col lg:items-center lg:justify-center">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(59,130,246,0.35),transparent_30%),radial-gradient(circle_at_80%_70%,rgba(236,72,153,0.24),transparent_28%)]" />
        <div className="relative z-10 flex max-w-xl flex-col items-center text-center text-white">
          <Lottie
            animationData={lottieAnimation}
            loop={true}
            className="h-96 w-96 drop-shadow-2xl"
          />
          <div className="space-y-4">
            <span className="rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-semibold text-blue-100 backdrop-blur">
              Premium shopping experience
            </span>
            <h1 className="text-5xl font-black tracking-tight">
              Welcome to Shop Now
            </h1>
            <p className="text-base text-slate-300">
              Discover curated collections, secure checkout, and a cleaner way
              to shop your favorite brands.
            </p>
          </div>
        </div>
      </div>
      <div className="flex flex-1 items-center justify-center px-4 py-12 sm:px-6 lg:px-8">
        <div className="w-full max-w-md rounded-[2rem] border border-white/70 bg-white/90 p-8 shadow-2xl shadow-slate-200/70 backdrop-blur">
          <Outlet />
        </div>
      </div>
    </div>
  );
}

export default AuthLayout;
