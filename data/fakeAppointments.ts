import { CalendarSlot, SlotStatus, PlaceType } from "@/lib/Appointments/calendar/calendarTypes";

const names = ["Ali", "Sara", "Omar", "Lina", "Khaled", "Ahmad", "Maya", "Yousef", "Salma", "Tariq", "Rana", "Hadi", "Noor", "Adam", "Farah", "Layla", "Samir", "Nour", "Kareem", "Zain", "Dana", "Rami", "Sami", "Nadine", "Hassan", "Yara", "Fadi", "Rita", "Ibrahim", "Mahmoud", "Alaa", "Jana", "Rayan", "Karim", "Ola", "Huda", "Sam", "Ziad", "Tala"];
const statuses: SlotStatus[] = ["reserved", "completed", "didNotCome", "freeze"];
const places: PlaceType[] = ["clinic", "hospital", "center"];
const times = ["08:00", "09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00"];

/**
 * Generates an array of date strings (YYYY-MM-DD) for a specific month
 */
function getDaysInMonth(year: number, month: number) {
  const date = new Date(year, month, 1);
  const days = [];
  while (date.getMonth() === month) {
    days.push(new Date(date).toISOString().split('T')[0]);
    date.setDate(date.getDate() + 1);
  }
  return days;
}

function getRandom<T>(arr: T[]) {
  return arr[Math.floor(Math.random() * arr.length)];
}

export const generateFakeMonthData = (): CalendarSlot[] => {
  // Generate all days for March 2026 (Month 2 because 0-indexed)
  const marchDays = getDaysInMonth(2026, 2); 
  const allSlots: CalendarSlot[] = [];

  let idCounter = 1;

  marchDays.forEach((day) => {
    times.forEach((time) => {
      // 70% chance to have an appointment in this slot so the calendar isn't 100% full
      if (Math.random() > 0.3) {
        allSlots.push({
          id: (idCounter++).toString(),
          day,
          time,
          patientName: getRandom(names),
          status: getRandom(statuses),
          place: getRandom(places),
        });
      }
    });
  });

  return allSlots;
};

export const fakeAppointments = generateFakeMonthData();