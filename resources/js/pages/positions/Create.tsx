import { Head, useForm } from '@inertiajs/react';

interface Department {
    id: number;
    name: string;
}

interface Props {
    departments: Department[];
}

export default function Create({ departments }: Props) {

    const { data, setData, post, reset, processing, errors } = useForm({
        department_id: null as number | null,
        name: '',
        base_salary: null as number | null,
    });

    const submit = (e: React.FormEvent) => {
        e.preventDefault();

        post('/positions', {
            onSuccess: () => {
                reset();
            },
        });
    };

    return (<>

<Head title="Positions" />

                <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">

                    <div className="p-6 max-w-xl">
                        <h2 className="text-xl font-bold mb-4">Create Position</h2>

                        <form onSubmit={submit}>

                            {/* Department */}
                            <div className="mb-3">
                                <label>Department</label>

                                <select
                                    value={data.department_id ?? ''}
                                    onChange={(e) =>
                                        setData(
                                            'department_id',
                                            e.target.value ? Number(e.target.value) : null
                                        )
                                    }
                                    className="w-full border p-2 rounded"
                                >
                                    <option value="">Select Department</option>

                                    {departments.map((department) => (
                                        <option
                                            key={department.id}
                                            value={department.id}
                                        >
                                            {department.name}
                                        </option>
                                    ))}
                                </select>

                                {errors.department_id && (
                                    <span className="text-red-500">
                                        {errors.department_id}
                                    </span>
                                )}
                            </div>

                            {/* Position Name */}
                            <div className="mb-3">
                                <label>Position Name</label>

                                <input
                                    type="text"
                                    value={data.name}
                                    onChange={(e) => setData('name', e.target.value)}
                                    className="w-full border p-2 rounded"
                                />

                                {errors.name && (
                                    <span className="text-red-500">
                                        {errors.name}
                                    </span>
                                )}
                            </div>

                            {/* Base Salary */}
                            <div className="mb-3">
                                <label>Base Salary</label>

                                <input
                                    type="number"
                                    value={data.base_salary ?? ''}
                                    onChange={(e) =>
                                        setData(
                                            'base_salary',
                                            e.target.value ? Number(e.target.value) : null
                                        )
                                    }
                                    className="w-full border p-2 rounded"
                                />

                                {errors.base_salary && (
                                    <span className="text-red-500">
                                        {errors.base_salary}
                                    </span>
                                )}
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

                </div>

    </>)


}
