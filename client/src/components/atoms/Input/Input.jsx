

const Input = ({ value, onChange, placeholder }) => (
  <input
    type="text"
    value={value}
    onChange={onChange}
    placeholder={placeholder}
    className="border border-violet-800 rounded px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-400 placeholder:text-violet-500"
  />
);

export default Input;