// Data Seeding
const initialData = [
    // Trends
    { title: "Carry On", image: "./trends/Carry_On_film_poster.jpg", releaseDate: "December 13, 2024", category: "Trends", videoUrl: "" },
    { title: "Dexter: Original Sin", image: "./trends/Dexter_Original_Sin_Season_1_poster.jpg", releaseDate: "December 13, 2024", category: "Trends", videoUrl: "" },
    { title: "Mufasa: The Lion King", image: "./trends/Mufasa_The_Lion_King_Movie_2024.jpeg", releaseDate: "December 9, 2024", category: "Trends", videoUrl: "" },
    { title: "Wedding Dress", image: "./trends/weddingdress.png", releaseDate: "Nov 20, 2024", category: "Trends", videoUrl: "" },
    { title: "Passing Dreams", image: "./trends/passing dreams.png", releaseDate: "Nov 14, 2024", category: "Trends", videoUrl: "" },
    { title: "Venom: The Last Dance", image: "./trends/Venom_The_Last_Dance_Poster.jpg", releaseDate: "October 21, 2024", category: "Trends", videoUrl: "" },
    { title: "Small Things Like These", image: "./trends/Small_Things_Like_These_film_poster.jpg", releaseDate: "15 February 2024", category: "Trends", videoUrl: "" },
    
    // Movies
    { title: "Kraven the Hunter", image: "./movies/kraven the hunter.png", releaseDate: "Dec 11, 2024", category: "Movies", videoUrl: "" },
    { title: "Secret Level", image: "./movies/secret level.png", releaseDate: "Dec 10, 2024", category: "Movies", videoUrl: "" },
    { title: "Al-Harifa 2: Remontada", image: "./movies/al-harifa.png", releaseDate: "Dec 04, 2024", category: "Movies", videoUrl: "" },
    { title: "Who Would Believe It?", image: "./movies/who would beleive it.png", releaseDate: "Nov 27, 2024", category: "Movies", videoUrl: "" },
    { title: "Wicked", image: "./movies/wicked.png", releaseDate: "Nov 20, 2024", category: "Movies", videoUrl: "" },
    { title: "Red Ones", image: "./movies/red one.png", releaseDate: "Oct 31, 2024", category: "Movies", videoUrl: "" },
    { title: "Anora", image: "./movies/anora.png", releaseDate: "Oct 14, 2024", category: "Movies", videoUrl: "" },

    // TV
    { title: "Sonic the Hedgehog 3", image: "./tv/Sonic_the_Hedgehog_3_film_poster.jpg", releaseDate: "Dec 19, 2024", category: "TV", videoUrl: "" },
    { title: "Star Wars: Skeleton Crew", image: "./tv/skeleton crew.png", releaseDate: "Dec 02, 2024", category: "TV", videoUrl: "" },
    { title: "Moana 2", image: "./tv/moana.png", releaseDate: "Nov 21, 2024", category: "TV", videoUrl: "" },
    { title: "At the Edge of Time", image: "./tv/miraculous.png", releaseDate: "Nov 14, 2024", category: "TV", videoUrl: "" },
    { title: "Heretic", image: "./tv/hetric.png", releaseDate: "Oct 31, 2024", category: "TV", videoUrl: "" },
    { title: "The Wild Robot", image: "./tv/the wild robot.png", releaseDate: "Sep 08, 2024", category: "TV", videoUrl: "" },
    { title: "The Mariachi", image: "./tv/the mariachi.png", releaseDate: "Dec 03, 2024", category: "TV", videoUrl: "" }
];

function seedData() {
    if (!localStorage.getItem('movies')) {
        console.log("Seeding initial data...");
        localStorage.setItem('movies', JSON.stringify(initialData));
    }
}

