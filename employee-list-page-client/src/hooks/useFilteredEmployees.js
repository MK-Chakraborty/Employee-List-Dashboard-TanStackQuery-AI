import { useQuery } from '@tanstack/react-query';
import { fetchFilteredEmployees } from '../api/employeeService';

/**
 * Custom hook to fetch filtered and searched employees
 * @param {string} filter - Employment status filter
 * @param {string} searchTerm - Search term for employee name
 * @returns {Object} Query object with data, isLoading, error, etc.
 */
export const useFilteredEmployees = (filter = '', searchTerm = '') => {
  return useQuery({
    queryKey: ['employees', 'filtered', filter, searchTerm],
    queryFn: () => fetchFilteredEmployees({ filter, searchTerm }),
    staleTime: 3 * 60 * 1000, // 3 minutes
    gcTime: 10 * 60 * 1000, // 10 minutes
    retry: 1,
  });
};
