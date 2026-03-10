// fakeAppointments.ts
import { CalendarSlot } from "@/lib/Appointments/calendar/calendarTypes"

export const fakeAppointments: CalendarSlot[] = [
  // الأحد
  { id: "1", day: "الأحد", time: "09:00", status: "reserved", patientName: "Ali", place: "hospital" },
  { id: "2", day: "الأحد", time: "10:00", status: "completed", patientName: "Sara", place: "clinic" },
  { id: "3", day: "الأحد", time: "11:00", status: "didNotCome", patientName: "Ahmed", place: "center" },
  { id: "4", day: "الأحد", time: "12:00", status: "freeze", place: "hospital" },
  { id: "5", day: "الأحد", time: "13:00", status: "deleted", place: "clinic" },
  { id: "31", day: "الأحد", time: "14:00", status: "reserved", patientName: "Huda", place: "center" },
  { id: "32", day: "الأحد", time: "15:00", status: "completed", patientName: "Faris", place: "hospital" },
  { id: "33", day: "الأحد", time: "16:00", status: "reserved", patientName: "Jana", place: "clinic" },

  // الاثنين
  { id: "6", day: "الاثنين", time: "09:00", status: "reserved", patientName: "Fatima", place: "center" },
  { id: "7", day: "الاثنين", time: "09:30", status: "didNotCome", patientName: "Farah", place: "hospital" },
  { id: "8", day: "الاثنين", time: "10:00", status: "completed", patientName: "Hassan", place: "clinic" },
  { id: "9", day: "الاثنين", time: "11:00", status: "reserved", patientName: "Layla", place: "center" },
  { id: "10", day: "الاثنين", time: "12:00", status: "didNotCome", patientName: "Omar", place: "hospital" },
  { id: "11", day: "الاثنين", time: "13:00", status: "freeze", place: "clinic" },
  { id: "34", day: "الاثنين", time: "14:00", status: "completed", patientName: "Bilal", place: "center" },
  { id: "35", day: "الاثنين", time: "15:00", status: "reserved", patientName: "Noor", place: "hospital" },

  // الثلاثاء
  { id: "12", day: "الثلاثاء", time: "09:00", status: "reserved", patientName: "Zain", place: "clinic" },
  { id: "13", day: "الثلاثاء", time: "10:00", status: "completed", patientName: "Mona", place: "center" },
  { id: "14", day: "الثلاثاء", time: "11:00", status: "reserved", patientName: "Khalid", place: "hospital" },
  { id: "15", day: "الثلاثاء", time: "12:00", status: "freeze", place: "clinic" },
  { id: "16", day: "الثلاثاء", time: "13:00", status: "didNotCome", patientName: "Aisha", place: "center" },
  { id: "36", day: "الثلاثاء", time: "14:00", status: "didNotCome", patientName: "Nada", place: "hospital" },
  { id: "37", day: "الثلاثاء", time: "15:00", status: "completed", patientName: "Ziad", place: "clinic" },
  { id: "38", day: "الثلاثاء", time: "16:00", status: "reserved", patientName: "Reem", place: "center" },

  // الأربعاء
  { id: "17", day: "الأربعاء", time: "09:00", status: "reserved", patientName: "Nasser", place: "hospital" },
  { id: "18", day: "الأربعاء", time: "10:00", status: "completed", patientName: "Rania", place: "clinic" },
  { id: "19", day: "الأربعاء", time: "11:00", status: "deleted", place: "center" },
  { id: "20", day: "الأربعاء", time: "12:00", status: "reserved", patientName: "Samir", place: "hospital" },
  { id: "21", day: "الأربعاء", time: "13:00", status: "freeze", place: "clinic" },
  { id: "39", day: "الأربعاء", time: "14:00", status: "reserved", patientName: "Yousef", place: "center" },
  { id: "40", day: "الأربعاء", time: "15:00", status: "completed", patientName: "Dania", place: "hospital" },
  { id: "41", day: "الأربعاء", time: "16:00", status: "didNotCome", patientName: "Tamer", place: "clinic" },

  // الخميس
  { id: "22", day: "الخميس", time: "09:00", status: "reserved", patientName: "Sara", place: "center" },
  { id: "23", day: "الخميس", time: "10:00", status: "completed", patientName: "Omar", place: "hospital" },
  { id: "24", day: "الخميس", time: "11:00", status: "didNotCome", patientName: "Fatima", place: "clinic" },
  { id: "25", day: "الخميس", time: "12:00", status: "freeze", place: "center" },
  { id: "26", day: "الخميس", time: "13:00", status: "deleted", place: "hospital" },
  { id: "27", day: "الخميس", time: "14:00", status: "completed", patientName: "Lina", place: "clinic" },
  { id: "28", day: "الخميس", time: "15:00", status: "reserved", patientName: "Basem", place: "center" },
  { id: "29", day: "الخميس", time: "16:00", status: "didNotCome", patientName: "Hala", place: "hospital" },
];