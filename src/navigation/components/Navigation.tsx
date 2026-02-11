import { Link } from "react-router-dom";
import { UserAvatar } from "./UserAvatar";

// Helper function to dispatch navigation events
const dispatchNavEvent = (path: string) => {
  // Create a custom event that can be listened to by other micro-frontends
  const event = new CustomEvent("navigation-change", {
    detail: { path },
  });
  window.dispatchEvent(event);
};

export const Navigation = () => {
  // Handle link clicks to broadcast navigation changes
  const handleLinkClick = (path: string) => () => {
    // Dispatch the event without preventing default behavior
    dispatchNavEvent(path);
  };

  return (
    <div className="flex flex-col h-full">
      <div className="p-6 border-b border-white/20">
        <h2 className="text-2xl font-bold text-white drop-shadow-sm">
          FreelancerHub
        </h2>
        <p className="text-white/70 text-sm mt-1">Freelance Management</p>
      </div>

      <nav className="flex-1 py-4 px-3">
        <ul className="space-y-1">
          <li className="cursor-pointer transition-all duration-200">
            <Link
              to="/"
              onClick={handleLinkClick("/")}
              className="flex items-center gap-3 px-4 py-3 rounded-xl bg-white/70 backdrop-blur-sm text-gray-900 font-medium shadow-sm border border-white/30"
            >
              <span className="text-lg">📊</span>
              Dashboard
            </Link>
          </li>
          <li className="cursor-pointer transition-all duration-200">
            <Link
              to="/jobs"
              onClick={handleLinkClick("/jobs")}
              className="flex items-center gap-3 px-4 py-3 rounded-xl bg-white/40 text-gray-900 font-medium hover:bg-white/60 hover:backdrop-blur-sm transition-all duration-200"
            >
              <span className="text-lg">💼</span>
              Find Jobs
            </Link>
          </li>
          <li className="cursor-pointer transition-all duration-200">
            <Link
              to="/contracts"
              onClick={handleLinkClick("/contracts")}
              className="flex items-center gap-3 px-4 py-3 rounded-xl bg-white/40 text-gray-900 font-medium hover:bg-white/60 hover:backdrop-blur-sm transition-all duration-200"
            >
              <span className="text-lg">📝</span>
              Contracts
            </Link>
          </li>
          <li className="cursor-pointer transition-all duration-200">
            <Link
              to="/timesheets"
              onClick={handleLinkClick("/timesheets")}
              className="flex items-center gap-3 px-4 py-3 rounded-xl bg-white/40 text-gray-900 font-medium hover:bg-white/60 hover:backdrop-blur-sm transition-all duration-200"
            >
              <span className="text-lg">⏱️</span>
              Timesheets
            </Link>
          </li>
          <li className="cursor-pointer transition-all duration-200">
            <Link
              to="/invoices"
              onClick={handleLinkClick("/invoices")}
              className="flex items-center gap-3 px-4 py-3 rounded-xl bg-white/40 text-gray-900 font-medium hover:bg-white/60 hover:backdrop-blur-sm transition-all duration-200"
            >
              <span className="text-lg">📄</span>
              Invoices
            </Link>
          </li>
          <li className="cursor-pointer transition-all duration-200">
            <Link
              to="/payments"
              onClick={handleLinkClick("/payments")}
              className="flex items-center gap-3 px-4 py-3 rounded-xl bg-white/40 text-gray-900 font-medium hover:bg-white/60 hover:backdrop-blur-sm transition-all duration-200"
            >
              <span className="text-lg">💳</span>
              Payments
            </Link>
          </li>
        </ul>
      </nav>

      <div className="p-4 border-t border-white/20 w-full">
        <UserAvatar />
      </div>
    </div>
  );
};
