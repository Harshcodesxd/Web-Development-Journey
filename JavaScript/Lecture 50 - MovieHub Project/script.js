
const movieForm = document.querySelector("#movieForm");
const movieInput = document.querySelector("#movieInput");
const movieHub = document.querySelector("#movieHub");

movieForm.addEventListener("submit", (e) => {
    e.preventDefault();

    let query = movieInput.value.trim()

    if (!query) {
        return
    }
    console.log(query)
    searchMovie(query)
})

async function searchMovie(movieName) {

    let response = await fetch(`http://www.omdbapi.com/?i=tt3896198&apikey=1b645df8&s=${movieName}`)
    let data = await response.json()


    console.log(data);

    displayMovies(data.Search)
}


function displayMovies(movies) {

    movies.forEach((movie) => {
        const div = document.createElement("div")

    div.innerHTML = `
      <div>
        <img src=${movie.Poster} alt="" />
      </div>

      <div>
        <p>${movie.Title}</p>
        <p>${movie.Year}</p>
      </div> `

    movieHub.append(div)
    });


}

