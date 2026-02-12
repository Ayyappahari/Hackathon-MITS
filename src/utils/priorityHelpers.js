export const getBorderColor = (deadline) => {
  const now = new Date();
  const due = new Date(deadline);
  const diff = due - now;

  if (diff < 0) return "border-red-500";
  if (diff < 2 * 24 * 60 * 60 * 1000) return "border-orange-500";
  return "border-green-500";
};
