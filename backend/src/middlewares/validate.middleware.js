export function validateTaskInput(req, res, next) {
  const { title, category, assigned_hours, due_date } = req.body;

  // Validate title
  if (!title || title.trim() === "") {
    return res.status(400).json({ error: "Title is required" });
  }

  // Validate category
  const validCategories = ["work", "exercise", "social", "self-care"];
  if (!validCategories.includes(category)) {
    return res.status(400).json({ error: "Invalid category" });
  }

  // Validate assigned hours
  if (assigned_hours !== undefined && isNaN(Number(assigned_hours))) {
    return res.status(400).json({ error: "Assigned hours must be a number" });
  }

  // Validate due date
  if (!due_date) {
    return res.status(400).json({ error: "Due date is required" });
  }

  next();
}
