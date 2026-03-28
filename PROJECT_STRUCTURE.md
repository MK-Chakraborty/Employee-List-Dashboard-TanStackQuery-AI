# Project Structure - TanStack Query Implementation

## Complete Directory Structure

```
employee-list-page-client/
├── src/
│   ├── api/                          # ✨ NEW: API Layer
│   │   ├── client.js                 # Axios configuration
│   │   ├── employeeService.js        # API endpoint functions
│   │   └── index.js                  # Barrel export file
│   │
│   ├── hooks/                        # ✨ NEW: Custom React Hooks
│   │   ├── useEmployees.js           # Query: Get all employees
│   │   ├── useEmployee.js            # Query: Get single employee
│   │   ├── useFilteredEmployees.js   # Query: Get filtered employees
│   │   ├── useCreateEmployee.js      # Mutation: Create employee
│   │   ├── useUpdateEmployee.js      # Mutation: Update employee
│   │   ├── useDeleteEmployee.js      # Mutation: Delete employee
│   │   └── index.js                  # Barrel export file
│   │
│   ├── components/                   # ✏️ REFACTORED: React Components
│   │   ├── AddEmployee.jsx           # ✏️ Uses useCreateEmployee
│   │   ├── EditEmployee.jsx          # ✏️ Uses useUpdateEmployee
│   │   ├── EmployeeDetails.jsx       # ✏️ Uses useEmployee, useDeleteEmployee
│   │   ├── EmployeeList.jsx          # ✏️ Uses useFilteredEmployees
│   │   ├── EmployeeListCard.jsx      # ✏️ Refactored for props
│   │   ├── Error.jsx                 # Error display component
│   │   ├── FilterControls.jsx        # ✏️ Uses state props
│   │   ├── Footer.jsx                # Footer component
│   │   ├── Header.jsx                # Header component
│   │   └── Page.jsx                  # ✏️ Refactored: Local state manager
│   │
│   ├── context/                      # 📦 DEPRECATED: Legacy context
│   │   └── index.js                  # Can be removed
│   │
│   ├── providers/                    # 📦 DEPRECATED: Legacy providers
│   │   ├── EmployeeProvider.jsx      # Can be removed
│   │   ├── EmployeesProvider.jsx     # Can be removed
│   │   ├── FilterProvider.jsx        # Can be removed
│   │   └── index.js                  # Can be removed
│   │
│   ├── assets/                       # Static assets
│   │
│   ├── App.jsx                       # ✏️ SIMPLIFIED: Root component
│   ├── App.css                       # Styles
│   ├── index.css                     # Global styles
│   ├── main.jsx                      # ✏️ UPDATED: Entry point with QueryClientProvider
│   │
├── public/                           # Public assets
│
├── package.json                      # Dependencies
├── eslint.config.js                  # Linting config
├── vite.config.js                    # Vite config
├── index.html                        # HTML template
├── README.md                         # Original README
│
└── DOCUMENTATION FILES (NEW)
    ├── TANSTACK_QUERY_GUIDE.md       # 📖 Comprehensive guide
    ├── QUICK_REFERENCE.md            # 📖 Quick lookup reference
    └── IMPLEMENTATION_SUMMARY.md     # 📖 What was changed

```

## Legend

- ✨ **NEW** - Newly created files/directories
- ✏️ **REFACTORED** - Significantly changed for TanStack Query
- 📦 **DEPRECATED** - No longer needed but kept for reference
- 📖 **DOCUMENTATION** - New guide files

## Data Flow

### Before (Context-based)
```
main.jsx
  ├── EmployeesProvider (fetches all)
  ├── FilterProvider (fetches filtered)
  └── EmployeeProvider (fetches single)
        └── Components use useContext()
```

### After (TanStack Query)
```
main.jsx (with QueryClientProvider)
  └── App
    └── Page (manages local state)
      ├── EmployeeList (uses useFilteredEmployees())
      ├── EmployeeDetails (uses useEmployee() + useDeleteEmployee())
      ├── AddEmployee (uses useCreateEmployee())
      └── EditEmployee (uses useUpdateEmployee())
          
Query Cache (automatic)
  ├── employees
  ├── employee.1, employee.2, ...
  └── employees.filtered.x.y
```

## Hook Files Breakdown

### Query Hooks (Read-only)
1. **useEmployees.js** (30 lines)
   - Returns: { data: Employee[], isLoading, error }
   - Query Key: ['employees']
   - Use case: Display all employees list

2. **useEmployee.js** (20 lines)
   - Returns: { data: Employee, isLoading, error }
   - Query Key: ['employee', empId]
   - Use case: Show single employee details

3. **useFilteredEmployees.js** (25 lines)
   - Returns: { data: Employee[], isLoading, error }
   - Query Key: ['employees', 'filtered', filter, searchTerm]
   - Use case: Filter and search employees

### Mutation Hooks (Write)
1. **useCreateEmployee.js** (20 lines)
   - Mutation method: mutateAsync(employeeData)
   - Returns: { isPending, error, data }
   - Auto-invalidates: ['employees']
   - Use case: Add new employee

2. **useUpdateEmployee.js** (25 lines)
   - Mutation method: mutateAsync({ empId, employeeData })
   - Returns: { isPending, error, data }
   - Auto-invalidates: ['employee', empId], ['employees']
   - Use case: Edit employee details

