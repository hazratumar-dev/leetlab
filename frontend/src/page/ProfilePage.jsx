import { useEffect } from "react";
import { Link } from "react-router-dom";
import { Calendar, CheckCircle2, Mail, Shield, User } from "lucide-react";
import { useAuthStore } from "../store/useAuthStore.js";
import { useProblemStore } from "../store/useProblemStore.js";

const ProfilePage = () => {
  const { authUser } = useAuthStore();
  const { problems, getAllProblem } = useProblemStore();

  useEffect(() => {
    getAllProblem();
  }, [getAllProblem]);

  const user = authUser?.data ?? authUser;
  const name = user?.fullName || user?.username || "User";
  // default placeholder wali image ko photo nahi samajhna
  const avatar = user?.avatar?.url?.includes("placehold.co")
    ? null
    : user?.avatar?.url;

  const solved = problems.filter((p) => p.solvedBy?.length > 0);
  const percent = problems.length
    ? Math.round((solved.length / problems.length) * 100)
    : 0;

  const levels = [
    { key: "easy", label: "Easy", color: "text-emerald-400" },
    { key: "medium", label: "Medium", color: "text-amber-400" },
    { key: "hard", label: "Hard", color: "text-rose-400" },
  ];

  const card = "rounded-2xl border border-white/10 bg-neutral-950/60 p-6";

  return (
    <div className="mx-auto w-full max-w-5xl space-y-4 px-4 py-8">
      <div className={`${card} flex flex-col items-center gap-5 sm:flex-row`}>
        <div className="flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 text-3xl font-semibold text-white">
          {avatar ? (
            <img
              src={avatar}
              alt={name}
              className="h-full w-full object-cover"
            />
          ) : (
            name.charAt(0).toUpperCase()
          )}
        </div>

        <div className="min-w-0 space-y-2 text-center sm:text-left">
          <h1 className="truncate text-3xl font-semibold tracking-tight text-white">
            {name}
          </h1>
          <div className="flex flex-wrap justify-center gap-x-5 gap-y-1 text-sm text-neutral-400 sm:justify-start">
            <span className="flex items-center gap-1.5">
              <Mail className="h-4 w-4" /> {user?.email}
            </span>
            <span className="flex items-center gap-1.5 capitalize">
              {user?.role === "admin" ? (
                <Shield className="h-4 w-4" />
              ) : (
                <User className="h-4 w-4" />
              )}
              {user?.role}
            </span>
            {user?.createdAt && (
              <span className="flex items-center gap-1.5">
                <Calendar className="h-4 w-4" />
                Joined{" "}
                {new Date(user.createdAt).toLocaleDateString("en-US", {
                  month: "long",
                  year: "numeric",
                })}
              </span>
            )}
          </div>
        </div>
      </div>

      <div className={card}>
        <div className="mb-3 flex items-end justify-between">
          <h2 className="text-lg font-semibold text-white">Progress</h2>
          <span className="text-sm text-neutral-400">
            {solved.length} / {problems.length} solved
          </span>
        </div>
        <progress
          className="progress progress-primary w-full"
          value={percent}
          max="100"
        />
        <div className="mt-4 grid grid-cols-3 gap-3 text-center">
          {levels.map((level) => (
            <div key={level.key} className="rounded-xl bg-white/5 p-4">
              <p className={`text-sm font-medium ${level.color}`}>
                {level.label}
              </p>
              <p className="mt-1 text-2xl font-semibold text-white">
                {solved.filter((p) => p.difficulty === level.key).length}
                <span className="text-sm text-neutral-500">
                  {" "}
                  / {problems.filter((p) => p.difficulty === level.key).length}
                </span>
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className={card}>
        <h2 className="mb-3 text-lg font-semibold text-white">
          Solved Problems
        </h2>
        {solved.length > 0 ? (
          <ul className="divide-y divide-white/10">
            {solved.map((p) => (
              <li key={p._id}>
                <Link
                  to={`/problems/${p._id}`}
                  className="flex items-center gap-3 py-3 text-neutral-200 hover:text-primary"
                >
                  <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                  <span className="flex-1 truncate">{p.title}</span>
                  <span className="text-xs capitalize text-neutral-500">
                    {p.difficulty}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-sm text-neutral-400">No problems solved yet.</p>
        )}
      </div>
    </div>
  );
};

export default ProfilePage;
