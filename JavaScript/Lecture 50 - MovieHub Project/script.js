
const movieForm = document.querySelector("#movieForm");
const movieInput = document.querySelector("#movieInput");

movieForm.addEventListener("submit", (e) => {
    e.preventDefault();

    let query = movieInput.value.trim()

    if(!query) {
        return
    }
    console.log(query)
    searchMovie(query)
})

async function searchMovie(movieName) {

    let response = fetch(`http://www.omdbapi.com/?i=tt3896198&apikey=1b645df8&s=${movieName}`)
    let data = await response.json()


    console.log(data);
}