3. **useDeleteEmployee.js** (20 lines)
   - Mutation method: mutateAsync(empId)
   - Returns: { isPending, error, data }
   - Auto-invalidates: ['employee', empId], ['employees']
   - Use case: Remove employee

## API Service Files

### client.js (15 lines)
```javascript
- Creates Axios instance
- Base URL: http://localhost:3000
- Headers: Content-Type: application/json
```

### employeeService.js (60 lines)
```javascript
- 6 pure, exported functions
- No side effects
- Error handling built into axios
- Match API endpoints exactly
```

## Component Changes Summary

| Component | Changes | Lines |
|-----------|---------|-------|
| Page.jsx | Removed context, added local state | 50 lines |
| EmployeeList.jsx | Added useFilteredEmployees, removed context | 35 lines |
| EmployeeDetails.jsx | Added useEmployee, useDeleteEmployee | 70 lines |
| EditEmployee.jsx | Added useUpdateEmployee | 130 lines |
| AddEmployee.jsx | Added useCreateEmployee | 115 lines |
| EmployeeListCard.jsx | Removed context, added onSelect prop | 25 lines |
| FilterControls.jsx | Removed context, added state props | 60 lines |
| App.jsx | Removed 3 providers | 8 lines |
| main.jsx | Added QueryClientProvider | 30 lines |

## Import Examples

### Components using hooks:
```javascript
import { useEmployees, useEmployee } from '../hooks';
import { useCreateEmployee, useUpdateEmployee } from '../hooks';
import { useDeleteEmployee, useFilteredEmployees } from '../hooks';
```

### Full import example (Page.jsx):
```javascript
import { useFilteredEmployees } from '../hooks';  // One hook per component usage
```

## Configuration Files

### main.jsx (QueryClient)
- Stale Time: 5 minutes (data is fresh for 5 min)
- GC Time: 10 minutes (keep unused data 10 min)
- Retry: 1 (retry failed requests once)
- Refetch on Focus: false (don't refetch on window focus)

### package.json
```json
{
  "dependencies": {
    "@tanstack/react-query": "^5.90.21",  // ✅ Already installed
    "axios": "^1.13.5",                    // ✅ HTTP client
    "react": "^19.2.0",
    "react-dom": "^19.2.0"
  }
}
```

## How Caching Works

### Cache Keys & Hierarchy
```
Root Cache
├── employees
│   ├── Global employees list
├── employees.filtered
│   ├── employees.filtered.employed.john (filter + search)
│   └── employees.filtered.paidLeave.jane
└── employee
    ├── employee.1
    ├── employee.2
    └── employee.123
```

### Cache Invalidation Flow
```
Create/Update/Delete Employee
    ↓
Query auto-invalidates related queries
    ↓
Components re-fetch data
    ↓
UI updates automatically
```

## Testing the Structure

### Manual Testing
```bash
# Terminal 1: Start server
cd employee-list-page-server
npm run server

# Terminal 2: Start dev server
cd employee-list-page-client
npm run dev

# Then test in browser:
# - Add employee (should trigger useCreateEmployee)
# - Edit employee (should trigger useUpdateEmployee)
# - Delete employee (should trigger useDeleteEmployee)
# - Filter employees (should trigger useFilteredEmployees)
# - Search employees (should trigger useFilteredEmployees)
```

### Code Quality Check
```bash
# Run linter
npm run lint

# Build check
npm run build
```

## Migration Checklist

✅ Create `/src/api/` directory with 3 files
✅ Create `/src/hooks/` directory with 7 files
✅ Update `/src/main.jsx` with QueryClientProvider
✅ Simplify `/src/App.jsx`
✅ Refactor `/src/components/Page.jsx`
✅ Refactor `/src/components/EmployeeList.jsx`
✅ Refactor `/src/components/EmployeeListCard.jsx`
✅ Refactor `/src/components/FilterControls.jsx`
✅ Refactor `/src/components/EmployeeDetails.jsx`
✅ Refactor `/src/components/EditEmployee.jsx`
✅ Refactor `/src/components/AddEmployee.jsx`
✅ Create documentation files
✅ Verify no lint errors
✅ Test all CRUD operations

## Next Steps

1. **Review the code**: Check each file in `/src/api/` and `/src/hooks/`
2. **Test the app**: Run dev server and test all features
3. **Read documentation**: Start with QUICK_REFERENCE.md
4. **Optional cleanup**: Remove `/src/context/` and `/src/providers/`
5. **Consider DevTools**: Add `@tanstack/react-query-devtools` for debugging

## File Statistics

| Directory | Files | Purpose |
|-----------|-------|---------|
| api | 3 | HTTP client + endpoint functions |
| hooks | 7 | Custom React hooks |
| components | 10 | React components |
| (deprecated) context | 1 | Legacy context |
| (deprecated) providers | 4 | Legacy providers |

**Total New Files: 10**
**Total Refactored: 9**
**Total Deprecated: 5**

---

For detailed information, see:
- [Comprehensive Guide](TANSTACK_QUERY_GUIDE.md)
- [Quick Reference](QUICK_REFERENCE.md)
- [Implementation Summary](IMPLEMENTATION_SUMMARY.md)
