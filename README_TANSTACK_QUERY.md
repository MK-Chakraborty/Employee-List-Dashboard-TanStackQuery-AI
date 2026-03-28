# TanStack Query Implementation - Complete

## 🎉 What's New

This project has been successfully refactored to use **TanStack Query (React Query v5)** for managing server state and API calls. This replaces the previous Context-based state management with a modern, powerful data management solution.

## 📚 Documentation

### Quick Start Documents (Read in this order)
1. **[QUICK_REFERENCE.md](./QUICK_REFERENCE.md)** - 5 min read
   - Hook usage examples
   - Common patterns
   - Code snippets

2. **[PROJECT_STRUCTURE.md](./PROJECT_STRUCTURE.md)** - 10 min read
   - Directory organization
   - File breakdown
   - What changed where

3. **[TANSTACK_QUERY_GUIDE.md](./TANSTACK_QUERY_GUIDE.md)** - 20 min read
   - Comprehensive guide
   - All hook documentation
   - Advanced patterns
   - Troubleshooting

4. **[IMPLEMENTATION_SUMMARY.md](./IMPLEMENTATION_SUMMARY.md)** - Reference
   - Complete change log
   - Files created/modified
   - Benefits achieved

## ✨ Key Improvements

### Before (Context)
```javascript
// Multiple providers needed
<EmployeesProvider>
  <FilterProvider>
    <EmployeeProvider>
      <App />
    </EmployeeProvider>
  </FilterProvider>
</EmployeesProvider>

// Manual data fetching
const { employees } = useContext(EmployeesContext);
```

### After (TanStack Query)
```javascript
// Single provider
<QueryClientProvider client={queryClient}>
  <App />
</QueryClientProvider>

// Clean hook usage
const { data: employees } = useEmployees();
```

## 🚀 Quick Start

### Installation
TanStack Query is already installed! Check it:
```bash
npm list @tanstack/react-query
# Should show: @tanstack/react-query@5.90.21
```

### Start the App
```bash
# Terminal 1: Start the JSON server
cd employee-list-page-server
npm run server

# Terminal 2: Start the dev server
cd employee-list-page-client
npm run dev
```

### Test the Features
- ✅ Add Employee
- ✅ View Employee Details (click on employee card)
- ✅ Edit Employee (click Edit button)
- ✅ Delete Employee (click Delete button)
- ✅ Filter by Employment Status
- ✅ Search by Employee Name

## 📂 New File Structure

```
src/
├── api/                 # ✨ API Layer
│   ├── client.js       # Axios client
│   ├── employeeService.js
│   └── index.js
│
├── hooks/              # ✨ Custom Hooks
│   ├── useEmployees.js
│   ├── useEmployee.js
│   ├── useFilteredEmployees.js
│   ├── useCreateEmployee.js
│   ├── useUpdateEmployee.js
│   ├── useDeleteEmployee.js
│   └── index.js
│
├── components/         # ✏️ Updated Components
│   └── ...
│
└── main.jsx           # ✏️ Updated with QueryClientProvider
```

## 🎯 Available Hooks

### For Reading Data (Queries)

#### `useEmployees()`
Fetch all employees
```javascript
const { data: employees = [], isLoading, error } = useEmployees();
```

#### `useEmployee(empId)`
Fetch single employee
```javascript
const { data: employee = {}, isLoading, error } = useEmployee(empId);
```

#### `useFilteredEmployees(filter, searchTerm)`
Fetch filtered/searched employees
```javascript
const { data: employees = [] } = useFilteredEmployees('employed', 'john');
```

### For Modifying Data (Mutations)

#### `useCreateEmployee()`
Create new employee
```javascript
const createMutation = useCreateEmployee();
await createMutation.mutateAsync(employeeData);
```

#### `useUpdateEmployee()`
Update employee
```javascript
const updateMutation = useUpdateEmployee();
await updateMutation.mutateAsync({ empId, employeeData });
```

#### `useDeleteEmployee()`
Delete employee
```javascript
const deleteMutation = useDeleteEmployee();
await deleteMutation.mutateAsync(empId);
```

## 🔄 Data Flow

```
Component
    ↓
Hook (useEmployees, useCreateEmployee, etc.)
    ↓
Query Service Function (fetchEmployees, createEmployee, etc.)
    ↓
Axios Client (HTTP request)
    ↓
JSON Server API
    ↓
Database (employeeList.json)
    ↓
(Response back up the chain)
    ↓
TanStack Query Cache
    ↓
Component Re-render
```

## 💾 Caching Strategy

- **Stale Time**: 5 minutes (data is considered fresh for 5 min)
- **Garbage Collection Time**: 10 minutes (cache kept for 10 min)
- **Auto Invalidation**: Related queries invalidate after mutations
- **Smart Deduplication**: Same request made multiple times uses cache

## 🛠️ API Endpoints

| Method | Endpoint | Hook | Usage |
|--------|----------|------|-------|
| GET | `/employees` | `useEmployees()` | Get all |
| GET | `/employees/:id` | `useEmployee(id)` | Get one |
| GET | `/employees?status=x` | `useFilteredEmployees()` | Filter |
| POST | `/employees` | `useCreateEmployee()` | Create |
| PATCH | `/employees/:id` | `useUpdateEmployee()` | Update |
| DELETE | `/employees/:id` | `useDeleteEmployee()` | Delete |

## 📖 Usage Examples

### Show All Employees
```javascript
import { useEmployees } from '../hooks';

export function EmployeesList() {
  const { data: employees = [], isLoading, error } = useEmployees();
  
  if (isLoading) return <p>Loading...</p>;
  if (error) return <p>Error loading employees</p>;
  
  return (
    <ul>
      {employees.map(emp => (
        <li key={emp.id}>{emp.employeeName}</li>
      ))}
    </ul>
  );
}
```

