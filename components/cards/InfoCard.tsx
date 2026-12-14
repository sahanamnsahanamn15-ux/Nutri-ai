type Props = {
  title: string;
  value: string;
};

export default function InfoCard({ title, value }: Props) {
  return (
    <div className="bg-white rounded-xl shadow p-5">
      <h2 className="text-gray-500">{title}</h2>
      <p className="text-2xl font-bold text-pink-600">{value}</p>
    </div>
  );
}