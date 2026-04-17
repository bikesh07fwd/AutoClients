import React from "react";
import ClientCard from "./ClientCard";

const ClientList = ({ clients }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {clients.map((client) => (
        <ClientCard key={client.id} client={client} />
      ))}
    </div>
  );
};

export default ClientList;
