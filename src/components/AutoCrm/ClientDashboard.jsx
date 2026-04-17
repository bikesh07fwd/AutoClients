import React, { useState } from "react";
import ClientList from "./ClientList";
import AddClientModal from "./AddClientModal";
import dummyData from "./dummyData";

const ClientDashboard = () => {
  const [clients, setClients] = useState(dummyData);
  const [showModal, setShowModal] = useState(false);

  const handleAddClient = (newClient) => {
    setClients((prev) => [...prev, { ...newClient, id: Date.now() }]);
    setShowModal(false);
  };

  return (
    <div className="p-6 max-w-5xl mx-auto relative">
      <h1 className="text-2xl font-bold mb-4">🧭 Client CRM Dashboard</h1>
      <ClientList clients={clients} />

      <button
        onClick={() => setShowModal(true)}
        className="fixed bottom-6 right-6 bg-blue-600 text-white px-4 py-2 rounded-full shadow-lg hover:bg-blue-700"
      >
        + Add Client
      </button>

      {showModal && (
        <AddClientModal
          onClose={() => setShowModal(false)}
          onSave={handleAddClient}
        />
      )}
    </div>
  );
};

export default ClientDashboard;
