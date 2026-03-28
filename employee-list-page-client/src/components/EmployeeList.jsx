import { useEffect, useState } from "react";
import { useFilteredEmployees } from "../hooks";
import EmployeeListCard from "./EmployeeListCard";

export default function EmployeeList({
  filter,
  searchTerm,
  setSelectedEmpId,
  setError,
}) {
  const {
    data: employees = [],
    isLoading,
    error,
  } = useFilteredEmployees(filter, searchTerm);

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  if (error) {
    setError(error.message);
  }

  // Reset pagination when filter or search changes
  useEffect(() => {
    setCurrentPage(1);
  }, [filter, searchTerm]);

  // Calculate pagination
  const totalPages = Math.ceil(employees.length / itemsPerPage);
  const indexOfLastEmployee = currentPage * itemsPerPage;
  const indexOfFirstEmployee = indexOfLastEmployee - itemsPerPage;
  const currentEmployees = employees.slice(
    indexOfFirstEmployee,
    indexOfLastEmployee,
  );

  // Handle page change
  const handleFilterChange = (newPage) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setCurrentPage(newPage);
    }
  };

  if (isLoading) {
    return (
      <section className="w-full md:w-3/5 flex flex-col justify-evenly gap-2 px-0 sm:px-2">
        <p className="text-center">Loading employees...</p>
      </section>
    );
  }

  return (
    <section className="w-full md:w-3/5 flex flex-col justify-evenly gap-2 px-0 sm:px-2">
      {/*Employee List */}
      <div className="flex flex-wrap justify-evenly gap-2">
        {currentEmployees.length > 0 ? (
          currentEmployees.map((employee) => (
            <EmployeeListCard
              key={employee.id}
              employee={employee}
              onSelect={() => setSelectedEmpId(employee.id)}
            />
          ))
        ) : (
          <p className="text-center w-full text-gray-600 py-8">
            No employees found
          </p>
        )}
      </div>
      {/* Pagination Controls - Bottom */}
      {employees.length > 0 && (
        <div className="flex flex-col items-center gap-3 bg-sky-100 rounded-lg p-3">
          <div className="flex items-center gap-3 flex-wrap justify-center">
            <button
              onClick={() => handleFilterChange(currentPage - 1)}
              disabled={currentPage === 1}
              className="px-3 py-1 bg-sky-400 rounded-lg hover:bg-sky-500 disabled:opacity-50 disabled:cursor-not-allowed font-semibold"
            >
              ← Prev
            </button>

            <div className="flex gap-2">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                (page) => (
                  <button
                    key={page}
                    onClick={() => handleFilterChange(page)}
                    className={`px-3 py-1 rounded-lg font-semibold transition ${
                      currentPage === page
                        ? "bg-sky-700 text-white"
                        : "bg-sky-300 hover:bg-sky-400"
                    }`}
                  >
                    {page}
                  </button>
                ),
              )}
            </div>

            <button
              onClick={() => handleFilterChange(currentPage + 1)}
              disabled={currentPage === totalPages}
              className="px-3 py-1 bg-sky-400 rounded-lg hover:bg-sky-500 disabled:opacity-50 disabled:cursor-not-allowed font-semibold"
            >
              Next →
            </button>
          </div>

          <p className="text-sm text-gray-700">
            Showing {indexOfFirstEmployee + 1}-
            {Math.min(indexOfLastEmployee, employees.length)} of{" "}
            {employees.length} employees (Page {currentPage} of {totalPages})
          </p>
        </div>
      )}
    </section>
  );
}
