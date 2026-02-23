// Enums

enum Direction {
  Up = 1, // initializer
  Down,
  Left,
  Right,
}

let dir:Direction = Direction.Right


// String enum 

enum Status{
    Pending ="Pending",
    Approved="Approved",
    Rejected ="Rejected"
}

let stat:Status =Status.Approved


// Real Worl usage

const enum HttpStatus {
 OK = 200,
 BadRequest = 400,
 Unauthorized =401,
 NotFound = 404,
}
function handleResponse(status:HttpStatus):void{
    if(status=== HttpStatus.OK){
        console.log("Success")
    }
    
}