import { useState } from "react";
import FormInput from "../components/FormInput";

function Login() {
  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    let newErrors = {};
    if (!form.email.trim()) newErrors.email = "Email required";
    if (!form.password) newErrors.password = "Password required";

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      console.log("Login submitted:", form);
      // bu yerda login API yoki Redux dispatch qilasiz
    }
  };

  return (
    <main className="min-h-screen flex flex-col lg:flex-row">
      <div className="regestration lg:flex hidden h-full grow"></div>
      <div className="regestration grow lg:bg-none grid place-items-center p-4">
        <div className="fixed top-0 left-0 bottom-0 w-full bg-black/50 z-10 h-screen lg:hidden"></div>
        <div className="relative z-20 text-white lg:text-black w-full max-w-md">
          <h2 className="text-3xl mb-5">Login</h2>
          <form onSubmit={handleSubmit}>
            <FormInput
              label="Email"
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              showError={!!errors.email}
              message={errors.email}
            />
            <FormInput
              label="Password"
              name="password"
              type="password"
              value={form.password}
              onChange={handleChange}
              showError={!!errors.password}
              message={errors.password}
            />
            <div className="mt-10 flex justify-between">
              <button type="submit" className="btn btn-primary">
                Login
              </button>
              <button type="button" className="btn btn-primary">
                Google
              </button>
            </div>
          </form>
        </div>
      </div>
    </main>
  );
}

export default Login;
