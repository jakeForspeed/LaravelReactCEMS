import { Head, useForm } from '@inertiajs/react';


interface Department {
    id: number;
    name: string;
    description: string;
}

interface Props {
    departments: Department[];
}

export default function Create() {

    const { data, setData, post, reset, processing, errors } = useForm({
        name: '',
        description: '',
    });

    const submit = (e: React.FormEvent) => {
        e.preventDefault();

        post('/departments', {
            onSuccess: () => {
                reset();
            },
        });
    };

    return (<>
        <Head title="Departments" />
        <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
            <div className="p-6 max-w-xl">
                <h2 className="text-xl font-bold mb-4">Create Department</h2>
                <form onSubmit={submit}>
                    <div className="mb-4">
                        <label className="block mb-1">Name</label>
                        <input
                            type="text"
                            value={data.name}
                            onChange={(e) => setData('name', e.target.value)}
                            className="w-full border p-2 rounded"
                        />
                        {errors.name && (
                            <span className="text-red-500">{errors.name}</span>
                        )}
                    </div>
                    <div className="mb-4">
                        <label className="block mb-1">Description</label>
                        <textarea
                            value={data.description}
                            onChange={(e) => setData('description', e.target.value)}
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
        </div>
    </>);
}
