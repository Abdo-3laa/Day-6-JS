function showResult(id, message) {
  document.querySelector(`#${id} span`).textContent = message;
}

// 1) Promise Basics
const myPromise = new Promise((resolve) => {
  setTimeout(() => resolve("Hello, World!"), 2000);
});
myPromise.then((msg) => showResult("promise-basic", msg));

// 2) Promise Chaining
Promise.resolve(5)
  .then((num) => num * 2)
  .then((num) => num - 3)
  .then((result) => showResult("promise-chain", result));

// 3) Error Handling
new Promise((_, reject) => reject("Something went wrong!"))
  .catch((err) => showResult("promise-error", err));

// 4) Fetch API
fetch("https://dummyjson.com/products/1")
  .then((res) => res.json())
  .then((data) => showResult("fetch-api", data.title))
  .catch((err) => showResult("fetch-api", err));

// 5) Parallel Promises
Promise.all([
  fetch("https://dummyjson.com/products/1").then((res) => res.json()),
  fetch("https://dummyjson.com/products/2").then((res) => res.json())
])
.then((products) => {
  showResult("parallel-fetch", products[0].title + " & " + products[1].title);
});

// 6) Async/Await
async function getProduct() {
  try {
    const res = await fetch("https://dummyjson.com/products/1");
    const data = await res.json();
    showResult("async-await", data.title);
  } catch (err) {
    showResult("async-await", err);
  }
}
getProduct();
