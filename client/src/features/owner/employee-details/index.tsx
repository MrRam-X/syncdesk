import type { FC } from "react";
import EmployeeDetails from "../components/EmployeeDetails";
import { useNavigate } from "react-router-dom";

const tempEmployee = {
  id: "1",
  fullName: "John Cena",
  email: "john.cena@smackdown.com",
  subRole: "PROJECT SUPERVISOR",
  isActive: true,
  createdAt: "2026-12-25T23:15:27.007Z",
};

const OwnerEmployeeDetails: FC = () => {
  const navigate = useNavigate();

  const backButtonClickHandler = () => {
    navigate(-1);
  };
  return (
    <EmployeeDetails
      employee={{
        id: tempEmployee.id,
        name: tempEmployee.fullName,
        email: tempEmployee.email,
        role: tempEmployee.subRole,
        roleColor: "bg-blue-500/10 text-blue-400 border-blue-500/20",
        status: tempEmployee.isActive ? "Active" : "Deactivated",
        joined: new Date(tempEmployee.createdAt).toLocaleDateString(),
        projects: ["SYNC"],
        initials: tempEmployee.fullName.slice(0, 2).toUpperCase(),
        bg: "bg-blue-600",
      }}
      onBack={backButtonClickHandler}
    />
  );
};

export default OwnerEmployeeDetails;
