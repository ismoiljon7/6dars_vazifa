import { useState } from "react";
import FormInput from "../components/FormInput";

function Signup() {
  const [form, setForm] = useState({
    displayName: "",
    email: "",
    password: "",
    repeatPassword: "",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" }); // input to'ldirilsa error yo'qoladi
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    let newErrors = {};
    if (!form.displayName.trim())
      newErrors.displayName = "Display Name required";
    if (!form.email.trim()) newErrors.email = "Email required";
    if (!form.password) newErrors.password = "Password required";
    if (!form.repeatPassword)
      newErrors.repeatPassword = "Repeat Password required";
    if (
      form.password &&
      form.repeatPassword &&
      form.password !== form.repeatPassword
    ) {
      newErrors.repeatPassword = "Passwords do not match";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      console.log("Form submitted:", form);
      // bu yerda signup API yoki Redux dispatch qilasiz
    }
  };

  return (
    <main className="min-h-screen flex flex-col lg:flex-row">
      <div className="regestration lg:flex hidden h-full grow"></div>
      <div className="regestration grow lg:bg-none grid place-items-center p-4">
        <div>
          <h2 className="text-3xl mb-5 text-white lg:text-black">Signup</h2>
          <form onSubmit={handleSubmit} className="w-full max-w-md">
            <FormInput
              label="Display Name"
              name="displayName"
              type="text"
              value={form.displayName}
              onChange={handleChange}
              showError={!!errors.displayName}
              message={errors.displayName}
            />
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
            <FormInput
              label="Repeat Password"
              name="repeatPassword"
              type="password"
              value={form.repeatPassword}
              onChange={handleChange}
              showError={!!errors.repeatPassword}
              message={errors.repeatPassword}
            />
            <div className="mt-10 flex justify-between">
              <button type="submit" className="btn btn-primary">
                Signup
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

export default Signup;
