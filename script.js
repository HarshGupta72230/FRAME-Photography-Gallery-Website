
// ==============================
// IMAGE DATA
// ==============================

const images = [

    {
        title: "Mountain Escape",
        category: "nature",
        description: "Peaceful mountain landscapes",
        url: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1000"
    },

    {
        title: "Urban Geometry",
        category: "architecture",
        description: "Modern architectural beauty",
        url: "https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=1000"
    },

    {
        title: "Into The Forest",
        category: "nature",
        description: "A beautiful green paradise",
        url: "https://images.unsplash.com/photo-1448375240586-882707db888b?w=1000"
    },

    {
        title: "Wild Beauty",
        category: "wildlife",
        description: "The beauty of wild animals",
        url: "https://images.unsplash.com/photo-1549366021-9f761d450615?w=1000"
    },

    {
        title: "City Dreams",
        category: "architecture",
        description: "Architecture meets creativity",
        url: "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?w=1000"
    },

    {
        title: "Ocean Paradise",
        category: "travel",
        description: "Discover the blue world",
        url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1000"
    },

    {
        title: "Golden Horizon",
        category: "nature",
        description: "The magic of sunset",
        url: "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=1000"
    },

    {
        title: "Into The Wild",
        category: "wildlife",
        description: "Nature in its purest form",
        url: "https://images.unsplash.com/photo-1511497584788-876760111969?w=1000"
    },

    {
        title: "Historic Streets",
        category: "travel",
        description: "Stories hidden in every street",
        url: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=1000"
    },

    {
        title: "Desert Silence",
        category: "nature",
        description: "The beauty of endless deserts",
        url: "https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=1000"
    },

    {
        title: "City Lights",
        category: "architecture",
        description: "A city that never sleeps",
        url: "https://images.unsplash.com/photo-1519501025264-65ba15a82390?w=1000"
    },

    {
        title: "Wander More",
        category: "travel",
        description: "Adventure is everywhere",
        url: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=1000"
    }

];


// ==============================
// SELECT HTML ELEMENTS
// ==============================

const galleryGrid = document.getElementById("galleryGrid");

const filterButtons = document.querySelectorAll(".filter-btn");

const totalCount = document.getElementById("totalCount");

const lightbox = document.getElementById("lightbox");

const lightboxImage = document.getElementById("lightboxImage");

const lightboxTitle = document.getElementById("lightboxTitle");

const lightboxCategory = document.getElementById("lightboxCategory");

const imageCounter = document.getElementById("imageCounter");

const closeLightbox = document.getElementById("closeLightbox");

const prevBtn = document.getElementById("prevBtn");

const nextBtn = document.getElementById("nextBtn");


// ==============================
// GALLERY RENDERING
// ==============================

let filteredImages = [...images];

let currentIndex = 0;


function renderGallery(data) {

    galleryGrid.innerHTML = "";

    totalCount.textContent = data.length;

    data.forEach((image, index) => {

        const card = document.createElement("div");

        card.className = "gallery-card";

        card.innerHTML = `

            <img
                src="${image.url}"
                alt="${image.title}"
                loading="lazy"
            >

            <div class="view-icon">
                <i class="fa-solid fa-arrow-up-right-from-square"></i>
            </div>

            <div class="card-info">

                <span>${image.category}</span>

                <h3>${image.title}</h3>

                <p>${image.description}</p>

            </div>

        `;

        card.addEventListener("click", () => {

            openLightbox(index);

        });

        galleryGrid.appendChild(card);

    });

}


// Initial Gallery
renderGallery(images);


// ==============================
// CATEGORY FILTERING
// ==============================

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        // Remove active class
        filterButtons.forEach(btn => {

            btn.classList.remove("active");

        });

        // Add active class
        button.classList.add("active");

        const category = button.dataset.filter;

        if (category === "all") {

            filteredImages = [...images];

        } else {

            filteredImages = images.filter(image => {

                return image.category === category;

            });

        }

        renderGallery(filteredImages);

    });

});


// ==============================
// OPEN LIGHTBOX
// ==============================

function openLightbox(index) {

    currentIndex = index;

    updateLightbox();

    lightbox.classList.add("active");

    document.body.style.overflow = "hidden";

}


// ==============================
// UPDATE LIGHTBOX
// ==============================

function updateLightbox() {

    const image = filteredImages[currentIndex];

    lightboxImage.src = image.url;

    lightboxImage.alt = image.title;

    lightboxTitle.textContent = image.title;

    lightboxCategory.textContent = image.category;

    imageCounter.textContent =

        `${String(currentIndex + 1).padStart(2, "0")} / ${String(filteredImages.length).padStart(2, "0")}`;

}


// ==============================
// NEXT IMAGE
// ==============================

function nextImage() {

    currentIndex++;

    if (currentIndex >= filteredImages.length) {

        currentIndex = 0;

    }

    updateLightbox();

}


// ==============================
// PREVIOUS IMAGE
// ==============================

function previousImage() {

    currentIndex--;

    if (currentIndex < 0) {

        currentIndex = filteredImages.length - 1;

    }

    updateLightbox();

}


// ==============================
// CLOSE LIGHTBOX
// ==============================

function closePreview() {

    lightbox.classList.remove("active");

    document.body.style.overflow = "";

}


// Button Events

closeLightbox.addEventListener("click", closePreview);

nextBtn.addEventListener("click", nextImage);

prevBtn.addEventListener("click", previousImage);


// Close when clicking outside image

lightbox.addEventListener("click", (event) => {

    if (event.target === lightbox) {

        closePreview();

    }

});


// ==============================
// KEYBOARD NAVIGATION
// ==============================

document.addEventListener("keydown", (event) => {

    if (!lightbox.classList.contains("active")) return;

    if (event.key === "ArrowRight") {

        nextImage();

    }

    if (event.key === "ArrowLeft") {

        previousImage();

    }

    if (event.key === "Escape") {

        closePreview();

    }

});


// ==============================
// MOBILE NAVIGATION
// ==============================

const menuBtn = document.getElementById("menuBtn");

const navMenu = document.querySelector(".navbar nav");

menuBtn.addEventListener("click", () => {

    navMenu.classList.toggle("show");

});


// Close mobile menu after clicking link

document.querySelectorAll(".navbar nav a").forEach(link => {

    link.addEventListener("click", () => {

        navMenu.classList.remove("show");

    });

});
