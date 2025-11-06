import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
} from "react";
import { TaskAPI } from "../api/tasks"; // ✅ Correct import
import { useAuth } from "./AuthContext";

const TaskContext = createContext();

export const TaskProvider = ({ children }) => {
  const { user } = useAuth();

  const [tasksSummary, setTasksSummary] = useState([]); // summary per category
  const [tasks, setTasks] = useState([]); // full task list
  const [loading, setLoading] = useState(false);
  const [range, setRange] = useState("daily"); // 'daily' | 'weekly' | 'monthly' | 'custom'
  const [customRange, setCustomRange] = useState(null); // { startDate, endDate }

  /**
   * Fetch task summary for dashboard cards
   */
  const fetchSummary = useCallback(
    async (selectedRange = "daily", custom = null) => {
      if (!user) return;
      setLoading(true);
      try {
        let res;
        if (selectedRange === "custom" && custom) {
          res = await TaskAPI.getRange(custom.startDate, custom.endDate);
        } else {
          res = await TaskAPI.getSummary({ range: selectedRange });
        }

        // backend returns [{ category, total_hours, completed_hours }]
        setTasksSummary(res.summary || []);
        setRange(selectedRange);
        setCustomRange(custom);
      } catch (err) {
        console.error("❌ Failed to fetch summary:", err);
      } finally {
        setLoading(false);
      }
    },
    [user]
  );

  /**
   * Fetch all tasks (optionally by category/date range)
   */
  const fetchTasks = useCallback(
    async ({ category, startDate, endDate } = {}) => {
      if (!user) return;
      setLoading(true);
      try {
        let res;
        if (category && startDate && endDate) {
          res = await TaskAPI.getCategoryRange(category, startDate, endDate);
        } else if (category) {
          res = await TaskAPI.getByCategory(category);
        } else if (startDate && endDate) {
          res = await TaskAPI.getRange(startDate, endDate);
        } else {
          res = await TaskAPI.getByDate(new Date().toISOString().slice(0, 10));
        }

        setTasks(res.tasks || []);
      } catch (err) {
        console.error("❌ Failed to fetch tasks:", err);
      } finally {
        setLoading(false);
      }
    },
    [user]
  );

  /**
   * Auto fetch summary when user logs in
   */
  useEffect(() => {
    if (user) fetchSummary("daily");
  }, [user, fetchSummary]);

  return (
    <TaskContext.Provider
      value={{
        tasksSummary,
        tasks,
        range,
        customRange,
        loading,
        fetchSummary,
        fetchTasks,
        setRange,
        setCustomRange,
        setTasks,
      }}
    >
      {children}
    </TaskContext.Provider>
  );
};

export const useTasks = () => useContext(TaskContext);
