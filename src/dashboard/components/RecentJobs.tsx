export const RecentJobs = ({ className = "" }: { className?: string }) => {
  const recentJobs = [
    {
      id: 1,
      title: "Senior React Developer",
      company: "TechCorp Inc.",
      rate: "$75/hr",
      postedDate: "2 days ago",
      match: "95%",
    },
    {
      id: 2,
      title: "Frontend Engineer",
      company: "DesignStudio",
      rate: "$65/hr",
      postedDate: "3 days ago",
      match: "87%",
    },
    {
      id: 3,
      title: "UI/UX Developer",
      company: "CreativeAgency",
      rate: "$70/hr",
      postedDate: "1 week ago",
      match: "82%",
    },
  ];

  return (
    <div
      className={`backdrop-blur-xl bg-white/80 rounded-2xl shadow-2xl border border-white/50 p-6 ${className}`}
    >
      <p className="text-lg font-bold text-gray-800 mb-4 pb-3 border-b border-gray-200/50">
        Recent Job Matches
      </p>
      <div className="py-2">
        <ul className="list-none">
          {recentJobs.map((job) => (
            <li
              key={job.id}
              className="flex justify-between py-4 border-b border-gray-200/50 last:border-b-0 hover:bg-purple-50/30 rounded-lg px-2 -mx-2 transition-all duration-200"
            >
              <div>
                <p className="text-base font-semibold text-gray-800 mb-2">
                  {job.title}
                </p>
                <p className="text-gray-600 text-sm mb-2">{job.company}</p>
                <p className="flex text-sm">
                  <span className="text-emerald-600 font-semibold mr-4">
                    {job.rate}
                  </span>
                  <span className="text-gray-500">{job.postedDate}</span>
                </p>
              </div>
              <div className="flex flex-col items-center justify-center">
                <span className="text-xs text-gray-500 mb-1">Match</span>
                <span className="text-sm font-bold text-purple-600 bg-purple-100/80 px-2 py-0.5 rounded-full">
                  {job.match}
                </span>
              </div>
            </li>
          ))}
        </ul>
        <button className="w-full bg-purple-600 hover:bg-purple-700 text-white border-none py-3 rounded-xl mt-4 text-sm font-semibold cursor-pointer transition-all duration-200 shadow-lg hover:shadow-xl">
          View All Jobs
        </button>
      </div>
    </div>
  );
};
