import { useMutation, useQueryClient } from '@tanstack/react-query';
import { updateEmployee } from '../api/employeeService';

/**
 * Custom hook to update an employee
 * @returns {Object} Mutation object with mutate, isLoading, error, etc.
 */
export const useUpdateEmployee = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ empId, employeeData }) =>
      updateEmployee(empId, employeeData),
    onSuccess: (data, variables) => {
      // Update the individual employee query
      queryClient.invalidateQueries({
        queryKey: ['employee', variables.empId],
      });
      // Invalidate all employees related queries
      queryClient.invalidateQueries({
        queryKey: ['employees'],
      });
    },
    onError: (error) => {
      console.error('Failed to update employee:', error);
    },
  });
};
