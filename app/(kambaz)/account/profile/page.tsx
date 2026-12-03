"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import * as client from "../client";
import { useAccountContext, type User } from "../AccountContext";

export default function Profile() {
  const [profile, setProfile] = useState<User | null>(null);
  const { currentUser, setCurrentUser } = useAccountContext();
  const router = useRouter();
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    if (!currentUser) {
      router.push("/account/signin");
      return;
    }
    // eslint-disable-next-line react-hooks/set-state-in-effect -- The lab initializes the editable profile draft in this effect.
    setProfile(currentUser);
  }, [currentUser, router]);

  const signout = async () => {
    try {
      await client.signout();
      setCurrentUser(null);
      router.push("/account/signin");
    } catch {
      setErrorMessage("Unable to sign out.");
    }
  };

  const saveProfile = async () => {
    if (!profile) return;
    try {
      const saved = await client.updateUser(profile);
      setCurrentUser(saved);
      setErrorMessage("");
    } catch {
      setErrorMessage("Unable to save the profile.");
    }
  };

  if (!profile) return null;

  return (
    <div id="wd-profile-screen" className="max-w-sm">
      {errorMessage && <p role="alert" className="mb-2 text-red-700">{errorMessage}</p>}
      <h1 className="mb-3 text-2xl font-semibold">Profile</h1>
      <input
        id="wd-username"
        placeholder="username"
        value={profile.username}
        onChange={(e) => setProfile({ ...profile, username: e.target.value })}
        className="wd-username mb-2 w-full rounded border border-neutral-300 px-3 py-2"
      />
      <input
        id="wd-password"
        placeholder="password"
        type="password"
        value={profile.password ?? ""}
        onChange={(e) => setProfile({ ...profile, password: e.target.value })}
        className="wd-password mb-2 w-full rounded border border-neutral-300 px-3 py-2"
      />
      <input
        id="wd-firstname"
        placeholder="First Name"
        value={profile.firstName ?? ""}
        onChange={(e) => setProfile({ ...profile, firstName: e.target.value })}
        className="mb-2 w-full rounded border border-neutral-300 px-3 py-2"
      />
      <input
        id="wd-lastname"
        placeholder="Last Name"
        value={profile.lastName ?? ""}
        onChange={(e) => setProfile({ ...profile, lastName: e.target.value })}
        className="mb-2 w-full rounded border border-neutral-300 px-3 py-2"
      />
      <input
        id="wd-dob"
        type="date"
        value={profile.dob?.slice(0, 10) ?? ""}
        onChange={(e) => setProfile({ ...profile, dob: e.target.value })}
        className="mb-2 w-full rounded border border-neutral-300 px-3 py-2"
      />
      <input
        id="wd-email"
        type="email"
        value={profile.email ?? ""}
        onChange={(e) => setProfile({ ...profile, email: e.target.value })}
        className="mb-2 w-full rounded border border-neutral-300 px-3 py-2"
      />
      <select
        id="wd-role"
        value={profile.role}
        onChange={(e) => setProfile({ ...profile, role: e.target.value })}
        className="mb-2 w-full rounded border border-neutral-300 bg-white px-3 py-2"
      >
        <option value="USER">User</option>
        <option value="ADMIN">Admin</option>
        <option value="FACULTY">Faculty</option>
        <option value="STUDENT">Student</option>
        <option value="TA">TA</option>
      </select>
      <button type="button" id="wd-update-profile-btn" onClick={saveProfile}
        className="mb-2 block w-full rounded bg-blue-600 px-3 py-2 text-white">
        Save
      </button>
      <button
        type="button"
        onClick={signout}
        id="wd-signout-btn"
        className="block w-full rounded bg-red-600 px-3 py-2 text-center text-white"
      >
        Sign out
      </button>
    </div>
  );
}
