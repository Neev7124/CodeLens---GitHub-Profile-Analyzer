let allRepos = [];

// Fetch user
async function getUser() {
  const username = document.getElementById("username").value;

  try {
    const res = await fetch(`https://api.github.com/users/${username}`);

    if (!res.ok) throw new Error("User not found");

    const user = await res.json();

    const reposRes = await fetch(`https://api.github.com/users/${username}/repos`);
    const repos = await reposRes.json();

    allRepos = repos;

    displayProfile(user);
    displayRepos(allRepos);

  } catch (err) {
    document.getElementById("profile").innerHTML = `<p>User not found ❌</p>`;
    document.getElementById("repos").innerHTML = "";
  }
}

// Display profile
function displayProfile(user) {
  document.getElementById("profile").innerHTML = `
    <img src="${user.avatar_url}" width="100"/>
    <h2>${user.name || user.login}</h2>
    <p>Followers: ${user.followers}</p>
    <p>Following: ${user.following}</p>
  `;
}

// Display repos
function displayRepos(repos) {
  const reposDiv = document.getElementById("repos");
  reposDiv.innerHTML = "";

  repos.forEach(repo => {
    reposDiv.innerHTML += `
      <div class="repo">
        <a href="${repo.html_url}" target="_blank"><h3>${repo.name}</h3></a>
        <p>⭐ ${repo.stargazers_count} | 🍴 ${repo.forks_count}</p>
        <p>${repo.language || "No language"}</p>
      </div>
    `;
  });
}

// FILTER
function filterRepos(type) {
  let filtered = [];

  if (type === "all") {
    filtered = allRepos;
  } 
  else if (type === "popular") {
    filtered = allRepos.filter(repo => repo.stargazers_count > 50);
  } 
  else if (type === "js") {
    filtered = allRepos.filter(repo => repo.language === "JavaScript");
  }

  displayRepos(filtered);
}

// SORT
function sortRepos(type) {
  let sorted = [...allRepos];

  if (type === "stars") {
    sorted.sort((a, b) => b.stargazers_count - a.stargazers_count);
  } 
  else if (type === "forks") {
    sorted.sort((a, b) => b.forks_count - a.forks_count);
  } 
  else if (type === "name") {
    sorted.sort((a, b) => a.name.localeCompare(b.name));
  }

  displayRepos(sorted);
}

// SEARCH INSIDE REPOS
function searchRepo() {
  const value = document.getElementById("searchRepo").value.toLowerCase();

  const filtered = allRepos.filter(repo =>
    repo.name.toLowerCase().includes(value)
  );

  displayRepos(filtered);
}