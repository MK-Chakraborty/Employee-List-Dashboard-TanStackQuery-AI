# TanStack Query Implementation Guide

## Overview

This project now uses **TanStack Query (React Query v5)** for managing server state and API calls, replacing the previous Context-based state management. This provides better performance, caching, synchronization, and developer experience.

## Project Structure

```
src/
├── api/
│   ├── client.js              # Axios configuration
│   ├── employeeService.js     # API endpoint functions
│   └── index.js               # API module exports
├── hooks/
│   ├── useEmployees.js        # Get all employees
│   ├── useEmployee.js         # Get single employee
│   ├── useFilteredEmployees.js # Get filtered/searched employees
│   ├── useCreateEmployee.js   # Create new employee (mutation)
│   ├── useUpdateEmployee.js   # Update employee (mutation)
│   ├── useDeleteEmployee.js   # Delete employee (mutation)
│   └── index.js               # Custom hooks exports
├── components/                # React components (updated)
├── context/                   # Legacy context (can be deprecated)
├── providers/                 # Legacy providers (can be deprecated)
├── main.jsx                   # App entry point with QueryClientProvider
└── App.jsx                    # Root component (simplified)
```

## Key Features

### 1. Query Client Setup (main.jsx)
- QueryClient is created and configured with default options
- Default stale time: 5 minutes
- Default cache time: 10 minutes
- Retry failed requests once
- Don't refetch on window focus by default

### 2. API Module (api/)

#### client.js
- Configured Axios instance with base URL: `http://localhost:3000`
- Centralized API configuration

#### employeeService.js
- Pure functions for API calls (GET, POST, PATCH, DELETE)
- No side effects or component coupling
- Functions:
  - `fetchEmployees()` - Get all employees
  - `fetchEmployeeById(empId)` - Get single employee
  - `fetchFilteredEmployees({ filter, searchTerm })` - Get filtered employees
  - `createEmployee(employeeData)` - Create new employee
  - `updateEmployee(empId, employeeData)` - Update employee
  - `deleteEmployee(empId)` - Delete employee

### 3. Custom Hooks (hooks/)

#### useEmployees()
**Purpose**: Fetch all employees on mount

**Usage**:
```jsx
import { useEmployees } from '../hooks';

function MyComponent() {
  const { data: employees = [], isLoading, error } = useEmployees();
  
  if (isLoading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;
  
  return <ul>{employees.map(emp => <li key={emp.id}>{emp.name}</li>)}</ul>;
}
```

#### useEmployee(empId)
**Purpose**: Fetch a single employee by ID

**Usage**:
```jsx
import { useEmployee } from '../hooks';

function EmployeeDetails({ empId }) {
  const { data: employee = {}, isLoading, error } = useEmployee(empId);
  
  if (isLoading) return <p>Loading...</p>;
  
  return <div>{employee.employeeName}</div>;
}
```

**Note**: Query is disabled if empId is not provided (enabled: !!empId)

#### useFilteredEmployees(filter, searchTerm)
**Purpose**: Fetch employees with optional filtering and search

**Usage**:
```jsx
import { useFilteredEmployees } from '../hooks';

function EmployeeList({ filter, searchTerm }) {
  const { data: employees = [], isLoading, error } = useFilteredEmployees(
    filter,
    searchTerm
  );
  
  return <ul>{employees.map(emp => <li key={emp.id}>{emp.name}</li>)}</ul>;
}
```

#### useCreateEmployee()
**Purpose**: Create a new employee (mutation)

**Usage**:
```jsx
import { useCreateEmployee } from '../hooks';

function AddEmployeeForm() {
  const createMutation = useCreateEmployee();
  
  const handleSubmit = async (formData) => {
    try {
      await createMutation.mutateAsync(formData);
      alert('Employee created!');
    } catch (error) {
      alert('Failed to create employee');
    }
  };
  
  return (
    <button disabled={createMutation.isPending} onClick={handleSubmit}>
      {createMutation.isPending ? 'Creating...' : 'Add Employee'}
    </button>
  );
}
```

**Auto-invalidation**: Invalidates 'employees' query after successful mutation

#### useUpdateEmployee()
**Purpose**: Update an existing employee (mutation)

**Usage**:
```jsx
import { useUpdateEmployee } from '../hooks';

function EditEmployee({ empId, formData }) {
  const updateMutation = useUpdateEmployee();
  
  const handleSubmit = async () => {
    try {
      await updateMutation.mutateAsync({ empId, employeeData: formData });
      alert('Employee updated!');
    } catch (error) {
      alert('Failed to update');
    }
  };
  
  return (
    <button disabled={updateMutation.isPending} onClick={handleSubmit}>
      {updateMutation.isPending ? 'Updating...' : 'Update'}
    </button>
  );
}
```

**Auto-invalidation**: Invalidates specific employee query and all employees queries

#### useDeleteEmployee()
**Purpose**: Delete an employee (mutation)

