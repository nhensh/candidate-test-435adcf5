import { useSelector, useDispatch } from "react-redux";
import { NavRootState, NavDispatch } from "../store";
import { updateWorkStatus } from "../store/userSlice";
import { WorkStatus } from "../../shared/types";
import { useState, useEffect, useRef, useCallback, useMemo } from "react";

export const UserAvatar = () => {
  const { profile } = useSelector((state: NavRootState) => state.user);
  const dispatch = useDispatch<NavDispatch>();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [focusedIndex, setFocusedIndex] = useState(-1);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const optionRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const statusOptions = useMemo<
    Array<{
      value: WorkStatus;
      label: string;
      icon: string;
      color: string;
    }>
  >(
    () => [
      {
        value: "looking",
        label: "Actively Looking",
        icon: "🔍",
        color: "text-green-600",
      },
      {
        value: "passive",
        label: "Passively Open",
        icon: "👀",
        color: "text-blue-600",
      },
      {
        value: "not_looking",
        label: "Not Available",
        icon: "🚫",
        color: "text-gray-600",
      },
    ],
    [],
  );

  const currentStatus = statusOptions.find(
    (option) => option.value === profile.workStatus,
  );

  const handleStatusChange = useCallback(
    (status: WorkStatus) => {
      dispatch(updateWorkStatus(status));
      setDropdownOpen(false);
      setFocusedIndex(-1);
      triggerRef.current?.focus();
    },
    [dispatch],
  );

  const handleKeyDown = useCallback(
    (event: React.KeyboardEvent) => {
      if (!dropdownOpen) {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          setDropdownOpen(true);
          setFocusedIndex(0);
        }
        return;
      }

      switch (event.key) {
        case "Escape":
          event.preventDefault();
          setDropdownOpen(false);
          setFocusedIndex(-1);
          triggerRef.current?.focus();
          break;
        case "ArrowDown":
          event.preventDefault();
          setFocusedIndex((previous) =>
            Math.min(previous + 1, statusOptions.length - 1),
          );
          break;
        case "ArrowUp":
          event.preventDefault();
          setFocusedIndex((previous) => Math.max(previous - 1, 0));
          break;
        case "Enter":
        case " ":
          event.preventDefault();
          if (focusedIndex >= 0 && focusedIndex < statusOptions.length) {
            handleStatusChange(statusOptions[focusedIndex].value);
          }
          break;
        case "Tab":
          setDropdownOpen(false);
          setFocusedIndex(-1);
          break;
      }
    },
    [dropdownOpen, focusedIndex, statusOptions, handleStatusChange],
  );

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setDropdownOpen(false);
        setFocusedIndex(-1);
      }
    };

    if (dropdownOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [dropdownOpen]);

  useEffect(() => {
    if (dropdownOpen && focusedIndex >= 0 && optionRefs.current[focusedIndex]) {
      optionRefs.current[focusedIndex]?.focus();
    }
  }, [dropdownOpen, focusedIndex]);

  return (
    <div data-testid="user-avatar" className="relative" ref={dropdownRef}>
      <button
        ref={triggerRef}
        data-testid="avatar-trigger"
        type="button"
        aria-haspopup="true"
        aria-expanded={dropdownOpen}
        className="flex items-center gap-3 w-full cursor-pointer bg-white/60 hover:bg-white/80 rounded-xl p-3 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2"
        onClick={() => setDropdownOpen(!dropdownOpen)}
        onKeyDown={handleKeyDown}
      >
        <img
          src={profile.avatar}
          alt={profile.name}
          className="w-10 h-10 rounded-full ring-2 ring-white/50 shadow-lg"
        />
        <div className="flex flex-col">
          <span className="font-medium text-sm text-gray-900">
            {profile.name}
          </span>
          <div data-testid="current-status" className="flex items-center gap-1">
            <span className="text-xs">{currentStatus?.icon}</span>
            <span className="text-xs text-gray-700">
              {currentStatus?.label}
            </span>
          </div>
        </div>
        <svg
          data-testid="chevron"
          className={`w-4 h-4 text-gray-600 transition-transform duration-200 ${dropdownOpen ? "" : "rotate-180"}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </button>

      {dropdownOpen && (
        <div
          data-testid="avatar-dropdown"
          role="dialog"
          aria-label="Update work status"
          aria-modal="true"
          className="absolute bottom-full mb-2 left-0 right-0 backdrop-blur-xl bg-white/90 shadow-lg rounded-xl p-3 z-50 border border-white/50"
          onKeyDown={handleKeyDown}
        >
          <p
            id="dropdown-title"
            className="text-xs font-semibold text-gray-700 mb-2 px-1"
          >
            Update Status
          </p>

          <div
            className="space-y-1"
            role="radiogroup"
            aria-labelledby="dropdown-title"
          >
            {statusOptions.map((option, index) => (
              <button
                key={option.value}
                ref={(element) => {
                  optionRefs.current[index] = element;
                }}
                role="radio"
                aria-checked={profile.workStatus === option.value}
                tabIndex={focusedIndex === index ? 0 : -1}
                onClick={() => handleStatusChange(option.value)}
                className={`w-full text-left px-2 py-2 rounded-lg transition-all duration-200 flex items-center gap-2 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-inset ${
                  profile.workStatus === option.value
                    ? "bg-purple-100 border border-purple-300"
                    : "hover:bg-gray-100 border border-transparent"
                }`}
              >
                <span className="text-base">{option.icon}</span>
                <span
                  className={`text-sm font-medium flex-1 ${
                    profile.workStatus === option.value
                      ? "text-purple-700"
                      : "text-gray-900"
                  }`}
                >
                  {option.label}
                </span>
                {profile.workStatus === option.value && (
                  <div className="w-4 h-4 rounded-full bg-purple-500 flex items-center justify-center">
                    <svg
                      className="w-2.5 h-2.5 text-white"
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
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
