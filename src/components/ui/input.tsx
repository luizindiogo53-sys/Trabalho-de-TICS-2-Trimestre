type InputProps = {
  label: string;
  name: string;
  type?: string;
};

export default function Input({
  label,
  name,
  type = "text",
}: InputProps) {
  return (
    <div>
      <label htmlFor={name}>{label}</label>

      <input
        id={name}
        name={name}
        type={type}
      />
    </div>
  );
}