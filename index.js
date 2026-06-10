alert("Start your quiz!!");
let score = 0;
let choice = prompt(`question 1: What is the most powerful pokemon?
        1) pikachu
        2) magikarp `);
let answer = Number(choice);

if (answer === 1) {
  alert("Your answer is correct");
  score++;
} else {
  alert("Your answer is wrong");
}

choice = prompt(`question 2: Who is the best nba player ever?
        1) lebron james
        2) steph curry
        3) michael jordan `);
answer = Number(choice);

if (answer === 1) {
  alert("Your answer is correct");
  score++;
} else {
  alert("Your answer is wrong");
}

choice = prompt(`question 3: Who can run the fastest?
        1) cheetah
        2) bolt
        3) me `);
answer = Number(choice);

if (answer === 3) {
  alert("Your answer is correct");
  score++;
} else {
  alert("Your answer is wrong");
}

if (score === 0) {
  alert("You answered zero questions correctly");
} else if (score === 3) {
  alert("you answered all the questions correctly");
} else {
  alert(`You answered ${score} questions correctly   `);
}
