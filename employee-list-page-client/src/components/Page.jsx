import { useState } from "react";
import AddEmployee from "./AddEmployee";
import EditEmployee from "./EditEmployee";
import EmployeeDetails from "./EmployeeDetails";
import EmployeeList from "./EmployeeList";
import Error from "./Error";
import FilterControls from "./FilterControls";
import Footer from "./Footer";
import Header from "./Header";

export default function Page() {
  const [error, setError] = useState("");
  const [editable, setEditable] = useState(false);
  const [filter, setFilter] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedEmpId, setSelectedEmpId] = useState(1);

  return (
    <>
      <section className="font-serif bg-gray-200">
        <Header />
        {error && <Error error={error} />}
        <FilterControls
          filter={filter}
          setFilter={setFilter}
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          setError={setError}
        />
        <div className="flex flex-wrap flex-col md:flex-row lg:flex-row justify-between">
          {editable ? (
            <EditEmployee
              empId={selectedEmpId}
              setEditable={setEditable}
              setError={setError}
            />
          ) : (
            <AddEmployee setError={setError} />
          )}
          <EmployeeList
            filter={filter}
            searchTerm={searchTerm}
            setSelectedEmpId={setSelectedEmpId}
            setError={setError}
          />
          <EmployeeDetails
            empId={selectedEmpId}
            setEditable={setEditable}
            setSelectedEmpId={setSelectedEmpId}
            setError={setError}
          />
        </div>
        <Footer />
      </section>
    </>
  );
}
