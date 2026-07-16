import { useForm } from "react-hook-form";
function App() {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitSuccessful, isSubmitted },
  } = useForm({
    defaultValues: { username: "", email: "", password: "" },
    mode: "onBlur",
  });
  const submit = (data) => {
    console.log(data);
  };
  // console.log(watch("username"));
  return (
    <form onSubmit={handleSubmit(submit)}>
      <label>
        Username
        <input
          type='text'
          {...register("username", { required: "Username is required" })}
        />
        {errors.username && <span>{errors.username.message}</span>}
      </label>
      <label>
        Email
        <input
          type='email'
          {...register("email", { required: "Email is required" })}
        />
        {errors.email && <span>{errors.email.message}</span>}
      </label>
      <label>
        Password
        <input
          type='password'
          {...register("password", { required: "Password is required" })}
        />
        {errors.password && <span>{errors.password.message}</span>}
      </label>
      <button type='submit'>Submit</button>
    </form>
  );
}

export default App;
