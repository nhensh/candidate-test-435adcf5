export const StatsSummary = () => {
  return (
    <div
      className="grid grid-cols-4 gap-4 mb-8"
      role="region"
      aria-label="Statistics summary"
    >
      <div className="backdrop-blur-md bg-white/30 rounded-2xl p-6 shadow-lg border border-white/40 hover:bg-white/40 transition-all duration-200">
        <p className="text-sm text-gray-700 mb-3 font-medium">Open Contracts</p>
        <p className="text-3xl font-bold text-gray-900">3</p>
      </div>
      <div className="backdrop-blur-md bg-white/30 rounded-2xl p-6 shadow-lg border border-white/40 hover:bg-white/40 transition-all duration-200">
        <p className="text-sm text-gray-700 mb-3 font-medium">
          Pending Invoices
        </p>
        <p className="text-3xl font-bold text-gray-900">2</p>
      </div>
      <div className="backdrop-blur-md bg-white/30 rounded-2xl p-6 shadow-lg border border-white/40 hover:bg-white/40 transition-all duration-200">
        <p className="text-sm text-gray-700 mb-3 font-medium">Job Matches</p>
        <p className="text-3xl font-bold text-gray-900">12</p>
      </div>
      <div className="backdrop-blur-md bg-white/30 rounded-2xl p-6 shadow-lg border border-white/40 hover:bg-white/40 transition-all duration-200">
        <p className="text-sm text-gray-700 mb-3 font-medium">
          Available Balance
        </p>
        <p className="text-3xl font-bold text-emerald-600">$4,250</p>
      </div>
    </div>
  );
};
