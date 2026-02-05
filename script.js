// Task 1

const cityInput = document.querySelector("#city_input");
const addCityBtn = document.querySelector("#add_city");
const cityList = document.querySelector("#city_list");
const cityCount = document.querySelector("#city_count");
const shortCityName = document.querySelector("#short_city_name");
const shortCityList = document.querySelector("#short_city_list");

let cities = [];

function updateCityUI() {
  const citiesHtml = cities
    .map(
      (city, index) =>
        `<li class="list_item" data-index="${index}">
          ${city}
          <button class="btn delete_btn" data-index="${index}">Delete</button>
        </li>`,
    )
    .join("");

  cityList.innerHTML = citiesHtml;
  cityCount.textContent = cities.length;

  const shortCitiesArray = cities.filter((item) => item.length < 6).length;
  shortCityName.textContent = shortCitiesArray;

  shortCityList.textContent = cities.join(", ");
}

function addCity() {
  const city = cityInput.value.toLowerCase().trim();
  if (cities.includes(city)) {
    cityInput.classList.add("alert");
    return;
  }
  if (city) {
    cities.push(city);
    updateCityUI();
  }
  cityInput.value = "";
}

cityList.addEventListener("click", (event) => {
  if (event.target.classList.contains("delete_btn")) {
    const index = event.target.getAttribute("data-index");

    cities.splice(index, 1);

    updateCityUI();
  }
});

cityInput.addEventListener("input", () => {
  cityInput.classList.remove("alert");
});

addCityBtn.addEventListener("click", addCity);

cityInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") addCity();
});

// Task 2

const numberInput = document.querySelector("#number_input");
const addNumberBtn = document.querySelector("#add_number");
const numberList = document.querySelector("#number_list");
const clearNumber = document.querySelector("#clear_number");
const numberMsg = document.querySelector("#number_msg");
const numberCount = document.querySelector("#number_count");
const numberSum = document.querySelector("#number_sum");
const numbeAaverage = document.querySelector("#number_average");
const numberPositiveArr = document.querySelector("#number_positive_arr");
const numberDoubleArr = document.querySelector("#number_double_arr");

let numbers = [];

function updateNumberUI() {
  const numbersHtml = numbers
    .map((number) => `<li class="list_num">${number}</li>`)
    .join("");

  numberList.innerHTML = numbersHtml;

  numberCount.textContent = numbers.length;

  const sum = numbers.reduce((i, a) => i + a, 0);
  numberSum.textContent = sum;

  const average = sum / numbers.length || 0;
  numbeAaverage.textContent = average.toFixed(2);

  numberPositiveArr.textContent = numbers
    .filter((number) => number > 0)
    .join(", ");

  numberDoubleArr.textContent = [...numbers]
    .map((number) => number * 2)
    .join(", ");
}

function addNumber() {
  const rawValue = numberInput.value;
  const number = Number(rawValue);

  if (rawValue === null || rawValue === undefined || rawValue.trim() === "") {
    numberMsg.textContent = `Error empty or invalid field`;
    numberMsg.classList.add("alert");
    numberMsg.classList.remove("success");
    return;
  }
  if (isNaN(number)) {
    numberMsg.textContent = `Error ${rawValue} is not a number`;
    numberMsg.classList.add("alert");
    numberMsg.classList.remove("success");
    return;
  } else {
    numbers.push(number);
    numberMsg.textContent = `Added ${number}`;
    numberMsg.classList.add("success");
    numberMsg.classList.remove("alert");
    updateNumberUI();
  }

  numberInput.value = "";
}

addNumberBtn.addEventListener("click", addNumber);

clearNumber.addEventListener("click", () => {
  numberList.innerHTML = "";
  numbers = [];
  numberMsg.textContent = "...";
  numberCount.textContent = "";
  numberSum.textContent = "";
  numbeAaverage.textContent = "";
  numberPositiveArr.textContent = "";
  numberDoubleArr.textContent = "";
  numberMsg.classList.remove("success");
  numberMsg.classList.remove("alert");
});

numberInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") addNumber();
});

// Task 3

const screenWidth = document.querySelector("#screen_width");
const screenHeight = document.querySelector("#screen_height");
const clock = document.querySelector("#clock");
const addRandomNumber = document.querySelector("#add_random_number");
const clearDataBtn = document.querySelector("#clear_data");
const randomNumberCount = document.querySelector("#random_number_count");
const minNumber = document.querySelector("#min_number");
const maxNumber = document.querySelector("#max_number");
const sumNumber = document.querySelector("#sum_number");
const isEmptySpan = document.querySelector("#is_empty");
let randomNumbers = [];

function updateRandomNumberUI() {
  let isEmpty = randomNumbers.length === 0;

  randomNumberCount.textContent = randomNumbers.length;
  minNumber.textContent = isEmpty ? 0 : Math.min(...randomNumbers);
  maxNumber.textContent = isEmpty ? 0 : Math.max(...randomNumbers);
  sumNumber.textContent = randomNumbers.reduce((sum, num) => sum + num, 0);

  isEmptySpan.textContent = isEmpty ? "Yes" : "No";
}

function addRandomNumbers() {
  const randomNumber = Math.floor(Math.random() * 101);
  randomNumbers.push(randomNumber);
  updateRandomNumberUI();
}

function clearRandomNumbers() {
  randomNumbers = [];
  updateRandomNumberUI();
}

clearDataBtn.addEventListener("click", clearRandomNumbers);
addRandomNumber.addEventListener("click", addRandomNumbers);

function updateClock() {
  const daysOfWeek = [
    "неділя",
    "понеділок",
    "вівторок",
    "середа",
    "четвер",
    "п'ятниця",
    "субота",
  ];
  const date = new Date();

  const timeString = date.toLocaleTimeString("uk-UA");
  const dateString = date.toLocaleDateString("uk-UA");
  const weekDay = daysOfWeek[date.getDay()];

  clock.textContent = `${dateString} ${weekDay} ${timeString}`;
}
setInterval(updateClock, 1000);
updateClock();

function size() {
  let height = window.innerHeight;
  let width = window.innerWidth;
  screenWidth.textContent = `Widht = ${width}`;
  screenHeight.textContent = `Height = ${height} `;
}
size();

window.addEventListener("resize", size);
