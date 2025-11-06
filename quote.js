// const newQuoteBtn = document.getElementById("newQuoteBtn");
// const quoteBox = document.getElementById("quoteBox");
// async  function fetchQuote(){
//   try {
//       const res = await fetch("https://goquotes-api.onrender.com/api/v1/random?count=1 ");
//       const data = await res.json();
//       quoteBox.textContent = `"${data.content}" — ${data.author}`;
//     } catch {
//       quoteBox.textContent = "Failed to load quote. Please try again.";
//     }
  
// }

// newQuoteBtn.addEventListener("click", () => {
//     fetchQuote()
//   });

// async function getQuote() {
//   const targetUrl = "https://api.quotable.io/random";
//   const res = await fetch(`https://api.quotable.io/get?url=${encodeURIComponent(targetUrl)}`);
//   const data = await res.json();
//   const parsed = JSON.parse(data.contents);
//   const quote = parsed.quotes[0].text;
//   const author = parsed.quotes[0].author;
//   console.log(data)

//   document.getElementById("quoteBox").innerText = `"${quote}"`;
//   document.getElementById("author").innerText = `— ${author}`;
// }



// // Select elements
// const quoteBox = document.getElementById("quoteBox");
// const quoteText = document.getElementById("quoteText");
// const newQuoteBtn = document.getElementById("newQuoteBtn");

// // Function to fetch a random quote from Quotable API
// async function fetchQuote() {
//   // Show loading message
//   quoteText.textContent = "Loading your quote...";
//   quoteBox.classList.remove("error");

//   try {
//     // ✅ Quotable API endpoint (use this when on Live Server)
//     const response = await fetch("https://official-joke-api.appspot.com/jokes/programming/random");

//     // Handle failed requests
//     if (!response.ok) {
//       throw new Error("Network response was not ok");
//     }

//     const data = await response.json();

//     // Display fetched quote
//     quoteText.innerHTML = `"${data.content}" <br> — ${data.author}`;
//   } catch (error) {
//     // Error handling
//     console.error("Error fetching quote:", error);
//     quoteBox.classList.add("error");
//     quoteText.textContent =
//       "⚠️ Oops! Couldn’t load a quote. Please check your connection and try again.";
//   }
// }

// // Add click event to button
// newQuoteBtn.addEventListener("click", fetchQuote);

// // Fetch a quote on page load automatically
// window.addEventListener("load", fetchQuote);



// Select elements
const quoteBox = document.getElementById("quoteBox");
const quoteText = document.getElementById("quoteText");
const newQuoteBtn = document.getElementById("newQuoteBtn");

// Function to fetch a random programming joke
async function getNewJoke() {
  try {
    // Add a loading state
    quoteText.textContent = "Loading a new joke...";
    quoteBox.classList.remove("error");

    const response = await fetch("https://official-joke-api.appspot.com/jokes/programming/random");
    
    // Check if the response is okay
    if (!response.ok) {
      throw new Error("Failed to fetch joke");
    }

    const data = await response.json();
    const joke = data[0]; // The API returns an array with one joke

    // Display the joke setup and punchline
    quoteText.innerHTML = `"${joke.setup}" <br><br>— ${joke.punchline}`;
  } catch (error) {
    // Handle errors gracefully
    quoteBox.classList.add("error");
    quoteText.textContent = "Oops! Couldn’t load a new joke. Try again.";
    console.error("Error fetching joke:", error);
  }
}

// Event listener for button click
newQuoteBtn.addEventListener("click", getNewJoke);

// Load a joke automatically when the page loads
window.addEventListener("DOMContentLoaded", getNewJoke);