// Global function to select movie
window.selectMovie = function(title, image, releaseDate, videoUrl, description) {
    const movie = {
        title: title,
        image: image,
        releaseDate: releaseDate,
        videoUrl: videoUrl,
        description: description || "No description available."
    };
    localStorage.setItem('selectedMovie', JSON.stringify(movie));
    window.location.href = "./movie-details.html";
};

// UI Interactions
document.addEventListener("DOMContentLoaded", () => {
    seedData();
    displayMovies();
    setupCarousel();
    setupToggle();
    setupSmoothScroll();
});

function setupToggle() {
    const ball = document.querySelector(".toggle-ball");
    const items = document.querySelectorAll(
        ".container, .navbar-continer, .toggle, .toggle-ball, .menue-list-item, .profile-text, .profile-container, .original, body, .movie-list-title"
    );

    if (ball) {
        ball.addEventListener("click", () => {
            items.forEach(item => {
                item.classList.toggle("active");
            });
        });
    }
}

function displayMovies() {
    const movies = JSON.parse(localStorage.getItem('movies')) || [];
    
    // Map categories to container IDs (assuming we will update HTML to match these)
    const containers = {
        'Trends': document.querySelector('#trendcontainer .movie-list'),
        'Movies': document.querySelector('#moviescontainer .movie-list'),
        'TV': document.querySelector('#TVcontainer .movie-list'),
        // Admin added movies often default to 'Action' or others, map them to 'Movies' for now or handle generic
    };

    // Clear existing content safely
    Object.values(containers).forEach(container => {
        if(container) container.innerHTML = '';
    });

    movies.forEach(movie => {
        let targetContainer = containers[movie.category];
        
        // Fallback: If category doesn't match keys (e.g. "Action"), put in Movies or a "New" section?
        // For now, let's put unknown categories in 'Movies' container
        if (!targetContainer) {
            targetContainer = containers['Movies']; 
        }

        if (targetContainer) {
            const movieItem = document.createElement('div');
            movieItem.classList.add('movie-list-item');
            movieItem.innerHTML = `
                <img class="movie-list-item-img" src="${movie.image}" alt="${movie.title}">
                <span class="movie-list-item-title">${movie.title}</span>
                <p class="movie-list-item-desc">${movie.releaseDate || ''}</p>
                <button class="movie-list-item-button">Watch</button>
            `;
            
            // Add click event to the whole item or button
            movieItem.addEventListener('click', () => {
                selectMovie(movie.title, movie.image, movie.releaseDate, movie.videoUrl, movie.description);
            });

            targetContainer.appendChild(movieItem);
        }
    });
}

function setupCarousel() {
    const arrows = document.querySelectorAll(".arrow");
    const movieLists = document.querySelectorAll(".movie-list");

    arrows.forEach((arrow, i) => {
        let clickCounter = 0;
        
        arrow.addEventListener("click", () => {
            const currentList = movieLists[i];
            const itemNumber = currentList.querySelectorAll(".movie-list-item").length;
            const ratio = Math.floor(window.innerWidth / 270);
            
            // Limit click counter
            const maxClicks = itemNumber - ratio; 

            // Logic adjusted for smooth infinite-like feel or hard stop
            // Reset if reached end
            if (itemNumber - (4 + clickCounter) + (4 - ratio) >= 0) {
                 clickCounter++;
                 currentList.style.transform = `translateX(${clickCounter * -300}px)`;
            } else {
                currentList.style.transform = "translateX(0)";
                clickCounter = 0;
            }
        });
    });
}

function setupSmoothScroll() {
    const buttons = {
        'trendsbutton': 'trendcontainer',
        'moviebutton': 'moviescontainer',
        'TVbutton': 'TVcontainer'
    };

    for (const [btnId, sectionId] of Object.entries(buttons)) {
        const btn = document.getElementById(btnId);
        const section = document.getElementById(sectionId);
        if (btn && section) {
            btn.addEventListener('click', () => {
                section.scrollIntoView({ behavior: 'smooth', block: 'center' });
            });
        }
    }
}



