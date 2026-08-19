const body = document.querySelector(".container");
const Btn = document.querySelector(".addBtn");

Btn.addEventListener("click", getApi);

const API_KEY = "f20ef104";

async function getApi() {
  await Swal.fire({
    title: "Add Movie Name",
    input: "text",
    inputPlaceholder: "Enter Movie Name",
    inputAttributes: {
      autocapitalize: "off",
    },
    showCancelButton: true,
    showLoaderOnConfirm: true,
    confirmButtonText: "Add",
    confirmButtonColor: "#e50914",
    preConfirm: (value) => {
      return getdata(value);
    },
  }).then((result) => {
    if (result.isConfirmed)
      Swal.fire({
        title: "Add Movies",
        text: "The selected movie has been added.",
        icon: "success",
        confirmButtonColor: "#e50914",
      });
  });
}

async function getdata(title) {
  try {
    const data = await fetch(
      `https://www.omdbapi.com/?t=${title}&apikey=${API_KEY}`,
    );
    const parsedata = await data.json();

    if (!parsedata.Response) throw new Error(parsedata.Error);

    createCart(parsedata);
  } catch (error) {
    Swal.showValidationMessage(error);
  }
}

function createCart(parsedata) {
  const card = document.createElement("div");
  card.className = "movie--cart";

  const poster = document.createElement("img");
  poster.src = parsedata.Poster;
  poster.alt = parsedata.Title;

  const info = document.createElement("div");
  info.className = "info";

  const title = document.createElement("h3");
  title.textContent = parsedata.Title;
  title.style.marginBottom = "1rem";

  const rating = document.createElement("span");
  rating.textContent = `imdb: ${parsedata.Ratings[0].Value}`;

  const year = document.createElement("span");
  year.textContent = `production: ${parsedata.Year}`;

  const watchBtn = document.createElement("a");
  watchBtn.className = "watchBtn";
  watchBtn.textContent = "Watch Movie";

  watchBtn.href = `https://www.Google.com/search?q=${encodeURIComponent(`${parsedata.Title} s1 e1`)}`;

  watchBtn.target = "_blank";
  watchBtn.rel = "noopener noreferrer";

  info.append(title, rating, year);
  card.append(poster, info, watchBtn);
  body.append(card);
}
