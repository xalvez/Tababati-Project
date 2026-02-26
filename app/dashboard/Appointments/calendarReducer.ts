// app/dashboard/appointments/calendarReducer.ts
export const initialState = {
  activeStatuses: ["الكل"],
  currentDate: new Date(),
  placeFilter: "الكل",
  holidayMode: false,
  holidayDays: [] as Date[],
}

export function calendarReducer(state: any, action: any) {
  switch (action.type) {

    case "TOGGLE_STATUS":
      const clicked = action.payload
      if (clicked === "الكل") return { ...state, activeStatuses: ["الكل"] }
      let updated = state.activeStatuses.includes(clicked)
        ? state.activeStatuses.filter((s: string) => s !== clicked)
        : state.activeStatuses.filter((s: string) => s !== "الكل").concat(clicked)
      if (updated.length === 0) updated = ["الكل"]
      return { ...state, activeStatuses: updated }

    case "NEXT_WEEK":
      return {
        ...state,
        currentDate: new Date(
          state.currentDate.setDate(state.currentDate.getDate() + 7)
        ),
      }

    case "PREV_WEEK":
      return {
        ...state,
        currentDate: new Date(
          state.currentDate.setDate(state.currentDate.getDate() - 7)
        ),
      }

    case "SET_PLACE":
      return { ...state, placeFilter: action.payload }

    case "SET_HOLIDAY_MODE":
      return { ...state, holidayMode: action.payload }

    case "SET_HOLIDAY_DAYS":
      return { ...state, holidayDays: action.payload }

    default:
      return state
  }
}