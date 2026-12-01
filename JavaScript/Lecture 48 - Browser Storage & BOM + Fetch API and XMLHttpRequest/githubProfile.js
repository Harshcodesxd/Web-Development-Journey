
async function getUser(username = "Harshcodesxd") {
    const response = await fetch(`https://api.github.com/users/${username}`) // fetch ka kam hota h ek api end point se data lana rightnow vo apigithub end point se la rha 
    const data = await response.json() //response.json ka use karke humne main data nikala hai isme. 
    return data
}

getUser("harshxflow69")


document.querySelector("#github-form").addEventListener("submit", async (e) => {
  e.preventDefault();

  let username = document.querySelector("#github-username").value;

  const data = await getUser(username);

  document.querySelector("#show-profile").innerHTML = `
        <img src="${data.avatar_url}" alt="GitHub profile picture">
        <h2>${data.name}</h2>
        <i>username : ${data.login}</i>
        <p>Bio : ${data.bio}</p>
        <p>Followers : ${data.followers}</p>
        <p>Following : ${data.following}</p>
        <p>Public repos : ${data.public_repos}</p>`;
});