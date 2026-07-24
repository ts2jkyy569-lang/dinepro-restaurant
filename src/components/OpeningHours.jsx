const hours = [
  ["Monday", "9:00 AM - 10:00 PM"],
  ["Tuesday", "9:00 AM - 10:00 PM"],
  ["Wednesday", "9:00 AM - 10:00 PM"],
  ["Thursday", "9:00 AM - 10:00 PM"],
  ["Friday", "9:00 AM - 11:00 PM"],
  ["Saturday", "10:00 AM - 11:00 PM"],
  ["Sunday", "10:00 AM - 9:00 PM"],
];

export default function OpeningHours() {
  return (
    <div className="bg-neutral-900 rounded-3xl p-8">
      <h3 className="text-2xl font-bold text-yellow-400 mb-6">
        Opening Hours
      </h3>

      {hours.map(([day, time]) => (
        <div
          key={day}
          className="flex justify-between border-b border-neutral-700 py-3"
        >
          <span>{day}</span>
          <span>{time}</span>
        </div>
      ))}
    </div>
  );
}