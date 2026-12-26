import { type FC } from "react";
import { useNavigate } from "react-router-dom";
import { APP_ROUTE_NAMES } from "@/constants/appConstant";
import OperationsStatCardContainer from "./components/OperationsStatCardContainer";
import PlanwiseTenatsContainer from "./components/PlanwiseTenatsContainer";
import RecentTenantsContainer from "./components/RecentTenantsContainer";
import { useAdminDashboard, type AdminDashboardData } from "../hooks/useAdmin";

const AdminDashboard: FC = () => {
  const navigate = useNavigate();

  const redirectToOrganizationsPage = () => {
    navigate(`/${APP_ROUTE_NAMES.ORGANIZATIONS}`);
  };

  const {
    data: adminDashboardData = {} as AdminDashboardData,
    isLoading: isAdminDashboardDataLoading,
  } = useAdminDashboard();
  console.log({ adminDashboardData });

  return (
    <div className="space-y-6 w-full">
      {/* Header Info & Sub-Tab Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
            <span className="text-rose-400 font-semibold">Super-Admin</span>
            <span>/</span>
            <span className="text-slate-300">System Governance</span>
          </div>
          <h1 className="text-xl font-bold tracking-tight text-white mt-1">
            Multi-Tenant Administration
          </h1>
        </div>
      </div>
      <div className="space-y-6 w-full select-none">
        {/* Platform Operations Stat Cards */}
        <OperationsStatCardContainer
          isLoading={isAdminDashboardDataLoading}
          totalAccounts={adminDashboardData.totalUsers}
          totalOrgs={adminDashboardData.totalOrganizations}
          totalProjects={adminDashboardData.totalProjects}
        />

        {/* Two Column Grid: Plan Distribution & Recent Onboardings */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
          {/* Left: Tenancy Plan Breakdown */}
          <PlanwiseTenatsContainer />

          {/* Right: Recent Tenant Onboardings */}
          <RecentTenantsContainer
            isLoading={isAdminDashboardDataLoading}
            recentOrgs={adminDashboardData.recentOrgs}
            onViewAllOrgs={redirectToOrganizationsPage}
          />
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;