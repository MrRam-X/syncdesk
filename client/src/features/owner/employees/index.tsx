import { type FC, useState } from "react";
import {
  UserPlus,
  Search,
  ChevronDown,
} from "lucide-react";
import EmployeeTable from "../components/EmployeeTable";
import AddEmployeeModal from "../components/AddEmployeeModal";
import ConfirmDialog from "@/components/common/ConfirmDialog";
import {
  TableSkeleton,
} from "@/components/feedback/Skeletons";
import {
  useEmployees,
  useOwnerDashboard,
  useOwnerMutations,
  type EmployeeData,
} from "../hooks/useOwner";
import { useNavigate } from "react-router-dom";
import { APP_ROUTE_NAMES } from "@/constants/appConstant";

const Employees: FC = () => {
  const navigate = useNavigate();
  const {
     data: dashboardData,
    //  isLoading: isDashboardLoading 
    } = useOwnerDashboard();
  const { data: employees = [], isLoading: isEmployeesLoading } =
    useEmployees();
  const { addEmployee, isAddingEmployee, toggleStatus, deleteEmployee } =
    useOwnerMutations();

  const [selectedEmployeeId, setSelectedEmployeeId] = useState<string | null>(
    null,
  );
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [employeeToDelete, setEmployeeToDelete] = useState<EmployeeData | null>(
    null,
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [roleFilter, setRoleFilter] = useState("All Roles");

  const filteredEmployees = employees.filter((emp) => {
    const matchesSearch =
      emp.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      emp.email.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesRole =
      roleFilter === "All Roles" || emp.subRole === roleFilter;
    return matchesSearch && matchesRole;
  });

  const handleConfirmDelete = async () => {
    if (employeeToDelete) {
      await deleteEmployee(employeeToDelete.id);
      if (selectedEmployeeId === employeeToDelete.id) {
        setSelectedEmployeeId(null);
      }
      setEmployeeToDelete(null);
    }
  };

  const selectEmployeeHandler = (emp: EmployeeData) => {
    navigate(`/${APP_ROUTE_NAMES.EMPLOYEES}/${emp.id}`)
  }

  return (
    <div className="space-y-6 w-full">
      {/* Top Header & Sub-Tab Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
            <span>Owner Portal</span>
            <span>/</span>
            <span className="text-purple-400 font-semibold">
              {dashboardData?.orgName || "Workspace"}
            </span>
          </div>
          <h1 className="text-xl font-bold tracking-tight text-white mt-1">
            Workforce Governance
          </h1>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setIsAddModalOpen(true)}
            className="flex items-center gap-1.5 h-8 px-3.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold shadow-md shadow-blue-600/20 transition cursor-pointer"
          >
            <UserPlus className="w-4 h-4" />
            <span>Add Employee</span>
          </button>
        </div>
      </div>

        <div className="space-y-4">
          <div className="p-3 bg-slate-900/40 border border-slate-800 rounded-xl flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="relative flex-1 max-w-xs">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by name or email..."
                className="w-full bg-slate-950 border border-slate-800 rounded-lg pl-8 pr-3 py-1.5 text-slate-200 placeholder-slate-500 focus:outline-none focus:border-blue-500 transition text-xs"
              />
            </div>

            <div className="relative">
              <select
                value={roleFilter}
                onChange={(e) => setRoleFilter(e.target.value)}
                className="h-8 bg-slate-950 border border-slate-800 hover:border-slate-700 text-xs font-medium text-slate-200 rounded-lg px-3 pr-8 focus:outline-none focus:border-blue-500 appearance-none cursor-pointer transition"
              >
                <option value="All Roles">All Sub-Roles</option>
                <option value="PROJECT_SUPERVISOR">Project Supervisor</option>
                <option value="COORDINATOR">Coordinator</option>
                <option value="CONTRIBUTOR">Contributor</option>
                <option value="READER">Reader</option>
              </select>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          </div>

          {isEmployeesLoading ? (
            <TableSkeleton rows={5} />
          ) : (
            <EmployeeTable
              employees={filteredEmployees}
              onSelectEmployee={selectEmployeeHandler}
              onToggleStatus={(emp) =>
                toggleStatus({ id: emp.id, isActive: !emp.isActive })
              }
              onDeleteEmployee={(emp) => setEmployeeToDelete(emp)}
            />
          )}
        </div>
      {/* Add Employee Modal */}
      <AddEmployeeModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onAddEmployee={addEmployee}
        isLoading={isAddingEmployee}
      />

      {/* Delete Confirmation Dialog */}
      <ConfirmDialog
        isOpen={!!employeeToDelete}
        onClose={() => setEmployeeToDelete(null)}
        onConfirm={handleConfirmDelete}
        title="Remove Employee"
        message={`Are you sure you want to remove "${employeeToDelete?.fullName}" from your organization? Assigned tasks will be unassigned automatically.`}
        confirmLabel="Remove Employee"
      />
    </div>
  );
};

export default Employees;