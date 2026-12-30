import { consults } from '@/lib/consults';

export default function Dashboard() {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Cereri de consultație</h1>
      <div className="space-y-3">
        {consults.map(c => (
          <div key={c.id} className="bg-white p-4 rounded shadow">
            <div className="flex justify-between">
              <div>
                <p className="font-medium">{c.patient} · {c.specialty}</p>
                <p className="text-sm text-gray-600">{c.preferredTime} · {c.location}</p>
              </div>
              <span className={`text-xs px-2 py-1 rounded ${c.status === 'requested' ? 'bg-yellow-100' : 'bg-green-100'}`}>
                {c.status}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
