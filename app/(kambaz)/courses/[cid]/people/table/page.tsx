"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { emptyUser, useAccountContext, type User } from "../../../../account/AccountContext";
import * as client from "../../../client";
import { createPerson } from "../../../peopleClient";
import PeopleTable from "../Table";

export default function PeopleTablePage() {
  const params = useParams<{ cid: string }>();
  const cid = params.cid ?? "RS101";
  const [users, setUsers] = useState<User[]>([]);
  const [user, setUser] = useState(emptyUser);
  const { currentUser } = useAccountContext();
  const canManage = currentUser?.role === "FACULTY" || currentUser?.role === "ADMIN";

  useEffect(() => {
    const fetchUsers = async () => setUsers(await client.findUsersForCourse(cid));
    void fetchUsers();
  }, [cid]);

  const fetchUsers = async () => {
    const enrolled = await client.findUsersForCourse(cid);
    setUsers(enrolled);
  };

  const addUser = async () => {
    if (!user.firstName.trim() || !user.lastName.trim()) return;
    const created = await createPerson(cid, user);
    setUsers([...users, created]);
    setUser(emptyUser);
  };

  return (
    <>
      {canManage && (
        <div className="mb-3 flex flex-wrap items-center gap-2">
          <input
            id="wd-user-first-name"
            placeholder="First name"
            className="rounded border border-neutral-300 px-3 py-1.5"
            value={user.firstName}
            onChange={(e) => setUser({ ...user, firstName: e.target.value })}
          />
          <input
            id="wd-user-last-name"
            placeholder="Last name"
            className="rounded border border-neutral-300 px-3 py-1.5"
            value={user.lastName}
            onChange={(e) => setUser({ ...user, lastName: e.target.value })}
          />
          <button
            id="wd-add-user-click"
            type="button"
            className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white"
            onClick={addUser}
          >
            Add
          </button>
        </div>
      )}
      <PeopleTable users={users} fetchUsers={() => void fetchUsers()} canManage={canManage} />
    </>
  );
}
