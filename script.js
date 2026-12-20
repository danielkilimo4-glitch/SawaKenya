const listings = [
  {
    id: "karura",
    category: "Visit",
    name: "Karura Forest",
    area: "Nairobi · outdoor escape",
    description: "A leafy break from the city, with trails for a relaxed walk or ride.",
    image: "assets/visit.svg",
    tags: "nature trails outdoors cycling",
    cities: ["Nairobi"],
  },
  {
    id: "nairobi-museum",
    category: "Visit",
    name: "Nairobi National Museum",
    area: "Nairobi · museum & gardens",
    description: "Explore Kenya's heritage, art and natural history in one stop.",
    image: "assets/living.svg",
    tags: "culture history art family",
    cities: ["Nairobi"],
  },
  {
    id: "fort-jesus",
    category: "Visit",
    name: "Fort Jesus & Old Town",
    area: "Mombasa · heritage walk",
    description: "Take in the architecture, waterfront and layered history of Old Town.",
    image: "assets/visit.svg",
    tags: "culture history coast walk",
    cities: ["Mombasa"],
  },
  {
    id: "haller-park",
    category: "Visit",
    name: "Haller Park",
    area: "Mombasa · nature",
    description: "A green sanctuary for a slower afternoon outdoors.",
    image: "assets/community.svg",
    tags: "nature wildlife family",
    cities: ["Mombasa"],
  },
  {
    id: "kisumu-impala",
    category: "Visit",
    name: "Kisumu Impala Sanctuary",
    area: "Kisumu · lakeside nature",
    description: "Enjoy an easy nature stop along the shores of Lake Victoria.",
    image: "assets/visit.svg",
    tags: "nature wildlife lake outdoors",
    cities: ["Kisumu"],
  },
  {
    id: "hyrax-hill",
    category: "Visit",
    name: "Hyrax Hill Museum",
    area: "Nakuru · history & views",
    description: "A local history stop with a view over the surrounding landscape.",
    image: "assets/living.svg",
    tags: "culture history museum",
    cities: ["Nakuru"],
  },
  {
    id: "eldoret-town",
    category: "Visit",
    name: "Eldoret town & trail guide",
    area: "Eldoret · outdoors",
    description: "Start with a town stroll, then plan a day in the highland air.",
    image: "assets/visit.svg",
    tags: "walk outdoors highlands travel",
    cities: ["Eldoret"],
  },
  {
    id: "nairobi-neighbourhoods",
    category: "Living",
    name: "Get to know Nairobi",
    area: "Nairobi · neighbourhood guide",
    description: "Compare the feel of central, leafy and lively neighbourhoods.",
    image: "assets/living.svg",
    tags: "homes neighbourhood moving guide",
    cities: ["Nairobi"],
  },
  {
    id: "mombasa-neighbourhoods",
    category: "Living",
    name: "Settle into Mombasa",
    area: "Mombasa · neighbourhood guide",
    description: "A starting point for finding your rhythm in the coastal city.",
    image: "assets/living.svg",
    tags: "homes neighbourhood moving guide coast",
    cities: ["Mombasa"],
  },
  {
    id: "kisumu-neighbourhoods",
    category: "Living",
    name: "Life by the lake",
    area: "Kisumu · neighbourhood guide",
    description: "Get a feel for the lakeside city and its everyday essentials.",
    image: "assets/living.svg",
    tags: "homes neighbourhood moving guide lake",
    cities: ["Kisumu"],
  },
  {
    id: "nakuru-neighbourhoods",
    category: "Living",
    name: "A local's Nakuru",
    area: "Nakuru · neighbourhood guide",
    description: "Explore the city and nearby places to make a new routine.",
    image: "assets/living.svg",
    tags: "homes neighbourhood moving guide",
    cities: ["Nakuru"],
  },
  {
    id: "eldoret-neighbourhoods",
    category: "Living",
    name: "Make yourself at home in Eldoret",
    area: "Eldoret · neighbourhood guide",
    description: "A practical first look at neighbourhoods and local life.",
    image: "assets/living.svg",
    tags: "homes neighbourhood moving guide",
    cities: ["Eldoret"],
  },
  {
    id: "nairobi-work",
    category: "Work",
    name: "Nairobi workspaces",
    area: "Nairobi · coworking",
    description: "Find a fresh desk, a meeting room or a change of scenery.",
    image: "assets/work.svg",
    tags: "jobs coworking workspace business",
    cities: ["Nairobi"],
  },
  {
    id: "mombasa-work",
    category: "Work",
    name: "Coastal coworking & creators",
    area: "Mombasa · work & learn",
    description: "Look for flexible places to work and meet other makers.",
    image: "assets/work.svg",
    tags: "jobs coworking workspace business",
    cities: ["Mombasa"],
  },
  {
    id: "kisumu-work",
    category: "Work",
    name: "Kisumu work & learn",
    area: "Kisumu · work & learn",
    description: "Explore local learning, business and flexible work options.",
    image: "assets/work.svg",
    tags: "jobs coworking workspace business",
    cities: ["Kisumu"],
  },
  {
    id: "nakuru-work",
    category: "Work",
    name: "Nakuru workspaces",
    area: "Nakuru · work & learn",
    description: "A starting point for local work, study and business resources.",
    image: "assets/work.svg",
    tags: "jobs coworking workspace business",
    cities: ["Nakuru"],
  },
  {
    id: "eldoret-work",
    category: "Work",
    name: "Eldoret work & learn",
    area: "Eldoret · work & learn",
    description: "Find ideas for working, learning and building locally.",
    image: "assets/work.svg",
    tags: "jobs coworking workspace business",
    cities: ["Eldoret"],
  },
  {
    id: "nairobi-community",
    category: "Community",
    name: "Meet your Nairobi community",
    area: "Nairobi · people & events",
    description: "Discover local groups, creative meetups and ways to pitch in.",
    image: "assets/community.svg",
    tags: "events community volunteering meetups",
    cities: ["Nairobi"],
  },
  {
    id: "mombasa-community",
    category: "Community",
    name: "Coastal community calendar",
    area: "Mombasa · people & events",
    description: "Find a local gathering, creative meetup or community project.",
    image: "assets/community.svg",
    tags: "events community volunteering meetups",
    cities: ["Mombasa"],
  },
  {
    id: "kisumu-community",
    category: "Community",
    name: "Kisumu, together",
    area: "Kisumu · people & events",
    description: "Connect with local groups and community-led activities.",
    image: "assets/community.svg",
    tags: "events community volunteering meetups",
    cities: ["Kisumu"],
  },
  {
    id: "nakuru-community",
    category: "Community",
    name: "Nakuru neighbours",
    area: "Nakuru · people & events",
    description: "Explore local groups and find a way to get involved.",
    image: "assets/community.svg",
    tags: "events community volunteering meetups",
    cities: ["Nakuru"],
  },
  {
    id: "eldoret-community",
    category: "Community",
    name: "Eldoret neighbours",
    area: "Eldoret · people & events",
    description: "Meet people nearby through community groups and activities.",
    image: "assets/community.svg",
    tags: "events community volunteering meetups",
    cities: ["Eldoret"],
  },
];

