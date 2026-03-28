import { useState, useEffect, useRef } from "react";

export default function FilterControls({
  filter,
  setFilter,
  searchTerm,
  setSearchTerm,
  setError,
}) {
  const [searchInput, setSearchInput] = useState("");
  const debounceTimer = useRef(null);

  // Debounced search handler
  const handleSearchInput = (value) => {
    setSearchInput(value);

    // Clear previous timer
    if (debounceTimer.current) {
      clearTimeout(debounceTimer.current);
    }

    // Set new timer for debounced search (300ms)
    debounceTimer.current = setTimeout(() => {
      setSearchTerm(value);
    }, 300);
  };

  // Clear debounce on unmount
  useEffect(() => {
    return () => {
      if (debounceTimer.current) {
        clearTimeout(debounceTimer.current);
      }
    };
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (debounceTimer.current) {
      clearTimeout(debounceTimer.current);
    }
    setSearchTerm(searchInput);
  };

  return (
    <div className="my-5 mx-2 p-3 bg-sky-300 rounded-2xl flex items-center gap-2 justify-between flex-wrap">
      <p className="text-lg md:text-xl font-bold">Filter Employee List:</p>
      <form className="flex gap-2" onSubmit={handleSearch}>
        <input
          type="text"
          value={searchInput}
          onChange={(e) => handleSearchInput(e.target.value)}
          name="employeeName"
          className="w-full border border-sky-800 my-2 p-2 rounded-2xl"
          placeholder="🔍 Employee Name"
        />
        <button
          type="submit"
          className="border px-4 rounded-full hover:bg-white"
          title="Search employees"
        >
          🍳
        </button>
      </form>
      <div>
        <label htmlFor="employees" className="pr-2">
          Filter Employees
        </label>

        <select
          onChange={(e) => {
            setFilter(e.target.value);
          }}
          value={filter}
          name="employees"
          id="employees"
          className="border border-sky-800 my-2 p-2 rounded-2xl"
        >
          <option value="">Refreash Filter</option>
          <option value="employed">Employeed 🟢</option>
          <option value="nonPaidLeave">On Non-Pain Leave 🟡</option>
          <option value="paidLeave">On Paid Leave 🔵</option>
          <option value="exEmployee">Ex Employee 🔴</option>
        </select>
      </div>
    </div>
  );
}
