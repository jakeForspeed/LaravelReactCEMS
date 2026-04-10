import { Head, Link } from '@inertiajs/react';

interface Position {
    id: number;
    name: string;
    department: {
        name: string;
    };
    base_salary: number;
}

interface Props {
    positions: Position[];
}

export default function Index({ positions }: Props) {
    return (<>
    <Head title="Positions" />
    <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">

        <div>
            <div className="p-6">
                <div className="flex justify-between mb-4">
                    <h2 className="text-xl font-bold">Positions</h2>
                    <Link
                        href="/positions/create"
                        className="bg-blue-600 text-white px-4 py-2 rounded"
                    >
                        Create Position
                    </Link>
                </div>
            </div>
            <table className="w-full border">
                <thead className="bg-gray-100">
                    <tr className="text-left">
                        <th className="p-2 border">ID</th>
                        <th className="p-2 border">Name</th>
                        <th className="p-2 border">Department</th>
                        <th className="p-2 border">Base Salary</th>
                        <th className="p-2 border">Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {positions.map((position) => (
                        <tr key={position.id}>
                            <td className="p-2 border">{position.id}</td>

                            <td className="p-2 border">{position.name}</td>

                            <td className="p-2 border">
                                {position.department?.name}
                            </td>

                            <td className="p-2 border">
                                {position.base_salary}
                            </td>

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
