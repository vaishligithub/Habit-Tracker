import { useDispatch } from "react-redux";
import { deleteHabit } from "../features/habits/habitSlice";
import { fetchLogs, toggleLog } from "../features/logs/logSlice";
import { fetchHabits } from "../features/habits/habitSlice";
import { fetchDashboard } from "../features/dashboard/dashboardSlice";

export default function useHabitActions() {
  const dispatch = useDispatch();
  async function toggle(habit, date) {
    await dispatch(toggleLog({ habitId: habit.id, date }));
    dispatch(fetchLogs(habit.id));
    dispatch(fetchHabits());
    dispatch(fetchDashboard());
  }
  async function remove(habit) {
    if (window.confirm(`Remove "${habit.title}" and its history?`)) {
      await dispatch(deleteHabit(habit.id));
      dispatch(fetchDashboard());
    }
  }
  return { toggle, remove };
}
