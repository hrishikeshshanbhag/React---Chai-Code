import { useState } from "react";
import UserCard from "../components/UserCard";

function App() {
  const [user, setUser] = useState({});
  const [error, setError] = useState("");
  const fetchUsers = () => {
    const controller = new AbortController();
    const getUser = async () => {
      try {
        const response = await fetch(
          "https://api.freeapi.app/api/v1/public/randomusers",
          { signal: controller.signal },
        );
        if (!response.ok) throw new Error("Unable to fetch a user right now.");
        const data = await response.json();
        setUser(data.data);
      } catch (error) {
        if (error.name !== "AbortError") {
          setError(error.message);
        }
      }
    };
    getUser();
    return () => {
      controller.abort();
    };
  };

  return (
    <div className='min-h-screen bg-slate-100 px-6 py-10'>
      <div className='mx-auto max-w-7xl'>
        <div className='mb-8 flex flex-col items-center gap-4'>
          <h1 className='text-4xl font-bold text-slate-800'>Random Users</h1>

          <button
            onClick={fetchUsers}
            className='rounded-lg bg-indigo-600 px-6 py-3 font-medium text-white transition hover:bg-indigo-700 active:scale-95'
          >
            Get Users
          </button>

          {error && (
            <p className='rounded-md bg-red-100 px-4 py-2 text-red-600'>
              {error}
            </p>
          )}
        </div>

        <div className='grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3'>
          {user.data?.map((item) => (
            <UserCard
              key={item.id}
              image={item.picture.large}
              firstName={item.name.first}
              lastName={item.name.last}
              title={item.name.title}
              gender={item.gender}
              email={item.email}
              phone={item.phone}
              city={item.location.city}
              state={item.location.state}
              country={item.location.country}
              age={item.dob.age}
              nationality={item.nat}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;
