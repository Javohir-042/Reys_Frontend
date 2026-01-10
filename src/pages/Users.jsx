import { useState } from "react";
import {
  useGetUsersQuery,
  useBookUserMutation,
  useUpdateUserMutation,
  useDeleteUserMutation,
} from "../service/api";

export default function Users() {
  const { data: users = [], isLoading } = useGetUsersQuery();
  const [bookUser] = useBookUserMutation();
  const [updateUser] = useUpdateUserMutation();
  const [deleteUser] = useDeleteUserMutation();

  const [form, setForm] = useState({
    id: null,
    userName: "",
    age: "",
    country: "",
    flightId: "",
  });

  const handleSubmit = async () => {
    try {
      if (form.id) {
        await updateUser(form).unwrap();
      } else {
        const { id, ...payload } = form; 
        await bookUser(payload).unwrap();
      }


      setForm({ id: null, userName: "", age: "", country: "", flightId: "" });
    } catch (err) {
      console.error("Error:", err);
      alert("Something went wrong! Check console.");
    }
  };

  const handleEdit = (user) => setForm(user);

  if (isLoading)
    return (
      <h2 className="text-white text-2xl text-center mt-20">Loading...</h2>
    );

  return (
    <div className="min-h-screen bg-slate-900 p-6 space-y-6">
      <h1 className="text-3xl font-bold text-white">Users Management</h1>

      {/* Form */}
      <div className="bg-slate-400 p-4 rounded-md flex flex-wrap gap-3">
        <input
          className="px-3 py-2 rounded-md text-black flex-1 min-w-30"
          placeholder="Name"
          value={form.userName}
          onChange={(e) => setForm({ ...form, userName: e.target.value })}
        />
        <input
          className="px-3 py-2 rounded-md text-black w-24"
          type="number"
          placeholder="Age"
          value={form.age}
          onChange={(e) => setForm({ ...form, age: +e.target.value })}
        />
        <input
          className="px-3 py-2 rounded-md text-black flex-1 min-w-30"
          placeholder="Country"
          value={form.country}
          onChange={(e) => setForm({ ...form, country: e.target.value })}
        />
        <input
          className="px-3 py-2 rounded-md text-black w-24"
          type="number"
          placeholder="Flight ID"
          value={form.flightId}
          onChange={(e) => setForm({ ...form, flightId: +e.target.value })}
        />

        <button
          onClick={handleSubmit}
          className="bg-emerald-600 px-5 py-2 rounded-md hover:bg-emerald-500 transition"
        >
          {form.id ? "Update" : "Add"}
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full bg-slate-800 text-white rounded-md overflow-hidden shadow-lg">
          <thead className="bg-slate-700">
            <tr>
              <th className="p-2">ID</th>
              <th className="p-2">Name</th>
              <th className="p-2">Age</th>
              <th className="p-2">Country</th>
              <th className="p-2">Flight ID</th>
              <th className="p-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr
                key={u.id}
                className="border-b border-slate-700 hover:bg-slate-700 transition"
              >
                <td className="p-2 text-center">{u.id}</td>
                <td className="p-2 text-center">{u.userName}</td>
                <td className="p-2 text-center">{u.age}</td>
                <td className="p-2 text-center">{u.country}</td>
                <td className="p-2 text-center">{u.flightId}</td>
                <td className="p-2 text-center flex justify-center gap-2">
                  <button
                    onClick={() => handleEdit(u)}
                    className="bg-blue-600 px-3 py-1 rounded hover:bg-blue-500 transition"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => deleteUser(u.id)}
                    className="bg-red-600 px-3 py-1 rounded hover:bg-red-500 transition"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
            {users.length === 0 && (
              <tr>
                <td colSpan="6" className="text-center p-4 text-gray-300">
                  No users found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
