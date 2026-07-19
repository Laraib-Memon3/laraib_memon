// =============================
// DARK MODE
// =============================

const darkModeBtn = document.getElementById("darkModeBtn");

darkModeBtn.addEventListener("click", function () {

    document.body.classList.toggle("dark-mode");
    if (document.body.classList.contains("dark-mode")) {
        darkModeBtn.textContent = "Light Mode";
    } else {
        darkModeBtn.textContent = "Dark Mode";
    }

});


// =============================
// RANDOM QUOTE API
// =============================

const fetchBtn = document.getElementById("fetchBtn");
const apiResult = document.getElementById("apiResult");

fetchBtn.addEventListener("click", function () {

    apiResult.textContent = "Loading...";

    fetch("https://api.quotable.io/random")

        .then(response => response.json())

        .then(data => {

            apiResult.innerHTML =
                `"${data.content}" <br><br> <strong>— ${data.author}</strong>`;

        })

        .catch(() => {

            apiResult.textContent =
                "Sorry! Unable to fetch a quote. Please try again later.";

        });

});