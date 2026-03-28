import { useQuery } from '@tanstack/react-query';
import { fetchEmployees } from '../api/employeeService';

/**
 * Custom hook to fetch all employees
 * @returns {Object} Query object with data, isLoading, error, etc.
 */
export const useEmployees = () => {
  return useQuery({
    queryKey: ['employees'],
    queryFn: fetchEmployees,
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 10 * 60 * 1000, // 10 minutes (formerly cacheTime)
    retry: 1,
  });
};
