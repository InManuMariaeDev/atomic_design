

const Button = ({ label ,children, onClick, variant = "", disabled, className="", ...props}) => {
 const buttonColor={
    primary:"bg-violet-600 hover:bg-transparent hover:border hover:border-violet-600 hover:text-violet-600 disabled:hover:bg-violet-600 disabled:hover:border-0 disabled:hover:text-white",
    success:"bg-green-600 hover:bg-green-700" ,
    danger:"bg-red-600 hover:bg-red-800",
    warning:"bg-yellow-400 hover:bg-yellow-600"

}

  return (
    <button onClick={onClick} disabled={disabled}
      className={`px-5 py-2 text-white rounded text-sm font-bold transition-colors ${buttonColor[variant]} disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
      {...props} // <- pass all extra props to native button! 
      >
      {children || label}
    </button>
  );
};

export default Button;
