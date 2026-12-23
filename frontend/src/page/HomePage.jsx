import { useEffect } from "react";
import { useProblemStore } from "../store/useProblemStore.js";
import { Loader } from "lucide-react";

import ProblemTable from "../components/problemTable.jsx";

const HomePage = () => {
  const { problems, isProblemsLoading, getAllProblem } = useProblemStore();

  useEffect(() => {
    getAllProblem();
  }, [getAllProblem]);

  // if (isProblemsLoading) {
  //     return (
  //         <div className="flex items-center justify-center h-screen">
  //             <Loader className="size-10 animate-spin" />
  //         </div>
  //     )
  // }

  return (
    <div className="relative isolate flex min-h-screen flex-col items-center px-4 pb-16">
      {/* Background: halka grid aur upar center mein glow */}
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[420px] bg-[linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />
      <div className="pointer-events-none absolute left-1/2 top-0 -z-10 h-64 w-full max-w-xl -translate-x-1/2 rounded-full bg-primary/20 blur-3xl" />

      <header className="flex max-w-4xl flex-col items-center pt-16 pb-4 text-center">
        <span className="mb-5 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-neutral-300">
          Coding interview practice
        </span>

        <h1 className="bg-gradient-to-b from-white to-neutral-400 bg-clip-text pb-2 text-5xl font-bold tracking-tight text-transparent sm:text-7xl">
          Welcome to{" "}
          <span className="bg-gradient-to-r from-indigo-400 via-violet-400 to-fuchsia-400 bg-clip-text text-transparent">
            LeetLab
          </span>
        </h1>

        <p className="max-w-2xl mt-5 text-lg leading-8 text-neutral-300 sm:text-xl">
          A platform inspired by LeetCode that helps you prepare for coding
          interviews and improve your skills by solving coding problems.
        </p>
      </header>

      {problems.length > 0 ? (
        <ProblemTable problems={problems} />
      ) : (
        <p className="mt-10 w-full max-w-5xl rounded-xl border border-dashed border-white/15 bg-white/[0.02] px-4 py-12 text-center text-sm font-medium text-neutral-400">
          No problems found
        </p>
      )}
    </div>
  );
};

export default HomePage;