const events = [
  { id: "nairobi-makers", city: "Nairobi", type: "Creative meetup", name: "Nairobi makers meet-up", details: "Creative community · Nairobi" },
  { id: "nairobi-cleanup", city: "Nairobi", type: "Volunteer", name: "Neighbourhood clean-up", details: "Community project · Nairobi" },
  { id: "mombasa-makers", city: "Mombasa", type: "Creative meetup", name: "Coastal makers meet-up", details: "Creative community · Mombasa" },
  { id: "mombasa-cleanup", city: "Mombasa", type: "Volunteer", name: "Coastline clean-up", details: "Community project · Mombasa" },
  { id: "kisumu-makers", city: "Kisumu", type: "Creative meetup", name: "Lakeside ideas exchange", details: "Creative community · Kisumu" },
  { id: "kisumu-cleanup", city: "Kisumu", type: "Volunteer", name: "Community green day", details: "Community project · Kisumu" },
  { id: "nakuru-makers", city: "Nakuru", type: "Creative meetup", name: "Nakuru creative circle", details: "Creative community · Nakuru" },
  { id: "nakuru-cleanup", city: "Nakuru", type: "Volunteer", name: "Neighbourhood green day", details: "Community project · Nakuru" },
  { id: "eldoret-makers", city: "Eldoret", type: "Creative meetup", name: "Eldoret ideas exchange", details: "Creative community · Eldoret" },
  { id: "eldoret-cleanup", city: "Eldoret", type: "Volunteer", name: "Community clean-up", details: "Community project · Eldoret" },
];

const searchForm = document.querySelector("#searchForm");
const searchInput = document.querySelector("#searchInput");
const quickSearchButtons = document.querySelectorAll("[data-search]");
const menuButton = document.querySelector(".menu-button");
const menuClose = document.querySelector(".menu-close");
const mobileMenu = document.querySelector(".mobile-menu");
const menuLinks = document.querySelectorAll(".mobile-menu a");
const categoryCards = document.querySelectorAll(".category-card[data-category]");
const filterButtons = document.querySelectorAll(".filter-chip");
const listingGrid = document.querySelector("#listingGrid");
const resultsStatus = document.querySelector("#resultsStatus");
const emptyState = document.querySelector("#emptyState");
const savedFilter = document.querySelector("#savedFilter");
const savedCount = document.querySelector("#savedCount");
const locationButton = document.querySelector(".location-button");
const locationDialog = document.querySelector("#locationDialog");
const locationForm = document.querySelector("#locationForm");
const citySelect = document.querySelector("#citySelect");
const eventsList = document.querySelector("#eventList");
const kenyaTime = document.querySelector("#kenyaTime");

