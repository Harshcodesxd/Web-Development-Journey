
const movieForm = document.querySelector("#movieForm");
const movieInput = document.querySelector("#movieInput");
const movieHub = document.querySelector("#movieHub");
const hamburger = document.querySelector("#hamburger");
const options = document.querySelector("#options");

movieForm.addEventListener("submit", (e) => {
    e.preventDefault();

    let query = movieInput.value.trim() // for removing extra space we added trim

    if (!query) {
        return
    }
    console.log(query)
    searchMovies(query)
})

async function searchMovies(movieName) {

    movieHub.innerHTML = `<div class="loader"></div>`
    let response = await fetch(`http://www.omdbapi.com/?i=tt3896198&apikey=1b645df8&s=${encodeURIComponent(movieName)}`)
    let data = await response.json()


    console.log(data);

    if( data.Response === "True") {
        displayMovies(data.Search)
    }else{
        movieHub.innerHTML =`<p>${data.Error}</p>`
    }
}


function displayMovies(movies) {

    movieHub.innerHTML = ""

    movies.forEach((movie) => {
        const div = document.createElement("div")

        div.dataset.imdbID = movie.imdbID
        div.setAttribute("class", "movie-card")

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


movieHub.addEventListener("click", (e) => {
    e.stopPropagation();

    const movieCard = e.target.closest(".movie-card")
    const imdbID = movieCard.dataset.imdbID
    console.log(imdbID);

    location.href = `movie-details.html?id=${imdbID}` // for making this page redirect to index.html

})

let data = [
    {
        "Title": "Tell Me What You Want",
        "Year": "2025",
        "imdbID": "tt31723358",
        "Type": "movie",
        "Poster": "https://m.media-amazon.com/images/M/MV5BNWE0OTZkMjItNTU5MS00ZGRjLThkOTEtMjdjZGJjZjUxOTVkXkEyXkFqcGc@._V1_QL75_UY562_CR21,0,380,562_.jpg"
    },
    {
        "Title": "Just Tell Me What You Want",
        "Year": "1980",
        "imdbID": "tt0080975",
        "Type": "movie",
        "Poster": "https://m.media-amazon.com/images/M/MV5BMjcxNzk0Y2UtOTk0Ny00NTE1LTk0NDAtMDg4MTI4ZDI4NTQwXkEyXkFqcGc@._V1_SX300.jpg"
    },
    {
        "Title": "Tell Me What You Want, Really",
        "Year": "2023",
        "imdbID": "tt23777188",
        "Type": "movie",
        "Poster": "https://m.media-amazon.com/images/M/MV5BMjIyZmFmN2ItMjVjNy00MDJjLThkNDYtMzQxY2FlMzE4ZDQ3XkEyXkFqcGdeQXVyMjMyNjExODg@._V1_SX300.jpg"
    },
    {
        "Title": "Tell Me What You Want",
        "Year": "2026–",
        "imdbID": "tt39375744",
        "Type": "series",
        "Poster": "https://m.media-amazon.com/images/M/MV5BNTU2MTllZmItOTVlZC00NDc0LWE3MjItNTBkNDdmMTEyN2JhXkEyXkFqcGc@._V1_SX300.jpg"
    },
    {
        "Title": "Tevin Campbell: Tell Me What You Want Me to Do, Version 2",
        "Year": "1992",
        "imdbID": "tt8694046",
        "Type": "movie",
        "Poster": "https://m.media-amazon.com/images/M/MV5BZTRiYzRhNGQtZTRlOC00Y2JhLWJkOGYtNDc1ZDU1ZmMxMzczXkEyXkFqcGdeQXVyOTc5MDI5NjE@._V1_SX300.jpg"
    },
    {
        "Title": "Tell Me What You Want",
        "Year": "2024",
        "imdbID": "tt33040390",
        "Type": "movie",
        "Poster": "https://m.media-amazon.com/images/M/MV5BYTlhNzkwODctNzcwZi00ZGQwLTlkOGMtMGUwYTMxMDg2MmY3XkEyXkFqcGc@._V1_SX300.jpg"
    },
    {
        "Title": "Tell Me What You Want",
        "Year": "2024",
        "imdbID": "tt39094444",
        "Type": "movie",
        "Poster": "https://m.media-amazon.com/images/M/MV5BNGI4MDJhYjgtYTBjYi00Yzg4LTg2YTQtN2I0ZTA5MjhiOWJlXkEyXkFqcGc@._V1_SX300.jpg"
    }
]
displayMovies(data) // for rendering some  movies on page load 



hamburger.addEventListener("click", (e) => {
    e.stopPropagation();

    options.classList.toggle("hidden")

    
})







