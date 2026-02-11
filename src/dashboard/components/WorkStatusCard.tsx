import { useSelector, useDispatch } from "react-redux";
import { DashboardRootState, DashboardDispatch } from "../store";
import { updateWorkStatus } from "../store/userSlice";
import { WorkStatus } from "../../shared/types";
import { useId } from "react";
export const WorkStatusCard = ({ className = "" }: { className?: string }) => {
  const { profile } = useSelector((state: DashboardRootState) => state.user);
  const dispatch = useDispatch<DashboardDispatch>();
  const labelId = useId();

  const statusOptions: Array<{
    value: WorkStatus;
    label: string;
    description: string;
    color: string;
    bgColor: string;
    icon: string;
  }> = [
    {
      value: "looking",
      label: "Actively Looking",
      description: "I'm available and seeking new opportunities",
      color: "text-green-700",
      bgColor: "bg-green-50",
      icon: "🔍",
    },
    {
      value: "passive",
      label: "Passively Open",
      description: "Open to opportunities but not actively searching",
      color: "text-blue-700",
      bgColor: "bg-blue-50",
      icon: "👀",
    },
    {
      value: "not_looking",
      label: "Not Available",
      description: "Currently not looking for new work",
      color: "text-gray-700",
      bgColor: "bg-gray-50",
      icon: "🚫",
    },
  ];

  const currentStatus = statusOptions.find(
    (option) => option.value === profile.workStatus,
  );

  const handleStatusChange = (status: WorkStatus) => {
    dispatch(updateWorkStatus(status));
  };

  return (
    <div
      data-testid="work-status-card"
      className={`backdrop-blur-xl bg-white/80 rounded-2xl shadow-2xl border border-white/50 p-6 h-full ${className}`}
    >
      <div className="flex items-center justify-between mb-6">
        <p id={labelId} className="text-lg font-bold text-gray-800">
          Work Availability
        </p>
        <div
          data-testid="status-badge"
          className={`px-3 py-1.5 rounded-full text-sm font-semibold backdrop-blur-sm ${currentStatus?.bgColor} ${currentStatus?.color} shadow-sm`}
        >
          {currentStatus?.icon} {currentStatus?.label}
        </div>
      </div>

      <div className="space-y-3">
        <p className="text-sm text-gray-700 mb-4">
          Update your availability for new opportunities:
        </p>

        <div role="radiogroup" aria-labelledby={labelId} className="space-y-2">
          {statusOptions.map((option) => (
            <button
              key={option.value}
              role="radio"
              aria-checked={profile.workStatus === option.value}
              onClick={() => handleStatusChange(option.value)}
              className={`w-full text-left p-4 rounded-xl border-2 transition-all duration-200 group focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 ${
                profile.workStatus === option.value
                  ? "border-purple-400 bg-purple-50/80 shadow-md"
                  : "border-gray-200/80 hover:border-purple-300 hover:bg-purple-50/50 hover:shadow-sm"
              }`}
            >
              <div className="flex items-start gap-3">
                <span data-testid="status-icon" className="text-2xl">
                  {option.icon}
                </span>
                <div className="flex-1">
                  <div
                    data-testid="status-label"
                    className="font-semibold text-gray-800 group-hover:text-purple-700"
                  >
                    {option.label}
                  </div>
                  <div
                    data-testid="status-description"
                    className="text-sm text-gray-600 mt-1 leading-relaxed"
                  >
                    {option.description}
                  </div>
                </div>
                {profile.workStatus === option.value && (
                  <div
                    data-testid="checkmark"
                    className="w-5 h-5 rounded-full bg-purple-500 flex items-center justify-center shadow-sm"
                  >
                    <svg
                      className="w-3 h-3 text-white"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                )}
              </div>
            </button>
          ))}
        </div>

        <div className="mt-6 p-4 bg-purple-50/60 rounded-xl border border-purple-100">
          <div className="flex items-center gap-2 text-sm text-purple-700">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path
                fillRule="evenodd"
                d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                clipRule="evenodd"
              />
            </svg>
            <span>Your status is updated instantly across all components</span>
          </div>
        </div>
      </div>
    </div>
  );
};
