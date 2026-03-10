export const getGroupedAppointments = (days: any[], allSlots: any[]) => {
  return days.map(day => ({
    ...day,
    appointments: allSlots.filter(slot => 
      new Date(slot.day).toDateString() === day.fullDate.toDateString()
    )
  }));
};