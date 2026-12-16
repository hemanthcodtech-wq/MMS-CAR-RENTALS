import { useState, useEffect } from 'react';
import { KeyRound, Save, Check, Loader2 } from 'lucide-react';
import { useData } from '../context/DataContext';

export default function AdminSelfDriveFleets() {
  const { fleets, updateFleet } = useData();
  const [rates, setRates] = useState({});
  const [savingId, setSavingId] = useState(null);
  const [savedId, setSavedId] = useState(null);

  const selfDriveCars = (fleets || []).filter(
    (v) =>
      v.category !== 'Tempo Traveller' &&
      !String(v.name || '').toLowerCase().includes('bus') &&
      !String(v.name || '').toLowerCase().includes('tempo')
  );

  useEffect(() => {
    const initial = {};
    selfDriveCars.forEach((car) => {
      initial[car.id] = {
        hourly: car.self_drive_hourly || '',
        daily: car.self_drive_daily || '',
      };
    });
    setRates(initial);
  }, [fleets]);

  const handleChange = (id, field, value) => {
    setRates((prev) => ({
      ...prev,
      [id]: {
        ...(prev[id] || { hourly: '', daily: '' }),
        [field]: value,
      },
    }));
  };

  const handleSave = async (car) => {
    setSavingId(car.id);
    const current = rates[car.id] || { hourly: '', daily: '' };
    try {
      const apiBase = import.meta.env.PROD ? 'https://mms-car-rentals-3cor.vercel.app/api' : '/api';
      const res = await fetch(`${apiBase}/content/fleets/${car.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          self_drive_hourly: current.hourly,
          self_drive_daily: current.daily,
        }),
      });
      if (res.ok) {
        setSavedId(car.id);
        setTimeout(() => setSavedId(null), 2500);
      }
    } finally {
      setSavingId(null);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-2">
            <KeyRound className="w-6 h-6 text-amber-400" />
            Self-Drive Fleets ({selfDriveCars.length})
          </h1>
          <p className="text-sm text-slate-300 mt-1">
            Set per-hour and per-day self-drive rental prices for your cars.
          </p>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold uppercase tracking-wider text-slate-500">
              <th className="py-3.5 px-4">Vehicle</th>
              <th className="py-3.5 px-4">Category</th>
              <th className="py-3.5 px-4">Seats</th>
              <th className="py-3.5 px-4">Per Hour Price (₹)</th>
              <th className="py-3.5 px-4">Per Day Price (₹)</th>
              <th className="py-3.5 px-4 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-sm">
            {selfDriveCars.map((car) => {
              const val = rates[car.id] || { hourly: '', daily: '' };
              const isSaving = savingId === car.id;
              const isSaved = savedId === car.id;
              return (
                <tr key={car.id} className="hover:bg-slate-50/70">
                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={car.image}
                        alt={car.name}
                        className="w-14 h-10 rounded-lg object-cover border border-slate-200 bg-slate-100"
                      />
                      <span className="font-semibold text-slate-800">{car.name}</span>
                    </div>
                  </td>
                  <td className="py-3.5 px-4 text-slate-600">{car.category}</td>
                  <td className="py-3.5 px-4 text-slate-600">{car.seats}</td>
                  <td className="py-3.5 px-4">
                    <input
                      type="text"
                      placeholder="e.g. ₹250/hr"
                      value={val.hourly}
                      onChange={(e) => handleChange(car.id, 'hourly', e.target.value)}
                      className="w-36 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-amber-500 focus:outline-none"
                    />
                  </td>
                  <td className="py-3.5 px-4">
                    <input
                      type="text"
                      placeholder="e.g. ₹2,200/day"
                      value={val.daily}
                      onChange={(e) => handleChange(car.id, 'daily', e.target.value)}
                      className="w-36 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-amber-500 focus:outline-none"
                    />
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    <button
                      type="button"
                      disabled={isSaving}
                      onClick={() => handleSave(car)}
                      className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-1.5 text-xs font-semibold transition-colors ${
                        isSaved
                          ? 'bg-emerald-600 text-white'
                          : 'bg-slate-900 text-white hover:bg-slate-800'
                      }`}
                    >
                      {isSaved ? (
                        <>
                          <Check className="w-3.5 h-3.5" /> Saved
                        </>
                      ) : isSaving ? (
                        <>
                          <Loader2 className="w-3.5 h-3.5 animate-spin" /> Saving...
                        </>
                      ) : (
                        <>
                          <Save className="w-3.5 h-3.5" /> Save
                        </>
                      )}
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
