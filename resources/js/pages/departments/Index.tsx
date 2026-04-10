import { Head } from '@inertiajs/react';


interface Department {
    id: number;
    name: string;
    description: string;
}

interface Props {
    departments: Department[];
}

export default function Index({ departments }: Props) {



    return (<>
        <Head title="Departments" />
        <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
            <div className="p-6">
                <div className="flex justify-between mb-4">
                    <h2 className="text-xl font-bold">Departments</h2>
                    <a
                        href="/departments/create"
                        className="bg-blue-600 text-white px-4 py-2 rounded"
                    >
                        Create Department
                    </a>
                </div>
                <table className="w-full border">
                    <thead className="bg-gray-100">
                        <tr className="text-left">
                            <th className="p-2 border">ID</th>
                            <th className="p-2 border">Name</th>
                            <th className="p-2 border">Description</th>
                            <th className="p-2 border">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {departments.map((department) => (
                            <tr key={department.id}>
                                <td className="p-2 border">{department.id}</td>
                                <td className="p-2 border">{department.name}</td>
                                <td className="p-2 border">{department.description}</td>
                                <td className="p-2 border space-x-2">
                                    <a href="#" className="text-blue-600">
                                        Edit
                                    </a>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    </>);
}
