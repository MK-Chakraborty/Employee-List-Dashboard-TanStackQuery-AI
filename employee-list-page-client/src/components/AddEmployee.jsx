import { useState } from "react";
import { useCreateEmployee } from "../hooks";

export default function AddEmployee({ setError }) {
  const [employeeData, setEmployeeData] = useState({
    id: crypto.randomUUID(),
    employeeName: "",
    designation: "",
    email: "",
    passportId: "",
    profileDescription: "",
    profilePicture: "",
    employmentStatus: "employed",
    skillSet: [],
  });

  const createEmployeeMutation = useCreateEmployee();

  const handleAddEmployee = async (e) => {
    e.preventDefault();
    try {
      await createEmployeeMutation.mutateAsync(employeeData);

      alert("New Employee Added. Id: " + employeeData.id);

      setEmployeeData({
        id: crypto.randomUUID(),
        employeeName: "",
        designation: "",
        email: "",
        passportId: "",
        profileDescription: "",
        profilePicture: "",
        employmentStatus: "employed",
        skillSet: [],
      });
    } catch (err) {
      setError(
        err.response?.data?.message || err.message || "Failed to add employee",
      );
    }
  };

  return (
    <section className="w-full md:w-1/5">
      <div className="p-2 mb-6 mx-2 bg-sky-300 rounded-2xl text-center">
        <p className="text-xl font-bold">Add New Employee</p>
        <form action="" onSubmit={handleAddEmployee}>
          <input
            type="text"
            value={employeeData.employeeName}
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
            value={employeeData.designation}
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
            value={employeeData.email}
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
            value={employeeData.passportId}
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
            value={employeeData.profileDescription}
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
            value={employeeData.profilePicture}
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
          <button
            type="submit"
            disabled={createEmployeeMutation.isPending}
            className="bg-sky-400 p-2 rounded-lg text-lg font-bold hover:bg-white disabled:opacity-50"
          >
            {createEmployeeMutation.isPending ? "Adding..." : "Submit"}
          </button>
        </form>
      </div>
    </section>
  );
}
