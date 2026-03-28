import { useState, useEffect } from "react";
import { useEmployee, useUpdateEmployee } from "../hooks";

export default function EditEmployee({ empId, setEditable, setError }) {
  const { data: employee } = useEmployee(empId);
  const updateEmployeeMutation = useUpdateEmployee();

  const [employeeData, setEmployeeData] = useState(employee || {});

  // Update local state when employee data changes
  useEffect(() => {
    if (employee) {
      setEmployeeData(employee);
    }
  }, [employee]);

  const handleEditEmployee = async (e) => {
    e.preventDefault();
    try {
      await updateEmployeeMutation.mutateAsync({
        empId: employeeData.id,
        employeeData,
      });
      alert("Employee Data Updated. Id: " + employeeData.id);
      setEditable(false);
    } catch (err) {
      setError(
        err.response?.data?.message || err.message || "Failed to update employee",
      );
    }
  };

  return (
    <section className="w-full md:w-1/5">
      <div className="p-2 mb-6 mx-2 bg-amber-200 rounded-2xl text-center">
        <p className="text-xl font-bold">Edit Employee Data</p>
        <form action="" onSubmit={handleEditEmployee}>
          <input
            type="text"
            value={employeeData.employeeName || ""}
            onChange={(e) => {
              setEmployeeData({
                ...employeeData,
                employeeName: e.target.value,
              });
            }}
            name="employeeName"
            className="w-full border border-sky-800 my-2 p-2 rounded-2xl"
            placeholder="Employee Name"
            required
          />{" "}
          <br />
          <input
            type="text"
            value={employeeData.designation || ""}
            onChange={(e) => {
              setEmployeeData({
                ...employeeData,
                designation: e.target.value,
              });
            }}
            name="designation"
            className="w-full border border-sky-800 my-2 p-2 rounded-2xl"
            placeholder="Designation"
            required
          />{" "}
          <br />
          <input
            type="email"
            value={employeeData.email || ""}
            onChange={(e) => {
              setEmployeeData({
                ...employeeData,
                email: e.target.value,
              });
            }}
            name="email"
            className="w-full border border-sky-800 my-2 p-2 rounded-2xl"
            placeholder="email"
            required
          />{" "}
          <br />
          <input
            type="text"
            value={employeeData.passportId || ""}
            onChange={(e) => {
              setEmployeeData({
                ...employeeData,
                passportId: e.target.value,
              });
            }}
            name="passportId"
            className="w-full border border-sky-800 my-2 p-2 rounded-2xl"
            placeholder="Id Number"
            required
          />{" "}
          <br />
          <textarea
            type="text"
            value={employeeData.profileDescription || ""}
            onChange={(e) => {
              setEmployeeData({
                ...employeeData,
                profileDescription: e.target.value,
              });
            }}
            name="profileDescription"
            className="w-full border border-sky-800 my-2 p-2 rounded-2xl"
            placeholder="Description"
            required
          />{" "}
          <br />
          <input
            type="url"
            value={employeeData.profilePicture || ""}
            onChange={(e) => {
              setEmployeeData({
                ...employeeData,
                profilePicture: e.target.value,
              });
            }}
            name="profilePicture"
            className="w-full border border-sky-800 my-2 p-2 rounded-2xl"
            placeholder="Profile Picture url"
            required
          />{" "}
          <br />
          <select
            value={employeeData.employmentStatus || ""}
            onChange={(e) => {
              setEmployeeData({
                ...employeeData,
                employmentStatus: e.target.value,
              });
            }}
            name="employees"
            id="employees"
            className="border border-sky-800 my-2 p-2 rounded-2xl w-full text-sm"
          >
            <option value="">Refreash Filter</option>
            <option value="employed">Employeed 🟢</option>
            <option value="nonPaidLeave">On Non-Pain Leave 🟡</option>
            <option value="paidLeave">On Paid Leave 🔵</option>
            <option value="exEmployee">Ex Employee 🔴</option>
          </select>
          <div className="flex flex-wrap justify-evenly">
            <button
              type="submit"
              disabled={updateEmployeeMutation.isPending}
              className="bg-amber-400 p-1 rounded-lg font-bold hover:bg-white disabled:opacity-50"
            >
              {updateEmployeeMutation.isPending ? "Updating..." : "Submit"}
            </button>
            <button
              type="button"
              onClick={() => setEditable(false)}
              className="bg-red-200 p-1 rounded-lg font-bold hover:bg-white"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
