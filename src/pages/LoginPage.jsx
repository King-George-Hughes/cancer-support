import { useForm } from "react-hook-form";
import { Link, Navigate } from "react-router-dom";
import { logo2 } from "../assets";
import ErrorMessage from "../components/ErrorMessage";
import Spinner from "../components/Spinner";
import { useLogin } from "../hooks/auth-hook";
import { useStateContext } from "../providers/ContextProvider";

const LoginPage = () => {
  const { token } = useStateContext();
  const { loginMutation, isLoggingIn } = useLogin();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    const formData = new FormData();

    formData.append("email", data.email);
    formData.append("password", data.password);

    loginMutation(formData, {
      onSettled: () => {
        reset();
      },
    });
  };

  if (token) return <Navigate to="/dashboard" />;

  return (
    <section className="flex min-h-[calc(100vh-72px)] items-center justify-center bg-sand-50 px-4 py-16">
      <div className="card w-full max-w-md p-8 md:p-10">
        <div className="text-center">
          <img className="mx-auto h-20 w-20 rounded-2xl" src={logo2} alt="CSNF" />
          <h1 className="heading-md mt-6">Welcome back</h1>
          <p className="mt-2 text-ink-soft">Log in to manage events and updates.</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="mt-8 space-y-5" noValidate>
          <div>
            <label htmlFor="email" className="field-label">
              Email address
            </label>
            <input
              {...register("email", {
                required: "Email is required!",
                pattern: {
                  value: /\S+@\S+\.\S+/,
                  message: "Please provide a valid email address!",
                },
              })}
              id="email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              className="field-input"
            />
            <ErrorMessage>{errors.email?.message}</ErrorMessage>
          </div>

          <div>
            <label htmlFor="password" className="field-label">
              Password
            </label>
            <input
              {...register("password", {
                required: "Password field is required!",
                minLength: {
                  value: 6,
                  message: "Password should be at least 6 characters!",
                },
              })}
              id="password"
              type="password"
              autoComplete="current-password"
              placeholder="••••••••"
              className="field-input"
            />
            <ErrorMessage>{errors.password?.message}</ErrorMessage>
          </div>

          <button
            className="btn-primary w-full py-3.5"
            type="submit"
            disabled={isLoggingIn}
          >
            Log in {isLoggingIn && <Spinner size="sm" color="text-white" />}
          </button>
        </form>

        <p className="mt-8 border-t border-ink/5 pt-6 text-center text-sm text-ink-soft">
          Not an administrator?{" "}
          <Link to="/" className="font-semibold text-brand-700 hover:underline">
            Back to home page
          </Link>
        </p>
      </div>
    </section>
  );
};

export default LoginPage;
