import { Appointment } from "@/components/appointments/AppointmentSlot"

export const fakeAppointments: Appointment[] = [
  {
    id: "1",
    patientName: "أحمد علي",
    patientMobile: "0501234567",
    status: "مكتمل",
    time: "09:00",
    place: "مستشفى",
    date: new Date(2026, 1, 22), // Saturday
  },
  {
    id: "2",
    patientName: "سارة محمد",
    patientMobile: "0509876543",
    status: "لم_يحضر",
    time: "10:30",
    place: "عيادة",
    date: new Date(2026, 1, 23), // Sunday
  },
  {
    id: "3",
    patientName: "خالد عبدالله",
    patientMobile: "0505554444",
    status: "محجوز",
    time: "11:00",
    place: "مركز",
    date: new Date(2026, 1, 24), // Monday
  },
  {
    id: "4",
    patientName: "ليلى سعيد",
    patientMobile: "0506667777",
    status: "مجمد",
    time: "12:30",
    place: "مستشفى",
    date: new Date(2026, 1, 25), // Tuesday
  },
  {
    id: "5",
    patientName: "محمد حسن",
    patientMobile: "0508889999",
    status: "محذوف",
    time: "14:00",
    place: "عيادة",
    date: new Date(2026, 1, 26), // Wednesday
  },
  {
    id: "6",
    patientName: "نور فهد",
    patientMobile: "0501112222",
    status: "محذوف",
    time: "15:30",
    place: "مركز",
    date: new Date(2026, 1, 27), // Thursday
  },
  {
    id: "7",
    patientName: "ريان إبراهيم",
    patientMobile: "0503334444",
    status: "مكتمل",
    time: "08:30",
    place: "مستشفى",
    date: new Date(2026, 1, 28), // Friday
  },
  {
    id: "8",
    patientName: "سلمى علي",
    patientMobile: "0507778888",
    status: "لم_يحضر",
    time: "13:00",
    place: "عيادة",
    date: new Date(2026, 1, 22), // Saturday
  },
  {
    id: "9",
    patientName: "علي سعيد",
    patientMobile: "0509990000",
    status: "محجوز",
    time: "16:00",
    place: "مركز",
    date: new Date(2026, 1, 23), // Sunday
  },
  {
    id: "10",
    patientName: "مريم خالد",
    patientMobile: "0504445555",
    status: "مجمد",
    time: "17:30",
    place: "مستشفى",
    date: new Date(2026, 1, 24), // Monday
  },
]