import {
  useGetFlightsQuery,
  useAddFlightMutation,
  useUpdateFlightMutation,
  useDeleteFlightMutation,
} from "../service/api";
import { useState } from "react";

function Flights() {
  const { data: flights = [], isLoading } = useGetFlightsQuery();
  const [addFlight] = useAddFlightMutation();
  const [updateFlight] = useUpdateFlightMutation();
  const [deleteFlight] = useDeleteFlightMutation();

  const [form, setForm] = useState({
    id: null,
    flightNum: "",
    flightCompany: "",
    departureTime: "",
    arrivalTime: "",
  });

  if (isLoading) return <h2 className="text-white text-xl">Loading...</h2>;

  const formatDate = (date) => {
    const d = new Date(date);
    const day = String(d.getDate()).padStart(2, "0");
    const month = String(d.getMonth() + 1).padStart(2, "0");
    const year = d.getFullYear();
    const hours = String(d.getHours()).padStart(2, "0");
    const minutes = String(d.getMinutes()).padStart(2, "0");
    return `${day}/${month}/${year} ${hours}:${minutes}`;
  };

  const handleEdit = (flight) => {
    setForm({
      id: flight.id,
      flightNum: flight.flightNum,
      flightCompany: flight.flightCompany,
      departureTime: flight.departureTime,
      arrivalTime: flight.arrivalTime,
    });
  };

const handleSubmit = () => {
  const payload = {
    flightNum: form.flightNum,
    flightCompany: form.flightCompany,
    departureTime: new Date(form.departureTime).toISOString(),
    arrivalTime: new Date(form.arrivalTime).toISOString(),
  };

  if (form.id) {
    updateFlight({ id: form.id, ...payload });
  } else {
    addFlight(payload);
  }

  setForm({
    id: null,
    flightNum: "",
    flightCompany: "",
    departureTime: "",
    arrivalTime: "",
  });
};


  return (
    <div className="space-y-6 p-6 bg-slate-900 min-h-screen">
      <h1 className="text-2xl font-bold text-white">Flights</h1>

      <div className="bg-slate-800 p-4 rounded-md flex flex-wrap gap-3">
        <input
          className="input px-3 py-2 rounded-md text-black flex-1 min-w-10"
          placeholder="Flight Num"
          value={form.flightNum}
          onChange={(e) => setForm({ ...form, flightNum: e.target.value })}
        />
        <input
          className="input px-3 py-2 rounded-md text-black flex-1 min-w-10"
          placeholder="Company"
          value={form.flightCompany}
          onChange={(e) => setForm({ ...form, flightCompany: e.target.value })}
        />
        <input
          type="datetime-local"
          className="input px-3 py-2 rounded-md text-black"
          value={form.departureTime}
          onChange={(e) => setForm({ ...form, departureTime: e.target.value })}
        />
        <input
          type="datetime-local"
          className="input px-3 py-2 rounded-md text-black"
          value={form.arrivalTime}
          onChange={(e) => setForm({ ...form, arrivalTime: e.target.value })}
        />

        <button
          onClick={handleSubmit}
          className="bg-emerald-600 px-4 py-2 rounded-md hover:bg-emerald-500 transition"
        >
          {form.id ? "Update" : "Add"}
        </button>
      </div>

      <table className="w-full bg-slate-800 text-white rounded-md overflow-hidden shadow-lg">
        <thead className="bg-slate-700">
          <tr>
            <th className="p-2">ID</th>
            <th className="p-2">Flight</th>
            <th className="p-2">Company</th>
            <th className="p-2">Departure</th>
            <th className="p-2">Arrival</th>
            <th className="p-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {flights.map((f) => (
            <tr
              key={f.id}
              className="border-b border-slate-700 hover:bg-slate-700"
            >
              <td className="p-2 text-center">{f.id}</td>
              <td className="p-2 text-center">{f.flightNum}</td>
              <td className="p-2 text-center">{f.flightCompany}</td>
              <td className="p-2 text-center">{formatDate(f.departureTime)}</td>
              <td className="p-2 text-center">{formatDate(f.arrivalTime)}</td>
              <td className="p-2 text-center flex justify-center gap-2">
                <button
                  onClick={() => handleEdit(f)}
                  className="bg-blue-600 px-3 py-1 rounded hover:bg-blue-500 transition"
                >
                  Edit
                </button>
                <button
                  onClick={() => deleteFlight(f.id)}
                  className="bg-red-600 px-3 py-1 rounded hover:bg-red-500 transition"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Flights;
