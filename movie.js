
async function searchMovie() {

    let movie = document.getElementById("movie").value;

    let result = document.getElementById("movieResult");

    if (movie == "") {
        result.innerHTML = "Please enter a movie name!";
        return;
    }

    result.innerHTML = "Searching...";

    try {

        // Enter your API key here
        let apiKey = "ce83b097";

        let url = `https://www.omdbapi.com/?t=${encodeURIComponent(movie)}&apikey=${apiKey}`;

        let response = await fetch(url);

        let data = await response.json();

        if (data.Response == "False") {

            result.innerHTML = "Error: " + data.Error;
            return;

        }

        result.innerHTML = `
            <h2>${data.Title}</h2>

            <img src="${data.Poster}" width="200">

            <p>Year: ${data.Year}</p>

            <p>Rating: ${data.imdbRating}</p>

            <p>Genre: ${data.Genre}</p>

            <p>Release Date: ${data.Released}</p>

            <p>Plot: ${data.Plot}</p>
        `;

    }

    catch (error) {

        result.innerHTML = "Something went wrong!";

        console.log(error);

    }

}

document.getElementById("movieBtn").addEventListener("click", searchMovie);
