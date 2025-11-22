export const truncateText = (text = "", maxLength) => {
  if (!text || text.length === 0) {
    return "-";
  }
  let newTxt = "";
  if (Array.isArray(text)) {
    newTxt = text.join(", ");
  } else {
    newTxt = text;
  }
  if (newTxt.length <= maxLength) {
    return newTxt;
  }
  return newTxt.slice(0, maxLength) + "...";
};