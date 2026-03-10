import Image from "next/image";
import PriceIcon from "@/assets/image/schedule/gridicons_money.png"; // Example path for your icon

export default function consoltationPrice() {
  return (
    <div className="w-full  bg-white rounded-xl border border-gray-200  p-6 flex flex-col items-center text-gray-900">
      {/* Consultation Price Section */}
      <div className="w-full">
        <div className="flex items-center gap-2 mb-2">
          <Image src={PriceIcon} alt="price" width={16} height={16} />
          <label className="text-sm font-medium text-gray-700">
            سعر الاستشارة
          </label>
        </div>
        <input
          type="number"
          placeholder="0.00"
          className="w-full bg-gray-50 border border-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all"
        />
        <p className="text-gray-400">السعر حسب العملة الجديدة</p>
      </div>
    </div>
  );
}
