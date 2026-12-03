"use client";

import { useEffect, useState } from "react";
import { FaPlus } from "react-icons/fa";
import * as client from "../../(kambaz)/account/client";
import type { User } from "../../(kambaz)/account/AccountContext";
import PeopleDetails from "../../(kambaz)/courses/[cid]/people/Details";

export default function Users() {
  const [users, setUsers] = useState<User[]>([]);
  const [role, setRole] = useState("");
  const [name, setName] = useState("");
  const [showUserId, setShowUserId] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const next = role
          ? await client.findUsersByRole(role)
          : name
            ? await client.findUsersByPartialName(name)
            : await client.findAllUsers();
        if (!ignore) {
          setUsers(next);
          setErrorMessage("");
        }
      } catch {
        if (!ignore) setErrorMessage("Unable to load users.");
      }
    };
    let ignore = false;
    if (!showUserId) void fetchUsers();
    return () => { ignore = true; };
  }, [name, role, showUserId]);

  const createUser = async () => {
    try {
      const user = await client.createUser({
        firstName: "New",
        lastName: `User ${users.length + 1}`,
        username: `newuser${Date.now()}`,
        password: "password123",
        section: "S101",
        role: "STUDENT",
      });
      setRole("");
      setName("");
      setUsers([...users, user]);
      setErrorMessage("");
    } catch {
      setErrorMessage("Unable to create a user.");
    }
  };

  return (
    <section id="wd-lab6-users">
      <button type="button" onClick={() => void createUser()} className="wd-add-people float-end rounded bg-red-600 px-3 py-1.5 text-sm text-white">
        <FaPlus className="me-2 inline" />
        Users
      </button>
      <h3>Users</h3>
      <input aria-label="Search people" onChange={(e) => { setName(e.target.value); setRole(""); }} value={name} placeholder="Search people" className="wd-filter-by-name me-2 mb-2 w-1/4 rounded border border-neutral-300 px-2 py-1" />
      <select aria-label="Filter by role" onChange={(e) => { setRole(e.target.value); setName(""); }} value={role} className="wd-select-role mb-2 w-1/4 rounded border border-neutral-300 px-2 py-1">
        <option value="">All Roles</option>
        <option value="STUDENT">Students</option>
        <option value="TA">Assistants</option>
        <option value="FACULTY">Faculty</option>
        <option value="ADMIN">Administrators</option>
      </select>
      {errorMessage && <p role="alert" className="text-red-700">{errorMessage}</p>}
      {showUserId && <PeopleDetails uid={showUserId} canManage onClose={() => setShowUserId(null)} />}
      <table className="w-full border-collapse text-left text-sm">
        <thead>
          <tr className="border-b border-neutral-300">
            <th className="p-2">Name</th>
            <th className="p-2">Role</th>
            <th className="p-2">Email</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user._id} className="odd:bg-neutral-50">
              <td className="p-2">
                <button type="button" className="text-red-700" onClick={() => setShowUserId(user._id)}>
                  {`${user.firstName ?? ""} ${user.lastName ?? ""}`.trim() || user.username}
                </button>
              </td>
              <td className="p-2">{user.role}</td>
              <td className="p-2">{user.email}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
