import { Head, Link } from '@inertiajs/react';

// ✅ Types
interface User {
    id: number;
    name: string;
}

interface Department {
    id: number;
    name: string;
}

interface Position {
    id: number;
    name: string;
    department: Department;
}

interface Manager {
    id: number;
    user: User;
}

interface Employee {
    id: number;
    employee_number: string;
    user: User;
    position: Position | null;
    manager: Manager | null;
}

interface Props {
    employees: Employee[];
}

export default function Index({ employees }: Props) {


    return (
        <>
            <Head title="Employees" />

                <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">

                    <div className="p-6">

                        {/* HEADER */}
                        <div className="flex justify-between items-center mb-4">
                            <h2 className="text-xl font-bold">Employees</h2>

                            <Link
                                href="/employees/create"
                                className="bg-blue-600 text-white px-4 py-2 rounded"
                            >
                                Create Employee
                            </Link>
                        </div>

                        {/* TABLE */}
                        <table className="w-full border">

                            <thead className="bg-gray-100">
                                <tr className="text-left">
                                    <th className="border p-2">ID</th>
                                    <th className="border p-2">Name</th>
                                    <th className="border p-2">Department</th>
                                    <th className="border p-2">Manager</th>
                                    <th className="border p-2">Position</th>
                                    <th className="border p-2">Actions</th>
                                </tr>
                            </thead>

                            <tbody>
                                {employees.map((employee) => (
                                    <tr key={employee.id}>

                                        {/* ID */}
                                        <td className="border p-2">
                                            {employee.id}
                                        </td>

                                        {/* Name */}
                                        <td className="border p-2">
                                            {employee.user?.name}
                                        </td>

                                        {/* Department */}
                                        <td className="border p-2">
                                            {employee.position?.department?.name ?? '-'}
                                        </td>

                                        {/* Manager */}
                                        <td className="border p-2">
                                            {employee.manager?.user?.name ?? '-'}
                                        </td>

                                        {/* Position */}
                                        <td className="border p-2">
                                            {employee.position?.name ?? '-'}
                                        </td>

                                        {/* Actions */}
                                        <td className="border p-2 space-x-2">
                                            <Link
                                                href={`/employees/${employee.id}/edit`}
                                                className="text-blue-600 hover:underline"
                                            >
                                                Edit
                                            </Link>

                                            {' | '}

                                            <Link
                                                href={`/employees/${employee.id}`}
                                                className="text-green-600 hover:underline"
                                            >
                                                Show
                                            </Link>
                                        </td>

                                    </tr>
                                ))}

                                {/* ✅ Empty State */}
                                {employees.length === 0 && (
                                    <tr>
                                        <td
                                            colSpan={6}
                                            className="text-center p-4 text-gray-400"
                                        >
                                            No employees found
                                        </td>
                                    </tr>
                                )}
                            </tbody>

                        </table>

                    </div>

                </div>
        </>
    );
}
