export default function UserSettings() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-orange-400">User Settings</h1>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card title="Users" value="1,240" />
        <Card title="Orders" value="320" />
        <Card title="Revenue" value="₹45,000" />
        <Card title="Products" value="890" />
        <Card title="Users" value="1,240" />
        <Card title="Orders" value="320" />
        <Card title="Revenue" value="₹45,000" />
        <Card title="Products" value="890" />
        <Card title="Users" value="1,240" />
        <Card title="Orders" value="320" />
        <Card title="Revenue" value="₹45,000" />
        <Card title="Products" value="890" />
        <Card title="Users" value="1,240" />
        <Card title="Orders" value="320" />
        <Card title="Revenue" value="₹45,000" />
        <Card title="Products" value="890" />
      </div>
    </div>
  );
}

type CardProps = {
  title: string;
  value: string;
};

function Card({ title, value }: CardProps) {
  return (
    <div className="bg-black/40 p-4 rounded-xl border border-white/10">
      <p className="text-white/60 text-sm">{title}</p>
      <h2 className="text-xl text-orange-400 font-bold">{value}</h2>
    </div>
  );
}
