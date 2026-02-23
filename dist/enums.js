"use strict";
// Enums
var Direction;
(function (Direction) {
    Direction[Direction["Up"] = 1] = "Up";
    Direction[Direction["Down"] = 2] = "Down";
    Direction[Direction["Left"] = 3] = "Left";
    Direction[Direction["Right"] = 4] = "Right";
})(Direction || (Direction = {}));
let dir = Direction.Right;
// String enum 
var Status;
(function (Status) {
    Status["Pending"] = "Pending";
    Status["Approved"] = "Approved";
    Status["Rejected"] = "Rejected";
})(Status || (Status = {}));
let stat = Status.Approved;
function handleResponse(status) {
    if (status === 200 /* HttpStatus.OK */) {
        console.log("Success");
    }
}