**Usage**:
```jsx
import { useDeleteEmployee } from '../hooks';

function DeleteButton({ empId }) {
  const deleteMutation = useDeleteEmployee();
  
  const handleDelete = async () => {
    try {
      await deleteMutation.mutateAsync(empId);
      alert('Employee deleted!');
    } catch (error) {
      alert('Failed to delete');
    }
  };
  
  return (
    <button disabled={deleteMutation.isPending} onClick={handleDelete}>
      {deleteMutation.isPending ? 'Deleting...' : 'Delete'}
    </button>
  );
}
```

**Auto-invalidation**: Removes specific employee from cache and invalidates all employees queries

## Migration Guide (from Context to TanStack Query)

### Before (Context-based):
```jsx
// Using context providers
<EmployeesProvider>
  <FilterProvider>
    <EmployeeProvider>
      <Page />
    </EmployeeProvider>
  </FilterProvider>
</EmployeesProvider>
```

### After (TanStack Query):
```jsx
// Just wrap with QueryClientProvider
<QueryClientProvider client={queryClient}>
  <App />
</QueryClientProvider>
```

### Component Changes

**Before**:
```jsx
const { employees } = useContext(EmployeesContext);
```

**After**:
```jsx
const { data: employees = [] } = useEmployees();
```

**Before**:
```jsx
const { setError } = useContext(EmployeesContext);
```

**After**:
```jsx
const [error, setError] = useState('');
// Pass setError as needed
```

## Benefits of TanStack Query

1. **Automatic Caching**: Data is cached automatically
2. **Stale Time Management**: Control when data becomes "stale"
3. **Background Refetching**: Automatically refetch stale data
4. **Mutations**: Built-in mutation handling with loading states
5. **Query Invalidation**: Automatic cache invalidation after mutations
6. **Error Handling**: Centralized error states per query
7. **DevTools**: Optional React Query DevTools for debugging
8. **Network Status**: Built-in online/offline detection
9. **Pagination**: Built-in pagination support
10. **Reduced Boilerplate**: Less code than context providers

## Error Handling

Each hook exposes an `error` property:

```jsx
const { data, error, isLoading } = useEmployees();

if (error) {
  return <p>Error: {error.message}</p>;
}
```

For mutations, use try/catch with mutateAsync:

```jsx
try {
  await createMutation.mutateAsync(data);
} catch (error) {
  setError(error.message);
}
```

## Loading States

**Query loading**:
```jsx
const { isLoading } = useEmployees();
if (isLoading) return <p>Loading...</p>;
```

**Mutation loading**:
```jsx
const mutation = useCreateEmployee();
<button disabled={mutation.isPending}>
  {mutation.isPending ? 'Saving...' : 'Save'}
</button>
```

## Performance Tips

1. **Use query keys wisely**: Keys like `['employees', filter, searchTerm]` allow fine-grained cache management
2. **Set appropriate stale times**: Don't make requests too fresh
3. **Use `enabled` option**: Conditionally run queries
4. **Leverage auto-invalidation**: Mutations automatically invalidate related queries
5. **Use `select` for transformations**: Transform data in the hook instead of components

## Optional: React Query DevTools

To add Visual DevTools for debugging:

1. Install: `npm install @tanstack/react-query-devtools`
2. Import in main.jsx:
```jsx
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'

// Add inside QueryClientProvider
<QueryClientProvider client={queryClient}>
  <App />
  <ReactQueryDevtools initialIsOpen={false} />
</QueryClientProvider>
```

## Configuration Reference

### Query Options (in each hook)

- `queryKey`: Unique identifier for the query
- `queryFn`: Function that fetches the data
- `staleTime`: How long until data is considered stale (default: 0)
- `gcTime`: How long to keep unused data in cache (default: 5 minutes)
- `retry`: Number of retries on failure (default: 3)
- `enabled`: Whether to run the query (default: true)

### Mutation Options (in each mutation hook)

- `mutationFn`: Function that performs the mutation
- `onSuccess`: Callback after successful mutation
- `onError`: Callback after mutation error
- `onSettled`: Callback after mutation settles (success or error)

## Next Steps

1. **Remove legacy providers**: Delete EmployeeProvider, EmployeesProvider, FilterProvider when ready
2. **Delete context folder**: No longer needed
3. **Add error boundary**: Consider adding a global error boundary
4. **Add DevTools**: Optional but helpful for debugging
5. **Implement infinite queries**: For pagination if needed
6. **Add request deduplication**: TanStack Query does this automatically

## Common Issues & Solutions

### Issue: Query running multiple times
**Solution**: Check the dependency array in useEffect, or ensure you're not defining the query inside another component

### Issue: Stale data showing
**Solution**: Adjust `staleTime` or call `refetch()` manually

### Issue: Mutation not updating UI
**Solution**: Ensure query is invalidated properly in `onSuccess`

### Issue: Too many API calls
**Solution**: Increase `staleTime` or reduce refetch frequency

## Related Documentation

- [TanStack Query Documentation](https://tanstack.com/query/latest)
- [React Query DevTools](https://tanstack.com/query/latest/docs/react/devtools)
- [Axios Documentation](https://axios-http.com/)
