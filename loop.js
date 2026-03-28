for (let age = 16; age <= 25; age++) {
  if (age >= 18) {
    console.log(`Age ${age}: Eligible for Driving License`);
  } else {
    console.log(`Age ${age}: Not Eligible`);
  }
}






let rainfall = [20, 100, 30, 700000, 45, 80, 10];

for (let i = 0; i < rainfall.length; i++) {
  if (rainfall[i] > 50) {
    console.log(`Day ${i + 1}: Heavy Rain Alert`);
  } else {
    console.log(`Day ${i + 1}: Normal Rain`);
  }
}





let marks = [85, 72, 39, 90, 55, 61, 44, 28, 77, 66];

for (let i = 0; i < marks.length; i++) {
  if (marks[i] >= 80) {
    console.log(`Student no ${i + 1}: A`);
  } else if (marks[i] >= 60) {
    console.log(`Student no  ${i + 1}: B`);
  } else if (marks[i] >= 40) {
    console.log(`Student no ${i + 1}: C`);
  } else {
    console.log(`Student no ${i + 1}: Fail`);
  }
}





let temperature = [30, 32, 35, 38, 40, 36, 33, 31];

for (let i = 0; i < temperature.length; i++) {
  if (temperature[i] >= 38) {
    console.log(`Hour ${i + 1}: Hot`);
  } else if (temperature[i] >= 30) {
    console.log(`Hour ${i + 1}: Normal`);
  } else {
    console.log(`Hour ${i + 1}: Cool`);
  }
}





let correctPin = 1234;
let enteredPins = [1111, 2222, 1234];

for (let i = 0; i < 3; i++) {
  if (enteredPins[i] === correctPin) {
    console.log("PIN Correct");
    break;
  } else {
    console.log("Wrong PIN, Please Try again after sometime");
  }
}





for (let i = 1; i <= 5; i++) {
  console.log("Red -> Stop");
  console.log("Yellow -> Ready");
  console.log("Green -> Go");
}





let units = [120, 250, 80, 310, 150];

for (let i = 0; i < units.length; i++) {
  if (units[i] < 100) {
    console.log(`Month ${i + 1}: Low Usage`);
  } else if (units[i] <= 300) {
    console.log(`Month ${i + 1}: Medium Usage`);
  } else {
    console.log(`Month ${i + 1}: High Usage`);
  }
}





let attendance = ["P","A","P","P","A","P","P","P","A","P","P","P","A","P","P",
                  "A","P","P","P","A","P","P","P","A","P","P","A","P","P","P"];

let present = 0;
let absent = 0;

for (let i = 0; i < attendance.length; i++) {
  if (attendance[i] === "P") {
    present++;
  } else {
    absent++;
  }
}

console.log("Present days: ", present);
console.log("Absent days: ", absent);





let seats = ["Booked","Available","Booked","Available","Booked","Booked","Available","Available","Booked","Available"];

for (let i = 0; i < seats.length; i++) {
    console.log(`Seat ${i+1}: ${seats[i]}`);
}




for (let i = 1; i <= 10; i++) {
    console.log(`Processing Order #${i}`);
}






console.log("\n Second Task in Day 4")

let markss = [78, 85, 90, 67, 88, 92, 74, 81, 69, 95, 84, 73, 89, 77, 91, 68, 86, 79, 83, 87];

let total = 0;
let highest = markss[0];
let lowest = markss[0];

for(let i = 0; i < markss.length; i++){
    total += markss[i];

    if(markss[i] > highest){
        highest = markss[i];
    }

    if(markss[i] < lowest){
        lowest = markss[i];
    }
}

let average = total / markss.length;

console.log("Average Marks:", average);
console.log("Highest Marks:", highest);
console.log("Lowest Marks:", lowest);






for(let i = 1; i <= 5; i++){
    let result = "";

    for(let j = 1; j <= i; j++){
        result += j;
    }

    console.log(result);
}