type Props = {
  onSave: () => void;
};

export default function Header({ onSave }: Props) {
  return (
    <header className="       flex justify-between items-center" dir="ltr">
      <div className="flex items-center gap-4">
        <input type="date" className="border rounded-md px-3 py-2" />

        <span className="text-gray-600">إضافة تاريخ للإجازة</span>
      </div>

      <button
        onClick={onSave}
        className="bg-cyan-600 text-white px-6 py-2 rounded-md hover:bg-cyan-700 transition"
      >
        حفظ أوقات العمل
      </button>
    </header>
  );
}
