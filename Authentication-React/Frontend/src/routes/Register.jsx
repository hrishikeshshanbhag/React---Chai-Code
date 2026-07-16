import { createFileRoute } from "@tanstack/react-router";
import { useForm } from "react-hook-form";
import { authService } from "../services/authService.js";
export const Route = createFileRoute("/Register")({ component: Register });

function Register() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: { name: "", email: "", password: "" },
    mode: "onBlur",
  });
  const submitRegisterForm = async (data) => {
    const result = await authService.register(data);
    console.log(result);
  };
  return (
    <main className='min-h-screen bg-slate-100 px-4 py-12 text-slate-900'>
      <form
        onSubmit={handleSubmit(submitRegisterForm)}
        className='mx-auto max-w-md rounded-lg border border-slate-200 bg-white p-6 shadow-sm'
      >
        <div className='mb-6'>
          <h1 className='text-2xl font-bold text-slate-950'>Register</h1>
          <p className='mt-2 text-sm text-slate-600'>
            Create your account to get started.
          </p>
        </div>
        <div className='mb-4'>
          <label
            htmlFor='name'
            className='mb-2 block text-sm font-medium text-slate-700'
          >
            Name
          </label>
          <input
            type='text'
            className='w-full rounded-md border border-slate-300 px-3 py-2 text-slate-900 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100'
            {...register("name", { required: "Name is required" })}
          />
          {errors.name && (
            <span className='mt-2 block text-sm text-red-600'>
              Error with name
            </span>
          )}
        </div>
        <div className='mb-4'>
          <label
            htmlFor='email'
            className='mb-2 block text-sm font-medium text-slate-700'
          >
            Email
          </label>
          <input
            type='email'
            className='w-full rounded-md border border-slate-300 px-3 py-2 text-slate-900 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100'
            {...register("email", {
              required: "Email is required",
              pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
            })}
          />
          {errors.email && (
            <span className='mt-2 block text-sm text-red-600'>
              Error with email
            </span>
          )}
        </div>
        <div className='mb-6'>
          <label
            htmlFor='password'
            className='mb-2 block text-sm font-medium text-slate-700'
          >
            Password
          </label>
          <input
            type='password'
            className='w-full rounded-md border border-slate-300 px-3 py-2 text-slate-900 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100'
            {...register("password", { required: "Password" })}
          />
          {errors.password && (
            <span className='mt-2 block text-sm text-red-600'>
              error with password
            </span>
          )}
        </div>
        <button
          type='submit'
          className='w-full rounded-md bg-indigo-600 px-4 py-2.5 font-semibold text-white transition hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-300'
        >
          Submit
        </button>
      </form>
    </main>
  );
}
