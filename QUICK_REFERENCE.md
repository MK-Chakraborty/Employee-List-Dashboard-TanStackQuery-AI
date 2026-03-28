# TanStack Query - Quick Reference

## Import Hooks

```javascript
import { 
  useEmployees, 
  useEmployee,
  useFilteredEmployees,
  useCreateEmployee,
  useUpdateEmployee,
  useDeleteEmployee 
} from '../hooks';
```

## Query Hooks (Fetching)

### useEmployees
Get all employees
```jsx
const { data: employees = [], isLoading, error } = useEmployees();
```

### useEmployee(id)
Get single employee
```jsx
const { data: employee = {}, isLoading, error } = useEmployee(empId);
```

### useFilteredEmployees(filter, search)
Get filtered employees
```jsx
const { data: employees = [], isLoading, error } = useFilteredEmployees(
  'employed',  // optional filter
  'John'       // optional search term
);
```

## Mutation Hooks (Creating/Updating/Deleting)

### useCreateEmployee
Create new employee
```jsx
const createMutation = useCreateEmployee();

// In handler:
await createMutation.mutateAsync({
  employeeName: 'John',
  designation: 'Manager',
  email: 'john@example.com',
  // ... other fields
});

// Check status:
createMutation.isPending  // boolean
createMutation.isError    // boolean
```

### useUpdateEmployee
Update employee
```jsx
const updateMutation = useUpdateEmployee();

// In handler:
await updateMutation.mutateAsync({
  empId: 123,
  employeeData: {
    employeeName: 'Jane',
    designation: 'Lead',
    // ... updatedfields
  }
});
```

### useDeleteEmployee
Delete employee
```jsx
const deleteMutation = useDeleteEmployee();

// In handler:
await deleteMutation.mutateAsync(empId);

// Button:
<button disabled={deleteMutation.isPending}>
  {deleteMutation.isPending ? 'Deleting...' : 'Delete'}
</button>
```

## Common Patterns

### Loading State
```jsx
if (isLoading) return <p>Loading...</p>;
```

### Error State
```jsx
if (error) return <p>Error: {error.message}</p>;
```

### Mutation with Try/Catch
```jsx
try {
  await mutation.mutateAsync(data);
  alert('Success!');
} catch (error) {
  alert(`Error: ${error.message}`);
}
```

### Disable Button During Mutation
```jsx
<button disabled={mutation.isPending}>
  {mutation.isPending ? 'Saving...' : 'Save'}
</button>
```

### Conditional Query Execution
```jsx
// Only fetches when empId is not null
const { data } = useEmployee(empId);
```

## Request Endpoint Reference

| Method | Endpoint | Hook |
|--------|----------|------|
| GET | /employees | useEmployees |
| GET | /employees/:id | useEmployee |
| GET | /employees?employmentStatus=:status | useFilteredEmployees |
| POST | /employees | useCreateEmployee |
| PATCH | /employees/:id | useUpdateEmployee |
| DELETE | /employees/:id | useDeleteEmployee |

## Error Handling

```jsx
// Query error
const { error } = useEmployees();

// Mutation error
try {
  await mutation.mutateAsync(data);
} catch (error) {
  console.error(error.message);
  setError(error.response?.data?.message || error.message);
}
```

## Hook Return Values

### Query Hooks Return
```typescript
{
  data: T,              // Fetched data
  isLoading: boolean,   // First load
  isFetching: boolean,  // Any fetch (background)
  isError: boolean,     // Has error
  error: Error | null,  // Error object
  refetch: Function,    // Manual refetch
  // ... more
}
```

### Mutation Hooks Return
```typescript
{
  mutate: Function,           // Synchronous mutation
  mutateAsync: Function,      // Promise-based mutation
  isPending: boolean,         // Mutation in progress
  isError: boolean,           // Has error
  error: Error | null,        // Error object
  data: T | null,             // Mutation result
  // ... more
}
```

## Cache Keys

Understanding query keys for debugging:

- `['employees']` - All employees
- `['employee', 123]` - Employee with ID 123
- `['employees', 'filtered', 'employed', 'john']` - Filtered with status and search

When any property changes (filter, search), a new query is executed.

## Performance Tips

1. **Avoid creating hooks in loops**: Move to component level
2. **Use enabled option**: Conditionally skip queries
3. **Set appropriate staleTime**: Don't fetch too frequently
4. **Leverage auto-invalidation**: Mutations invalidate queries automatically
5. **Use queryClient.setQueryData**: Update cache manually if needed

## Testing Checklist

- [ ] Add employee works
- [ ] Edit employee saves changes
- [ ] Delete employee removes it
- [ ] Filter by status works
- [ ] Search by name works
- [ ] Loading states display
- [ ] Error messages show
- [ ] Buttons disable during mutations
- [ ] Navigation updates after mutations

## Useful Dev Tools

Install React Query DevTools:
```bash
npm install @tanstack/react-query-devtools
```

Add to App:
```jsx
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'

<QueryClientProvider client={queryClient}>
  <App />
  <ReactQueryDevtools initialIsOpen={false} />
</QueryClientProvider>
```

Then press Ctrl+Alt+Q to open DevTools in browser.

## Common Issues

**Q: Query running multiple times**
A: This is normal in StrictMode. Use useCallback for stable function references.

**Q: Stale data showing**
A: Increase staleTime or decrease gcTime based on your needs.

**Q: Changes not reflecting**
A: Ensure mutation is invalidating the correct query key.

**Q: Too many API calls**
A: Increase staleTime to reduce refetch frequency.

## Resources

- [TanStack Query Docs](https://tanstack.com/query/latest)
- [API Service](../src/api/employeeService.js)
- [Hooks Directory](../src/hooks/)
- [Full Guide](./TANSTACK_QUERY_GUIDE.md)
