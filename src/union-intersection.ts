// Union types (OR)
type status = "pending" | "approved" | "rejected";

function setStatus(status: status): void {
  console.log(`status settp : ${status}`);
}

setStatus("approved");

// Intersection types (AND)

interface colorful {
  color: string;
}

interface Circle {
  radius: number;
}

type ColorFulCircle = colorful & Circle;

let myCircle: ColorFulCircle = {
  color: "red",
  radius: 5,
};
