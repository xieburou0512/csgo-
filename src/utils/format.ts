export function formatName(name: string | undefined): {
  shortName: string;
  gunName: string;
  abradability: string;
  fullName: string;
  name: string;
} {
  if (!name) {
    return {
      shortName: "",
      gunName: "",
      abradability: "",
      fullName: "",
      name: "",
    };
  }

  const fullMatch = name.match(/^(.*) \| (.*) \((.*)\)$/);
  if (fullMatch) {
    return {
      shortName: fullMatch[1] + "|" + fullMatch[2],
      gunName: fullMatch[1],
      abradability: fullMatch[3],
      fullName: name,
      name: fullMatch[2],
    };
  }
  return {
    name: name,
    shortName: "",
    gunName: "",
    abradability: "",
    fullName: "",
  };
}

export function formatNumber(num: number | string) {
  const number = Number(num);
  if (isNaN(number)) return "0.00";
  return number.toFixed(2);
}
export function formatDate(dateString: string) {
  if (!dateString) return "";
  const date = new Date(dateString);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  const hours = String(date.getHours()).padStart(2, "0");
  const minutes = String(date.getMinutes()).padStart(2, "0");
  const seconds = String(date.getSeconds()).padStart(2, "0");
  return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
};

