const input = document.getElementById("input");
const btn = document.getElementById("btn");
const moviesDiv = document.getElementById("movies");

btn.addEventListener("click", async () => {
  const query = input.value.trim();

  if (!query) {
    moviesDiv.innerHTML = "<p>Введите название фильма</p>";
    return;
  }

  moviesDiv.innerHTML = "<p>Загрузка...</p>";

  try {
    const res = await fetch(`https://www.omdbapi.com/?apikey=564727fa&s=${query}`);
    const data = await res.json();

    console.log(data); // JSON ответ

    moviesDiv.innerHTML = "";

    if (data.Response === "True") {
      data.Search.forEach(movie => {
        const card = document.createElement("div");
        card.className = "card";

        card.innerHTML = `
          <img src="${movie.Poster !== "N/A" ? movie.Poster : ""}">
          <h3>${movie.Title}</h3>
          <p>${movie.Year}</p>
        `;

        moviesDiv.appendChild(card);
      });
    } else {
      moviesDiv.innerHTML = `<p>${data.Error}</p>`;
    }

  } catch (error) {
    moviesDiv.innerHTML = "<p>Ошибка загрузки</p>";
  }
});