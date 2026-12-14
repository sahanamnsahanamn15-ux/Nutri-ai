type ButtonProps = {
  text: string;
  onClick?: () => void;
};

export default function Button({ text, onClick }: ButtonProps) {
  return (
    <button
      onClick={onClick}
      className="bg-pink-600 hover:bg-pink-700 text-white px-5 py-2 rounded-xl font-semibold"
    >
      {text}
    </button>
  );
}