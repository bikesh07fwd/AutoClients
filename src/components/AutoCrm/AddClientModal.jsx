// src/components/AutoCRM/AddClientModal.jsx
import React, { useState } from "react";

const AddClientModal = ({ onClose, onSave }) => {
  const [form, setForm] = useState({
    name: "",
    company: "",
    email: "",
    status: "Lead",
    lastContact: new Date().toISOString().split("T")[0],
    tags: [],
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleTags = (e) => {
    setForm({ ...form, tags: e.target.value.split(",") });
  };

  const handleSubmit = () => {
    onSave(form);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md">
        <h2 className="text-xl font-semibold mb-4">Add New Client</h2>

        <input
          name="name"
          placeholder="Client Name"
          onChange={handleChange}
          className="w-full mb-3 p-2 border rounded"
        />
        <input
          name="company"
          placeholder="Company"
          onChange={handleChange}
          className="w-full mb-3 p-2 border rounded"
        />
        <input
          name="email"
          placeholder="Email"
          onChange={handleChange}
          className="w-full mb-3 p-2 border rounded"
        />
        <select
          name="status"
          onChange={handleChange}
          className="w-full mb-3 p-2 border rounded"
        >
          <option>Lead</option>
          <option>Interested</option>
          <option>Not Interested</option>
        </select>
        <input
          name="tags"
          placeholder="Tags (comma separated)"
          onChange={handleTags}
          className="w-full mb-3 p-2 border rounded"
        />

        <div className="flex justify-end gap-2 mt-4">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddClientModal;
