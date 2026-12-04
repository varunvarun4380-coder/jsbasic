function doubleNumbers(numbers) {
  return numbers.map((number) => number * 2);
}

function findEvenNumbers(numbers) {
  return numbers.filter((number) => number % 2 === 0);
}

function findPersonByName(people, name) {
  return people.find((person) => person.name === name) ?? null;
}

function mergeObjects(first, second) {
  return { ...first, ...second };
}

function createGreeting(name) {
  const safeName = name.trim();
  return safeName ? `Hello, ${safeName}!` : "Please enter a name.";
}

function calculateFactorial(number) {
  if (!Number.isInteger(number) || number < 0) {
    return null;
  }

  let result = 1;
  for (let index = 2; index <= number; index += 1) {
    result *= index;
  }
  return result;
}

if (typeof module !== "undefined") {
  module.exports = {
    doubleNumbers,
    findEvenNumbers,
    findPersonByName,
    mergeObjects,
    createGreeting,
    calculateFactorial,
  };
}

if (typeof document !== "undefined") {
  let counter = 0;
  let textWasChanged = false;
  const completedExercises = new Set();

  function setOutput(exerciseNumber, value) {
    const output = document.getElementById(`output${exerciseNumber}`);
    output.innerHTML = "";
    const label = document.createElement("span");
    label.textContent = value;
    output.appendChild(label);

    const article = output.closest(".exercise");
    article.classList.add("complete");
    completedExercises.add(exerciseNumber);
    document.getElementById("progressText").textContent =
      `${completedExercises.size} of 10 complete`;
  }

  function resetPage() {
    counter = 0;
    textWasChanged = false;
    completedExercises.clear();
    document.getElementById("counterValue").textContent = "0";
    document.getElementById("textTarget").textContent = "Original text";
    document.getElementById("colorCard").classList.remove("toggled");
    document.getElementById("itemList").replaceChildren();
    document.getElementById("nameInput").value = "Sam";
    document.getElementById("factorialInput").value = "5";
    document.getElementById("itemInput").value = "Learn DOM";

    document.querySelectorAll(".exercise").forEach((article) => {
      article.classList.remove("complete");
    });
    document.querySelectorAll(".result").forEach((output) => {
      output.replaceChildren();
      const waiting = document.createElement("span");
      waiting.textContent = "Waiting";
      output.appendChild(waiting);
    });
    document.getElementById("progressText").textContent = "0 of 10 complete";
  }

  document.getElementById("exercise1").addEventListener("click", () => {
    setOutput(1, `Result: [${doubleNumbers([1, 2, 3, 4]).join(", ")}]`);
  });

  document.getElementById("exercise2").addEventListener("click", () => {
    setOutput(2, `Result: [${findEvenNumbers([1, 2, 3, 4, 5, 6]).join(", ")}]`);
  });

  document.getElementById("exercise3").addEventListener("click", () => {
    const people = [
      { name: "Leo", age: 20 },
      { name: "Maya", age: 22 },
      { name: "Noah", age: 19 },
    ];
    const person = findPersonByName(people, "Maya");
    setOutput(3, `Result: ${person ? `${person.name}, age ${person.age}` : "Not found"}`);
  });

  document.getElementById("exercise4").addEventListener("click", () => {
    const merged = mergeObjects(
      { name: "Maya" },
      { course: "JavaScript" },
    );
    setOutput(4, `Result: ${JSON.stringify(merged, null, 2)}`);
  });

  document.getElementById("exercise5").addEventListener("click", () => {
    const name = document.getElementById("nameInput").value;
    setOutput(5, `Result: ${createGreeting(name)}`);
  });

  document.getElementById("exercise6").addEventListener("click", () => {
    const number = Number(document.getElementById("factorialInput").value);
    const factorial = calculateFactorial(number);
    setOutput(6, factorial === null
      ? "Enter a non-negative whole number"
      : `Result: 5! = ${factorial}`);
  });

  document.getElementById("exercise7").addEventListener("click", () => {
    const target = document.getElementById("textTarget");
    textWasChanged = !textWasChanged;
    target.textContent = textWasChanged ? "Text changed with JavaScript!" : "Original text";
    setOutput(7, `Result: Text changed to "${target.textContent}"`);
  });

  document.getElementById("exercise8").addEventListener("click", () => {
    const card = document.getElementById("colorCard");
    card.classList.toggle("toggled");
    const isToggled = card.classList.contains("toggled");
    setOutput(8, `Result: Card is ${isToggled ? "highlighted" : "normal"}`);
  });

  document.getElementById("exercise9").addEventListener("click", () => {
    const input = document.getElementById("itemInput");
    const text = input.value.trim();
    if (!text) {
      setOutput(9, "Enter an item");
      return;
    }
    const item = document.createElement("li");
    item.textContent = text;
    document.getElementById("itemList").appendChild(item);
    setOutput(9, `Result: Added "${text}"`);
    input.value = "";
  });

  function updateCounter() {
    document.getElementById("counterValue").textContent = String(counter);
    setOutput(10, `Result: Counter = ${counter}`);
  }

  document.getElementById("incrementButton").addEventListener("click", () => {
    counter += 1;
    updateCounter();
  });

  document.getElementById("decrementButton").addEventListener("click", () => {
    counter -= 1;
    updateCounter();
  });

  document.getElementById("exercise10").addEventListener("click", () => {
    counter = 0;
    document.getElementById("counterValue").textContent = "0";
    setOutput(10, "Result: Counter reset to 0");
  });

  document.getElementById("runAllButton").addEventListener("click", () => {
    for (let exerciseNumber = 1; exerciseNumber <= 9; exerciseNumber += 1) {
      document.getElementById(`exercise${exerciseNumber}`).click();
    }
    document.getElementById("exercise10").click();
  });

  document.getElementById("resetAllButton").addEventListener("click", () => {
    resetPage();
  });
}
