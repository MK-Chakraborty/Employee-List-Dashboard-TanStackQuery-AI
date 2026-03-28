import { useMutation, useQueryClient } from '@tanstack/react-query';
import { createEmployee } from '../api/employeeService';

/**
 * Custom hook to create a new employee
 * @returns {Object} Mutation object with mutate, isLoading, error, etc.
 */
export const useCreateEmployee = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createEmployee,
    onSuccess: () => {
      // Invalidate and refetch the employees list
      queryClient.invalidateQueries({
        queryKey: ['employees'],
      });
    },
    onError: (error) => {
      console.error('Failed to create employee:', error);
    },
  });
};
