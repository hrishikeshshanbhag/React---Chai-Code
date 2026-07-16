import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { authService } from "../services/authService";
export const Route = createFileRoute("/Profile")({
  component: ProfileComponent,
});

export function ProfileComponent() {
  const [user, setUser] = useState({});
  useEffect(() => {
    async function getUser() {
      const user = await authService.getProfile();
      setUser(user);
    }
    getUser();
  }, []);
  return (
    <main className='min-h-screen bg-slate-100 px-4 py-12 text-slate-900'>
      {Object.keys(user).length === 0 ? (
        <section className='mx-auto max-w-md rounded-lg border border-slate-200 bg-white p-6 shadow-sm'>
          <p className='text-sm font-medium uppercase tracking-wide text-indigo-600'>
            Profile
          </p>
          <h1 className='mt-3 text-2xl font-bold text-slate-950'>
            Name: {user.name}
          </h1>
          <p className='mt-2 text-base text-slate-600'>Email: {user.email}</p>
        </section>
      ) : (
        <section className='mx-auto max-w-md rounded-lg border border-amber-200 bg-amber-50 p-6 text-center text-amber-900 shadow-sm'>
          Please login to view profile
        </section>
      )}
    </main>
  );
}
