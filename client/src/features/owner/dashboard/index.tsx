import { type FC } from "react";
import { useOwnerDashboard } from "../hooks/useOwner";
import OwnerDashboardView from "./components/OwnerDashboardView";

const OwnerDashboard: FC = () => {
  const { data: ownerDashboardData, isLoading: isOwnerDashboardDataLoading } =
    useOwnerDashboard();

  return (
    <div className="space-y-6 w-full">
      {/* Top Header & Sub-Tab Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
            <span>Owner Portal</span>
            <span>/</span>
            <span className="text-purple-400 font-semibold">
              {ownerDashboardData?.orgName || "Workspace"}
            </span>
          </div>
          <h1 className="text-xl font-bold tracking-tight text-white mt-1">
            Workforce Governance
          </h1>
        </div>
      </div>

      <OwnerDashboardView
        data={ownerDashboardData}
        onViewRoster={() => {}}
        isOwnerDashboardDataLoading={isOwnerDashboardDataLoading}
      />
    </div>
  );
};

export default OwnerDashboard;
