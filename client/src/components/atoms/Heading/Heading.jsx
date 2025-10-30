// src/atoms/Heading.jsx

// Heading level-to-class mapping
const headingClasses = {
  h1: "text-3xl font-bold mt-4 mb-2",
  h2: "text-2xl font-bold mt-4 mb-2",
  h3: "text-xl font-semibold mt-4 mb-2",
  h4: "text-lg font-semibold mt-4 mb-2",
  h5: "text-base font-semibold mt-4 mb-2",
  h6: "text-sm font-semibold mt-4 mb-2",
};

const Heading = ({ as: Tag = "h1", children, className = "" }) => {
  // Get classes for heading level, defaulting to empty string if undefined
  const levelClass = headingClasses[Tag] || "";

  return (
    <Tag className={`${levelClass} ${className}`}>
      {children}
    </Tag>
  );
};

export default Heading;
