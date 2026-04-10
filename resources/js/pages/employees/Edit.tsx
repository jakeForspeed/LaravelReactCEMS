import { Head, useForm, router } from '@inertiajs/react';
import { useState } from 'react';

// Types
interface Role {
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
    base_salary: number;
}

interface Manager {
    id: number;
    user: { name: string };
}

interface Employee {
    id: number;
    salary: number | null;
    hire_date: string;
    user: {
        name: string;
        email: string;
        roles?: string[];
    };
    position?: {
        id: number;
        department?: { id: number };
    };
    manager?: {
        id: number;
    };
}

interface Props {
    employee: Employee;
    roles: Role[];
    departments: Department[];
    positions: Position[];
    managers: Manager[];
}

export default function Edit({
    employee,
    roles,
    departments,
    positions: initialPositions,
    managers: initialManagers
}: Props) {

    const breadcrumbs = [
        { title: 'Employees', href: '/employees' },
        { title: 'Edit', href: '#' },
    ];

    // 🔥 Local state (like Vue ref)
    const [positions, setPositions] = useState<Position[]>(initialPositions);
    const [managers, setManagers] = useState<Manager[]>(initialManagers);

    // 🔥 Form (prefilled)
    const { data, setData, put, processing, errors } = useForm({
        name: employee.user.name || '',
        email: employee.user.email || '',
        role: employee.user.roles?.[0] || '',
        department_id: employee.position?.department?.id ?? null,
        position_id: employee.position?.id ?? null,
        manager_id: employee.manager?.id ?? null,
        salary: employee.salary ?? null,
        hire_date: employee.hire_date ?? '',
    });

    // 🔹 Update department (fetch positions + managers)
    const updateDepartment = async (departmentId: number | null) => {
        setData('position_id', null);
        setData('manager_id', null);

        if (!departmentId) {
            setPositions([]);
            setManagers([]);
            return;
        }

        try {
            const [posRes, mgrRes] = await Promise.all([
                fetch(`/api/departments/${departmentId}/positions`),
                fetch(`/api/departments/${departmentId}/managers`)
            ]);

            const posData = await posRes.json();
            const mgrData = await mgrRes.json();

            setPositions(posData);
            setManagers(mgrData);
        } catch (error) {
            console.error(error);
        }
    };

    // 🔹 Auto-fill salary
    const updatePosition = (positionId: number | null) => {
        const selected = positions.find(p => p.id === positionId);
        if (selected) {
            setData('salary', selected.base_salary ?? 0);
        }
    };

    // 🔹 Submit
    const submit = (e: React.FormEvent) => {
        e.preventDefault();

        put(`/employees/${employee.id}`, {
            onSuccess: () => {
                router.visit('/employees');
            },
        });
    };

    return (
        <>
            <Head title="Edit Employee" />

                <div className="p-6 max-w-xl space-y-4">
                    <h2 className="text-xl font-bold mb-4">Edit Employee</h2>

                    <form onSubmit={submit}>

                        {/* Name */}
                        <div className="mb-3">
                            <label>Name</label>
                            <input
                                type="text"
                                value={data.name}
                                onChange={(e) => setData('name', e.target.value)}
                                className="w-full border p-2 rounded"
                            />
                        </div>

                        {/* Email */}
                        <div className="mb-3">
                            <label>Email</label>
                            <input
                                type="email"
                                value={data.email}
                                onChange={(e) => setData('email', e.target.value)}
                                className="w-full border p-2 rounded"
                            />
                        </div>

                        {/* Role */}
                        <div className="mb-3">
                            <label>Role</label>
                            <select
                                value={data.role}
                                onChange={(e) => setData('role', e.target.value)}
                                className="w-full border p-2 rounded"
                            >
                                <option value="">Select Role</option>
                                {roles.map((r) => (
                                    <option key={r.id} value={r.name}>
                                        {r.name}
                                    </option>
                                ))}
                            </select>
                        </div>

                        {/* Department */}
                        <div className="mb-3">
                            <label>Department</label>
                            <select
                                value={data.department_id ?? ''}
                                onChange={(e) => {
                                    const value = e.target.value
                                        ? Number(e.target.value)
                                        : null;

                                    setData('department_id', value);
                                    updateDepartment(value);
                                }}
                                className="w-full border p-2 rounded"
                            >
                                <option value="">Select Department</option>
                                {departments.map((d) => (
                                    <option key={d.id} value={d.id}>
                                        {d.name}
                                    </option>
                                ))}
                            </select>
                        </div>

                        {/* Manager */}
                        <div className="mb-3">
                            <label>Manager</label>
                            <select
                                value={data.manager_id ?? ''}
                                onChange={(e) =>
                                    setData(
                                        'manager_id',
                                        e.target.value ? Number(e.target.value) : null
                                    )
                                }
                                className="w-full border p-2 rounded"
                            >
                                <option value="">No Manager</option>
                                {managers.map((m) => (
                                    <option key={m.id} value={m.id}>
                                        {m.user.name}
                                    </option>
                                ))}
                            </select>
                        </div>

                        {/* Position */}
                        <div className="mb-3">
                            <label>Position</label>
                            <select
                                value={data.position_id ?? ''}
                                onChange={(e) => {
                                    const value = e.target.value
                                        ? Number(e.target.value)
                                        : null;

                                    setData('position_id', value);
                                    updatePosition(value);
                                }}
                                className="w-full border p-2 rounded"
                            >
                                <option value="">Select Position</option>
                                {positions.map((p) => (
                                    <option key={p.id} value={p.id}>
                                        {p.name}
                                    </option>
                                ))}
                            </select>
                        </div>

                        {/* Salary */}
                        <div className="mb-3">
                            <label>Salary</label>
                            <input
                                type="number"
                                value={data.salary ?? ''}
                                onChange={(e) =>
                                    setData(
                                        'salary',
                                        e.target.value ? Number(e.target.value) : null
                                    )
                                }
                                className="w-full border p-2 rounded"
                            />
                        </div>

                        {/* Hire Date */}
                        <div className="mb-3">
                            <label>Hire Date</label>
                            <input
                                type="date"
                                value={data.hire_date}
                                onChange={(e) =>
                                    setData('hire_date', e.target.value)
                                }
                                className="w-full border p-2 rounded"
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={processing}
                            className="bg-green-600 text-white px-4 py-2 rounded"
                        >
                            {processing ? 'Updating...' : 'Update'}
                        </button>

                    </form>
                </div>
        </>
    );
}
