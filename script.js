let array = [];
let steps = [];
let currentStep = 0;

// Generate random array
function generateArray(size = 20) {
  array = [];
  steps = [];
  currentStep = 0;

  for (let i = 0; i < size; i++) {
    array.push(Math.floor(Math.random() * 200) + 20);
  }

  render(array);
}

// Render bars
function render(arr) {
  const container = document.getElementById("array-container");
  container.innerHTML = "";

  arr.forEach(value => {
    const bar = document.createElement("div");
    bar.classList.add("bar");
    bar.style.height = value + "px";
    container.appendChild(bar);
  });
}

// Save step
function addStep(arr) {
  steps.push([...arr]);
}

// Bubble Sort
function bubbleSort(arr) {
  let a = [...arr];
  steps = [];

  for (let i = 0; i < a.length; i++) {
    for (let j = 0; j < a.length - i - 1; j++) {
      if (a[j] > a[j + 1]) {
        [a[j], a[j + 1]] = [a[j + 1], a[j]];
        addStep(a);
      }
    }
  }
}

// Selection Sort
function selectionSort(arr) {
  let a = [...arr];
  steps = [];

  for (let i = 0; i < a.length; i++) {
    let min = i;
    for (let j = i + 1; j < a.length; j++) {
      if (a[j] < a[min]) {
        min = j;
      }
    }
    [a[i], a[min]] = [a[min], a[i]];
    addStep(a);
  }
}

// Insertion Sort
function insertionSort(arr) {
  let a = [...arr];
  steps = [];

  for (let i = 1; i < a.length; i++) {
    let key = a[i];
    let j = i - 1;

    while (j >= 0 && a[j] > key) {
      a[j + 1] = a[j];
      j--;
      addStep(a);
    }
    a[j + 1] = key;
    addStep(a);
  }
}

// Start sorting
function startSort() {
  currentStep = 0;
  const algo = document.getElementById("algo").value;

  updateComplexity(algo);

  if (algo === "bubble") bubbleSort(array);
  if (algo === "selection") selectionSort(array);
  if (algo === "insertion") insertionSort(array);

  render(steps[0]);
}

// Controls
function nextStep() {
  if (steps.length === 0) startSort();

  if (currentStep < steps.length - 1) {
    currentStep++;
    render(steps[currentStep]);
  }
}

function prevStep() {
  if (currentStep > 0) {
    currentStep--;
    render(steps[currentStep]);
  }
}

// Auto play
function play() {
  startSort();

  let speed = document.getElementById("speed").value;

  let interval = setInterval(() => {
    if (currentStep >= steps.length - 1) {
      clearInterval(interval);
      return;
    }
    nextStep();
  }, speed);
}

// Complexity
function updateComplexity(algo) {
  const map = {
    bubble: "O(n²)",
    selection: "O(n²)",
    insertion: "O(n²)"
  };

  document.getElementById("complexity").innerText =
    "Time Complexity: " + map[algo];
}

// Init
generateArray();