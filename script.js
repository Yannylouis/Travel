// Array of destination objects
const destinations = [
    {
        title: "Bali",
        image: "images/bali.jpg",
        category: "Asia",
        description: "A beautiful Indonesian island.",
        details: "Bali is known for its beaches, temples, rice terraces, and tropical scenery."
    },
    {
        title: "Greece",
        image: "images/Greece.jpg",
        category: "Europe",
        description: "A country filled with islands and history.",
        details: "Greece is famous for its ancient history, blue waters, architecture, and islands."
    },
    {
        title: "Japan",
        image: "images/Japan.jpg",
        category: "Asia",
        description: "A country combining tradition and technology.",
        details: "Japan offers historic temples, modern cities, cherry blossoms, and unique culture."
    },
    {
        title: "Barcelona",
        image: "images/Barcelona.jpg",
        category: "Europe",
        description: "A vibrant city filled with culture, beaches and architecture.",
        details: "Barcelona is famous for its unique architecture, beautiful becahes, food, and lively culture."
    },
    {
        title: "Egypt",
        image: "images/egypt.jpg",
        category: "Africa",
        description: "A destination filled with ancient wonders.",
        details: "Egypt is famous for the pyramids, ancient history, the Nile River, and monuments."
    },
    {
        title: "Maldives",
        image: "images/Maldives.jpg",
        category: "Asia",
        description: "A tropical island with stunning clear water.",
        details: "The Maldives is known for its tropical islands, marine life, and beautiful beaches.",
        featured: true,
    }
];

// Display destinations
function displayDestinations(items) {
    const gallery = document.getElementById("destination-grid");

    gallery.innerHTML = "";

    items.forEach(function(destination, index) {
        const card = document.createElement("div");

        card.className = "card";

        card.innerHTML = `
    ${destination.featured ? '<p class="featured-tag">⭐ Featured Destination</p>' : ''}
    <img src="${destination.image}" alt="${destination.title}">
    <h3>${destination.title}</h3>
    <p>${destination.description}</p>
    <p class="category">${destination.category}</p>
    <button onclick="showDetails('${destination.title}')">
        View Details
    </button>
    <button onclick="toggleFavorite('${destination.title}')">
    ${favorites.includes(destination.title) ? "Remove ⭐" : "Add to Favorites ⭐"}
</button>
    <div id="details-${destination.title}" class="details">
        ${destination.details}
    </div>
`;

        gallery.appendChild(card);
    });
}

// Filter destinations by category
function filterDestinations(category) {
    currentCategory = category;

    if (category === "All") {
        displayDestinations(destinations);
    } else {
        const filteredDestinations = destinations.filter(function(destination) {
            return destination.category === category;
        });

        displayDestinations(filteredDestinations);
    }
}

// Show additional details
function showDetails(title) {
    const details = document.getElementById("details-" + title);

    if (details.style.display === "block") {
        details.style.display = "none";
    } else {
        details.style.display = "block";
    }
}

// Display all destinations when page loads

let currentCategory = "All";
let favorites = [];
displayDestinations(destinations);

function searchDestinations() {
    let searchTerm = document.getElementById("search-input").value.toLowerCase();

    let filtered = destinations.filter(destination => {
        let matchesCategory = currentCategory === "All" || destination.category === currentCategory;
        let matchesSearch = destination.title.toLowerCase().includes(searchTerm);

        return matchesCategory && matchesSearch;
    });

    displayDestinations(filtered);
}

function toggleFavorite(title) {
    if (favorites.includes(title)) {
        favorites = favorites.filter(item => item !== title);
    } else {
        favorites.push(title);
    }

    searchDestinations();
    displayFavorites();
}

function displayFavorites() {
    let favoriteGrid = document.getElementById("favorites-grid");

    favoriteGrid.innerHTML = "";

    let favoriteDestinations = destinations.filter(destination =>
        favorites.includes(destination.title)
    );

    favoriteDestinations.forEach(destination => {
        favoriteGrid.innerHTML += `
            <div class="card">
                <img src="${destination.image}" alt="${destination.title}">
                <h3>${destination.title}</h3>
                <p>${destination.description}</p>
                <button onclick="toggleFavorite('${destination.title}')">
                    Remove ⭐
                </button>
            </div>
        `;
    });
}