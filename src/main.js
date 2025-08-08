import data from "./data.js";

const elContainer = document.querySelector("ul");
const elButtons = document.querySelectorAll("button[data-position]");
const elSearchInput = document.getElementById("searchInput");

let currentPosition = "";
let currentSearch = "";

function req() {
  loader(true);

  setTimeout(() => {
    let filteredData = [...data];

    // filter position 
    if (currentPosition) {
      filteredData = filteredData.filter(player => player.position === currentPosition);
    }

    // search filter
    if (currentSearch.trim()) {
      const query = currentSearch.trim().toLowerCase();
      filteredData = filteredData.filter(player => {
        return (
          player.firstName.toLowerCase().includes(query) ||
          player.lastName.toLowerCase().includes(query)
        );
      });
    }

    ui(filteredData);
  }, 300);
}

function ui(players) {
  loader(false);
  if (players.length === 0) {
    elContainer.innerHTML = `<p class="text-center col-span-full text-red-500">Hech narsa topilmadi :(</p>`;
    return;
  }

  players.forEach(player => {
    const li = document.createElement("li");
    li.className = "card bg-base-100 shadow-sm";
    li.innerHTML = `
      <div class="card-body">
        <h2 class="card-title">${player.firstName} ${player.lastName}</h2>
        <p>Age: ${player.age}</p>
        <p>Position: ${player.position}</p>
        <div class="card-actions justify-end">
          <button class="btn btn-primary">Details</button>
        </div>
      </div>
    `;
    elContainer.appendChild(li);
  });
}

function loader(isLoading) {
  elContainer.innerHTML = "";
  if (isLoading) {
    for (let i = 0; i < 6; i++) {
      elContainer.innerHTML += `
        <li class="card bg-base-100 shadow-sm">
          <div class="card-body space-y-2">
            <div class="skeleton h-6 w-[200px]"></div>
            <div class="skeleton h-4 w-full"></div>
            <div class="skeleton h-4 w-full"></div>
            <div class="card-actions justify-end">
              <div class="skeleton h-10 w-[100px]"></div>
            </div>
          </div>
        </li>`;
    }
  }
}

// position button
elButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    currentPosition = btn.dataset.position;
    req();

    elButtons.forEach(b => b.classList.remove("btn-active"));
    btn.classList.add("btn-active");
  });
});

// search
elSearchInput.addEventListener("input", (e) => {
  currentSearch = e.target.value;
  req();
});

// start 
req();