const validCities = ["Nairobi", "Mombasa", "Kisumu", "Nakuru", "Eldoret"];
let selectedCity = localStorage.getItem("sawa-city");
if (!validCities.includes(selectedCity)) selectedCity = "Nairobi";
let activeCategory = "All";
let showingSaved = false;
let savedPlaces = new Set(JSON.parse(localStorage.getItem("sawa-saved-places") || "[]"));
let interestedEvents = new Set(JSON.parse(localStorage.getItem("sawa-interested-events") || "[]"));

function renderListings() {
  const query = searchInput.value.trim().toLocaleLowerCase();
  const matches = listings.filter((listing) => {
    const matchesCity = showingSaved || listing.cities.includes(selectedCity);
    const matchesCategory = activeCategory === "All" || listing.category === activeCategory;
    const matchesSaved = !showingSaved || savedPlaces.has(listing.id);
    const searchable = `${listing.name} ${listing.area} ${listing.description} ${listing.tags} ${listing.category}`.toLocaleLowerCase();
    const normalizedQuery = query.replace(/-/g, "");
    const normalizedSearchable = searchable.replace(/-/g, "");
    return matchesCity && matchesCategory && matchesSaved && (!query || normalizedSearchable.includes(normalizedQuery));
  });

  listingGrid.innerHTML = matches.map((listing) => {
    const isSaved = savedPlaces.has(listing.id);
    return `
      <article class="listing-card">
        <div class="listing-image">
          <img src="${listing.image}" alt="" loading="lazy" />
          <span class="listing-category">${listing.category}</span>
          <button class="save-button${isSaved ? " is-saved" : ""}" type="button" data-save="${listing.id}" aria-label="${isSaved ? "Remove " + listing.name + " from" : "Save " + listing.name + " to"} saved places" aria-pressed="${isSaved}">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4.75A1.75 1.75 0 0 1 7.75 3h8.5A1.75 1.75 0 0 1 18 4.75V21l-6-4-6 4z"/></svg>
          </button>
        </div>
        <div class="listing-copy">
          <p>${listing.area}</p>
          <h3>${listing.name}</h3>
          <p class="listing-description">${listing.description}</p>
        </div>
      </article>`;
  }).join("");

  const placeWord = matches.length === 1 ? "pick" : "picks";
  const resultSummary = showingSaved
    ? `${matches.length} saved ${placeWord} across Kenya`
    : `${matches.length} ${placeWord} in ${selectedCity}`;
  resultsStatus.textContent = `${resultSummary}${query ? ` matching “${searchInput.value.trim()}”` : ""}`;
  emptyState.hidden = matches.length > 0;
  listingGrid.hidden = matches.length === 0;
  savedCount.textContent = savedPlaces.size;
}

function renderEvents() {
  const cityEvents = events.filter((event) => event.city === selectedCity);
  eventsList.innerHTML = cityEvents.map((event) => {
    const interested = interestedEvents.has(event.id);
    return `
      <article class="event-card">
        <span class="feature-label">${event.type}</span>
        <h3>${event.name}</h3>
        <p>${event.details}</p>
        <button type="button" class="interest-button${interested ? " is-interested" : ""}" data-event="${event.id}" aria-pressed="${interested}">
          ${interested ? "You’re interested" : "I’m interested"} <span>${interested ? "✓" : "↗"}</span>
        </button>
      </article>`;
  }).join("");
}

function updateKenyaTime() {
  kenyaTime.textContent = new Intl.DateTimeFormat("en-KE", {
    timeZone: "Africa/Nairobi",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  }).format(new Date());
}

function setCity(city) {
  if (!validCities.includes(city)) return;
  selectedCity = city;
  localStorage.setItem("sawa-city", city);
  document.querySelector(".location-button span").textContent = city;
  document.querySelector("#directoryCity").textContent = city;
  document.querySelector("#eventsCity").textContent = city;
  citySelect.value = city;
  renderListings();
  renderEvents();
}

