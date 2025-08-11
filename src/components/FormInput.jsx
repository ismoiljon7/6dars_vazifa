function FormInput({ label, type, name, value, onChange, message, showError }) {
  return (
    <fieldset className="fieldset mb-4">
      <legend className="fieldset-legend text-white lg:text-black">
        {label}
      </legend>
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        className={`input w-full text-black ${
          showError ? "border-red-500" : ""
        }`}
        placeholder="Type here"
      />
      {showError && <p className="label text-red-500 text-sm">{message}</p>}
    </fieldset>
  );
}

export default FormInput;
