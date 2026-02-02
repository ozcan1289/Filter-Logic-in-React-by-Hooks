import initialUsers from "./users";
import { useState } from "react";
import CloseIcon from "./icons/icons";

export default function FilterForm() {
  const [search, setSearch] = useState<string>("");
  const [input, setInput] = useState<string>("");
  const [users, setUsers] = useState(initialUsers);

  

  const handleDelete = (id: number) => {
    setUsers(prev => prev.filter(user => user.id !== id));
  };

  const filteredUsers =
    input === "__ALL__"
      ? users
      : users.filter(user =>
          user.name.toLowerCase().includes(input.toLowerCase())
        );

  return (
    <>
      <input
        className="border border-gray-300 bg-gray-200 p-2 rounded w-sm shadow focus:outline-none focus:ring-2 focus:ring-blue-500 mb-2"
        placeholder="Ara..."
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <button
        className="bg-blue-500 text-white p-2 rounded w-sm shadow"
        onClick={() => setInput(search)}
      >
        Ara
      </button>

      <button
        className="bg-blue-500 text-white p-2 rounded w-sm shadow"
        onClick={() => setInput("__ALL__")}
      >
        Hepsini Göster
      </button>

      <div className="flex flex-col gap-2">
        {input !== "" &&
          filteredUsers.map(user => (
            <div
              key={user.id}
              className="border border-gray-300 bg-gray-200 p-2 rounded w-sm shadow flex justify-between items-center hover:scale-105 transition-all duration-200"
            >
              {user.name}
              <CloseIcon
                className="cursor-pointer hover:scale-125 transition-all duration-200"
                onClick={() => handleDelete(user.id)}
              />
            </div>
          ))}
      </div>
    </>
  );
}