### Add New Employee
```javascript
import { useCreateEmployee } from '../hooks';

export function AddEmployee() {
  const createMutation = useCreateEmployee();
  
  const handleSubmit = async (formData) => {
    try {
      await createMutation.mutateAsync(formData);
      alert('Employee added!');
    } catch (error) {
      alert('Failed to add employee');
    }
  };
  
  return (
    <button 
      onClick={() => handleSubmit(myData)}
      disabled={createMutation.isPending}
    >
      {createMutation.isPending ? 'Adding...' : 'Add Employee'}
    </button>
  );
}
```

### Edit Employee
```javascript
import { useEmployee, useUpdateEmployee } from '../hooks';

export function EditEmployee({ empId }) {
  const { data: employee } = useEmployee(empId);
  const updateMutation = useUpdateEmployee();
  
  const handleSubmit = async (updatedData) => {
    await updateMutation.mutateAsync({
      empId,
      employeeData: updatedData
    });
  };
  
  // Form JSX...
}
```

### Delete Employee
```javascript
import { useDeleteEmployee } from '../hooks';

export function DeleteButton({ empId }) {
  const deleteMutation = useDeleteEmployee();
  
  const handleDelete = async () => {
    await deleteMutation.mutateAsync(empId);
  };
  
  return (
    <button 
      onClick={handleDelete}
      disabled={deleteMutation.isPending}
    >
      {deleteMutation.isPending ? 'Deleting...' : 'Delete'}
    </button>
  );
}
```

## ⚙️ Configuration

### QueryClient Setup (in main.jsx)
```javascript
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5,        // 5 minutes
      gcTime: 1000 * 60 * 10,          // 10 minutes
      retry: 1,                        // Retry once
      refetchOnWindowFocus: false,     // Don't refetch on focus
    },
  },
})
```

Customize per hook:
```javascript
useQuery({
  queryKey: ['employees'],
  queryFn: fetchEmployees,
  staleTime: 3 * 60 * 1000,  // Override: 3 minutes
})
```

## 🐛 Debugging

### Enable React Query DevTools (Optional)
```bash
npm install @tanstack/react-query-devtools
```

Then in main.jsx:
```javascript
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'

<QueryClientProvider client={queryClient}>
  <App />
  <ReactQueryDevtools initialIsOpen={false} />
</QueryClientProvider>
```

Press `Ctrl+Alt+Q` or `Cmd+Option+Q` to toggle DevTools.

## ✅ Testing Checklist

- [ ] App starts without errors
- [ ] Add employee works
- [ ] Employee list updates after adding
- [ ] Can view employee details
- [ ] Can edit employee
- [ ] Changes persist after edit
- [ ] Can delete employee
- [ ] Employee removed from list
- [ ] Filter by status works
- [ ] Search by name works
- [ ] Error states show
- [ ] Loading states show

## 🔍 What Changed

### Removed
- ❌ `EmployeesProvider`
- ❌ `EmployeeProvider`
- ❌ `FilterProvider`
- ❌ Context-based state management

### Added
- ✅ `/src/api/` with client and service layer
- ✅ `/src/hooks/` with 6 custom hooks
- ✅ `QueryClientProvider` in main.jsx
- ✅ Custom state management in Page.jsx

### Improved
- 📈 Better performance (automatic caching)
- 📈 Less boilerplate code
- 📈 Better error handling
- 📈 Better loading states
- 📈 Automatic query invalidation
- 📈 Easier to test and maintain

## 📚 Learn More

- **[TanStack Query Official Docs](https://tanstack.com/query/latest)** - Full documentation
- **[Quick Reference](./QUICK_REFERENCE.md)** - API cheatsheet
- **[Complete Guide](./TANSTACK_QUERY_GUIDE.md)** - In-depth guide
- **[Project Structure](./PROJECT_STRUCTURE.md)** - Architecture overview

## 🚨 Common Issues

**Q: "Cannot find module '@tanstack/react-query'"**
A: Run `npm install` to ensure dependencies are installed

**Q: Changes aren't showing up**
A: Check if mutation is properly invalidating the query (see QUICK_REFERENCE.md)

**Q: Too many API calls**
A: Increase `staleTime` in QueryClient configuration

**Q: Data showing for too long**
A: Decrease `gcTime` or use `refetch()` manually

## 💡 Pro Tips

1. Use `const { refetch } = useEmployees()` to manually refetch
2. Mutations automatically invalidate related queries
3. Query keys are critical - use consistent naming
4. Use `enabled` option to conditionally run queries
5. Lean on TypeScript for even better experience

## 🎓 Next Steps

1. Read **[QUICK_REFERENCE.md](./QUICK_REFERENCE.md)** (5 minutes)
2. Review **[PROJECT_STRUCTURE.md](./PROJECT_STRUCTURE.md)** (10 minutes)
3. Explore the `/src/hooks/` directory
4. Test the app: add/edit/delete an employee
5. Read **[TANSTACK_QUERY_GUIDE.md](./TANSTACK_QUERY_GUIDE.md)** for advanced topics

---

## 📞 Support

If you encounter issues:

1. Check **QUICK_REFERENCE.md** for quick answers
2. Review **TANSTACK_QUERY_GUIDE.md** troubleshooting section
3. Look at component examples in the codebase
4. Check browser console for error messages
5. Use React Query DevTools to inspect cache state

---

**Ready to use TanStack Query? Start with [QUICK_REFERENCE.md](./QUICK_REFERENCE.md)!** 🚀