function setCategory(category) {
  activeCategory = category;
  showingSaved = false;
  filterButtons.forEach((button) => {
    const isActive = button.dataset.filter === category;
    button.classList.toggle("active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });
  savedFilter.classList.remove("active");
  savedFilter.setAttribute("aria-pressed", "false");
  categoryCards.forEach((card) => {
    const isActive = card.dataset.category === category;
    card.classList.toggle("selected", isActive);
    card.setAttribute("aria-pressed", String(isActive));
  });
  renderListings();
}

searchForm.addEventListener("submit", (event) => {
  event.preventDefault();
  showingSaved = false;
  savedFilter.classList.remove("active");
  savedFilter.setAttribute("aria-pressed", "false");
  document.querySelector("#directory").scrollIntoView({ behavior: "smooth" });
  renderListings();
});

searchInput.addEventListener("input", () => {
  showingSaved = false;
  savedFilter.classList.remove("active");
  savedFilter.setAttribute("aria-pressed", "false");
  renderListings();
});

quickSearchButtons.forEach((button) => {
  button.addEventListener("click", () => {
    searchInput.value = button.dataset.search;
    searchInput.dispatchEvent(new Event("input"));
    document.querySelector("#directory").scrollIntoView({ behavior: "smooth" });
  });
});

filterButtons.forEach((button) => {
  button.addEventListener("click", () => setCategory(button.dataset.filter));
});

function activateCategoryCard(card) {
  setCategory(card.dataset.category);
  document.querySelector("#directory").scrollIntoView({ behavior: "smooth" });
}

categoryCards.forEach((card) => {
  card.addEventListener("click", () => activateCategoryCard(card));
  card.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      activateCategoryCard(card);
    }
  });
});

savedFilter.addEventListener("click", () => {
  showingSaved = !showingSaved;
  savedFilter.classList.toggle("active", showingSaved);
  savedFilter.setAttribute("aria-pressed", String(showingSaved));
  filterButtons.forEach((button) => {
    const isActive = !showingSaved && button.dataset.filter === activeCategory;
    button.classList.toggle("active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });
  categoryCards.forEach((card) => {
    const isActive = !showingSaved && card.dataset.category === activeCategory;
    card.classList.toggle("selected", isActive);
    card.setAttribute("aria-pressed", String(isActive));
  });
  renderListings();
});

listingGrid.addEventListener("click", (event) => {
  const saveButton = event.target.closest("[data-save]");
  if (!saveButton) return;

  const { save: listingId } = saveButton.dataset;
  if (savedPlaces.has(listingId)) savedPlaces.delete(listingId);
  else savedPlaces.add(listingId);

  localStorage.setItem("sawa-saved-places", JSON.stringify([...savedPlaces]));
  renderListings();
});

document.querySelector("#clearFilters").addEventListener("click", () => {
  searchInput.value = "";
  setCategory("All");
});

locationButton.addEventListener("click", () => {
  citySelect.value = selectedCity;
  locationDialog.showModal();
});

locationForm.addEventListener("submit", (event) => {
  if (event.submitter?.value !== "apply") return;
  event.preventDefault();
  setCity(citySelect.value);
  locationDialog.close();
});

eventsList.addEventListener("click", (event) => {
  const interestButton = event.target.closest("[data-event]");
  if (!interestButton) return;

  const { event: eventId } = interestButton.dataset;
  if (interestedEvents.has(eventId)) interestedEvents.delete(eventId);
  else interestedEvents.add(eventId);

  localStorage.setItem("sawa-interested-events", JSON.stringify([...interestedEvents]));
  renderEvents();
});

document.querySelector("#shareButton").addEventListener("click", async (event) => {
  const button = event.currentTarget;
  const originalLabel = button.innerHTML;

  try {
    if (navigator.share) {
      await navigator.share({ title: "Sawa — Kenya, in one place", url: window.location.href });
    } else {
      await navigator.clipboard.writeText(window.location.href);
      button.innerHTML = "Link copied <span aria-hidden=\"true\">✓</span>";
      window.setTimeout(() => { button.innerHTML = originalLabel; }, 2200);
    }
  } catch (error) {
    if (error.name !== "AbortError") {
      button.innerHTML = "Couldn’t share <span aria-hidden=\"true\">!</span>";
      window.setTimeout(() => { button.innerHTML = originalLabel; }, 2200);
    }
  }
});

function setMenu(open) {
  mobileMenu.classList.toggle("open", open);
  mobileMenu.setAttribute("aria-hidden", String(!open));
  mobileMenu.inert = !open;
  menuButton.setAttribute("aria-expanded", String(open));
  document.body.style.overflow = open ? "hidden" : "";
}

menuButton.addEventListener("click", () => setMenu(true));
menuClose.addEventListener("click", () => setMenu(false));
menuLinks.forEach((link) => link.addEventListener("click", () => setMenu(false)));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") setMenu(false);
});

setCity(selectedCity);
updateKenyaTime();
window.setInterval(updateKenyaTime, 60_000);
