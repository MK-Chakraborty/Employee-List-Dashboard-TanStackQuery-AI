import apiClient from './client';

/**
 * Fetch all employees
 */
export const fetchEmployees = async () => {
  const response = await apiClient.get('/employees');
  return response.data;
};

/**
 * Fetch a single employee by ID
 */
export const fetchEmployeeById = async (empId) => {
  const response = await apiClient.get(`/employees/${empId}`);
  return response.data;
};

/**
 * Fetch employees with filters and search
 */
export const fetchFilteredEmployees = async ({ filter, searchTerm }) => {
  let url = '/employees';

  if (filter) {
    url += `?employmentStatus=${filter}`;
  }

  const response = await apiClient.get(url);
  let employees = response.data;

  if (searchTerm) {
    employees = employees.filter((employee) =>
      employee.employeeName
        .toLowerCase()
        .includes(searchTerm.toLowerCase()),
    );
  }

  return employees;
};

/**
 * Create a new employee
 */
export const createEmployee = async (employeeData) => {
  const response = await apiClient.post('/employees', employeeData);
  return response.data;
};

/**
 * Update an existing employee
 */
export const updateEmployee = async (empId, employeeData) => {
  const response = await apiClient.patch(`/employees/${empId}`, employeeData);
  return response.data;
};

/**
 * Delete an employee
 */
export const deleteEmployee = async (empId) => {
  const response = await apiClient.delete(`/employees/${empId}`);
  return response.data;
};
