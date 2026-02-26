export const ألوان_الحالات = {
  مكتمل: "bg-emerald-500",
  لم_يحضر: "bg-rose-500",
  محجوز: "bg-blue-500",
  مجمد: "bg-gray-400",
  محذوف_مني: "bg-orange-500",
  محذوف_من_المريض: "bg-purple-500",
};

export function cn(...classes: any[]) {
  return classes.filter(Boolean).join(" ")
}