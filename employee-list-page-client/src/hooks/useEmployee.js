import { useQuery } from '@tanstack/react-query';
import { fetchEmployeeById } from '../api/employeeService';

/**
 * Custom hook to fetch a single employee by ID
 * @param {number} empId - The employee ID
 * @returns {Object} Query object with data, isLoading, error, etc.
 */
export const useEmployee = (empId) => {
  return useQuery({
    queryKey: ['employee', empId],
    queryFn: () => fetchEmployeeById(empId),
    enabled: !!empId, // Only run query if empId is provided
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 10 * 60 * 1000, // 10 minutes
    retry: 1,
  });
};
