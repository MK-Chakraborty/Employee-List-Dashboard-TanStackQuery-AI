import { useMutation, useQueryClient } from '@tanstack/react-query';
import { deleteEmployee } from '../api/employeeService';

/**
 * Custom hook to delete an employee
 * @returns {Object} Mutation object with mutate, isLoading, error, etc.
 */
export const useDeleteEmployee = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteEmployee,
    onSuccess: (data, empId) => {
      // Remove the employee from cache
      queryClient.removeQueries({
        queryKey: ['employee', empId],
      });
      // Invalidate all employees related queries
      queryClient.invalidateQueries({
        queryKey: ['employees'],
      });
    },
    onError: (error) => {
      console.error('Failed to delete employee:', error);
    },
  });
};
