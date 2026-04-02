async function getUser() {
  const username = document.getElementById("username").value;

  const profileRes = await fetch(`https://api.github.com/users/${username}`);
  const profileData = await profileRes.json();

  const reposRes = await fetch(`https://api.github.com/users/${username}/repos`);
  const reposData = await reposRes.json();

  displayProfile(profileData);
  displayRepos(reposData);
}

function displayProfile(user) {
  const profileDiv = document.getElementById("profile");

  profileDiv.innerHTML = `
    <img src="${user.avatar_url}" width="100"/>
    <h2>${user.name}</h2>
    <p>Followers: ${user.followers}</p>
    <p>Following: ${user.following}</p>
  `;
}

function displayRepos(repos) {
  const reposDiv = document.getElementById("repos");

  reposDiv.innerHTML = "";

  repos.slice(0, 5).forEach(repo => {
    reposDiv.innerHTML += `
      <div class="repo">
        <h3>${repo.name}</h3>
        <p>⭐ ${repo.stargazers_count}</p>
      </div>
    `;
  });
}