import { Head, useForm } from '@inertiajs/react';
import axios from 'axios';
import { useState } from 'react';

// Types
interface Department {
    id: number;
    name: string;
}

interface Role {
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

interface Props {
    departments: Department[];
    roles: Role[];
}

export default function Create({ departments, roles }: Props) {
    const breadcrumbs = [
        { title: 'Employees/Create', href: '/employees/create' }
    ];

    // 🔥 React state (instead of ref)
    const [positions, setPositions] = useState<Position[]>([]);
    const [managers, setManagers] = useState<Manager[]>([]);

    // Form
    const { data, setData, post, processing, errors } = useForm({
        name: '',
        email: '',
        password: '',
        role: '',
        department_id: null as number | null,
        position_id: null as number | null,
        manager_id: null as number | null,
        salary: null as number | null,
        hire_date: ''
    });

    // 🔥 Load positions + managers
    const onDepartmentChange = async (departmentId: number | null) => {
        if (!departmentId) return;

        try {
            const [posRes, mgrRes] = await Promise.all([
                axios.get(`/api/departments/${departmentId}/positions`),
                axios.get(`/api/departments/${departmentId}/managers`)
            ]);

            setPositions(posRes.data);
            setManagers(mgrRes.data);

            setData('position_id', null);
            setData('manager_id', null);
        } catch (error) {
            console.error(error);
        }
    };

    // 🔥 Auto salary
    const onPositionChange = (positionId: number | null) => {
        const pos = positions.find(p => p.id === positionId);
        if (pos) {
            setData('salary', pos.base_salary);
        }
    };

    // Submit
    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        post('/employees');
    };

    return (
        <>
            <Head title="Create Employee" />

                <div className="p-6 max-w-xl">

                    <h2 className="text-xl font-bold mb-4">Create Employee</h2>

                    <form onSubmit={submit}>

                        {/* Name */}
                        <div className="mb-3">
                            <label>Name</label>
                            <input
                                value={data.name}
                                onChange={(e) => setData('name', e.target.value)}
                                className="w-full border p-2 rounded"
                            />
                            {errors.name && (
                                <div className="text-red-500 text-sm">
                                    {errors.name}
                                </div>
                            )}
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
                            {errors.email && (
                                <div className="text-red-500 text-sm">
                                    {errors.email}
                                </div>
                            )}
                        </div>

                        {/* Password */}
                        <div className="mb-3">
                            <label>Password</label>
                            <input
                                type="password"
                                value={data.password}
                                onChange={(e) => setData('password', e.target.value)}
                                className="w-full border p-2 rounded"
                            />
                            {errors.password && (
                                <div className="text-red-500 text-sm">
                                    {errors.password}
                                </div>
                            )}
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
                                {roles.map((role) => (
                                    <option key={role.name} value={role.name}>
                                        {role.name}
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
                                    onDepartmentChange(value);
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
                                    onPositionChange(value);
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
                            {processing ? 'Saving...' : 'Save'}
                        </button>

                    </form>
                </div>
        </>
    );
}
