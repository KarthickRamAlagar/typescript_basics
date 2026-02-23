// String literal types
let direction: "north" | "south" | "east" | "west";
direction = "north";

// Numeric literal types
let diceRoll: 1 | 2 | 3 | 4 | 5 | 6;

// Combinig with other types

//  use Case

type SuccessResponse = {
  status: "sucess";
  data: any;
};

type ErrorResponse ={
    status:"error";
    message:string;
}

type ApiResponse = SuccessResponse | ErrorResponse;
