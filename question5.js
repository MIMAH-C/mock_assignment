//using the if statement//
let timeOftheDay = "evening";

if (timeOftheDay === "morning") {
  console.log("Good morning user");
} else if (timeOftheDay === "afternoon") {
  console.log("Good afternoon user");
} else if (timeOftheDay === "evening") {
  console.log("Good evening user");
} else {
  console.log("Hello user");
}

// using the switch statement //
switch (timeOftheDay) {
  case "morning":
    console.log("Good morning user");
    break;
  case "afternoon":
    console.log("Good afternoon user");
    break;
  case "evening":
    console.log("Good evening user");
    break;
  default:
    console.log("Hello user");
}
