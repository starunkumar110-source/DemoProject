// Image Datasets for About Cards Feature Popups
const featureImages = {
    flowers: {
        title: "Fresh Flower Arrangements",
        data: [
            { url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSX2_66h4BUYPviYUYdprPl6wo1sX_RylYctyG5zW2wAg&s=10", label: "Fresh Red Roses Entry Arch" },
            { url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQin4pvcS7tykpFpwLjyDTtLsezVtY-Byz9LGKBNGsTmw&s=10", label: "Marigold Yellow Mandap" },
            { url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRiy8g_eL1hIxHhQxZgtGRILvcdrCxyU5_9cRKPZ6P0Eg&s=10", label: "Exotic Orchid Garland Setup" },
            { url: "https://hindi.cdn.zeenews.com/hindi/sites/default/files/2025/10/08/4180757-flower-rangoli-4.jpg", label: "Exotic Orchid Garland Setup" }
        ]
    },
    entries: {
        title: "Grand Special Entry Effects",
        data: [
            { url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQODJivnNjqCnWvcx0xx7_peFbyKaydbRfMnq_nsPB5djoT5j--sIvTV2dv&s=10", label: "Cold Pyro Sparkler Entry" },
            {
                url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS2fB2RnkBpJZejSXadrdN4s1lqKH0nUjcWWnkd6T_CP_Ui0bpa7V1pB1E&s=10", label: "Dry Ice Smoke Walkway"
            },
            { url: "https://www.womangettingmarried.com/wp-content/uploads/2025/03/elegant-wedding-entryway-decor-683x1024.jpg", label: "Rotating Miller Cold Spark" },
            { url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQRfP8jNOzJyv8VuCYOM9xAkdTZbupMhUlYMKtm4PzVeNhWr-oK6tS337HG&s=10", label: "Rotating Miller Cold Spark" }
        ]
    },
    setups: {
        title: "Customized Budget & Theme Setups",
        data: [
            { url: "https://prakasheventsdecoration.com/assets/images/setup-1778331967.webp", label: "Royal Stage & Mandap Setup" },
            { url: "https://prakasheventsdecoration.com/assets/images/setup-1778331078.webp", label: "Custom Mehndi Jhula Setup" },
            { url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT91IQgOIEP-nOsnRYjyW600jci9im_VbcZCLBy-Hkdpg&s", label: "Budget Friendly Haldi Stage" },
            { url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSNsRjtIhx-xPZgPcbRioe20gbWvZM0od9vnvq9Ryr3hZu9DEFQUAQWSVY&s=10", label: "Budget Friendly Haldi Stage" }
        ]
    }
};

// Function to Open Feature Gallery Modal
function openFeatureGallery(category) {
    const modal = document.getElementById('featureModal');
    const title = document.getElementById('featureModalTitle');
    const grid = document.getElementById('featureGalleryGrid');

    if (!modal || !title || !grid) return;

    const selected = featureImages[category];
    if (!selected) return;

    title.innerText = selected.title;
    grid.innerHTML = "";

    selected.data.forEach(item => {
        const card = document.createElement('div');
        card.className = 'feature-img-card';
        card.innerHTML = `
            <img src="${item.url}" alt="${item.label}">
            <span>${item.label}</span>
        `;
        grid.appendChild(card);
    });

    modal.style.display = 'block';
}

// Function to Close Feature Gallery Modal
function closeFeatureGallery() {
    const modal = document.getElementById('featureModal');
    if (modal) modal.style.display = 'none';
}

// Main DOM Listener
document.addEventListener("DOMContentLoaded", function () {

    // 1. Navigation Mobile Menu Toggle
    const mobileMenu = document.getElementById("mobile-menu");
    const navLinks = document.querySelector(".nav-links");

    if (mobileMenu && navLinks) {
        mobileMenu.addEventListener("click", function () {
            navLinks.classList.toggle("show");
        });

        document.querySelectorAll(".nav-links a").forEach(link => {
            link.addEventListener("click", () => navLinks.classList.remove("show"));
        });
    }

    // 2. Portfolio Gallery Filter (All, Haldi, Mehndi, Car, etc.)
    const filterBtns = document.querySelectorAll(".filter-btn");
    const galleryCards = document.querySelectorAll(".gallery-card");

    if (filterBtns.length > 0 && galleryCards.length > 0) {
        filterBtns.forEach(btn => {
            btn.addEventListener("click", function () {
                filterBtns.forEach(b => b.classList.remove("active"));
                this.classList.add("active");

                const filter = this.getAttribute("data-filter");

                galleryCards.forEach(card => {
                    if (filter === "all" || card.classList.contains(filter)) {
                        card.style.display = "block";
                    } else {
                        card.style.display = "none";
                    }
                });
            });
        });
    }

    // 3. Image Lightbox Modal View (for Main Portfolio Gallery)
    const modal = document.getElementById("imageModal");
    const fullImg = document.getElementById("fullImg");
    const closeModal = document.querySelector(".close-modal");
    const galImages = document.querySelectorAll(".gal-img");

    if (modal && fullImg) {
        galImages.forEach(img => {
            img.addEventListener("click", function () {
                modal.style.display = "block";
                fullImg.src = this.src;
            });
        });

        if (closeModal) {
            closeModal.addEventListener("click", () => modal.style.display = "none");
        }

        modal.addEventListener("click", (e) => {
            if (e.target !== fullImg) modal.style.display = "none";
        });
    }

    // 4. WhatsApp Quick Booking Inquiry Form Handler
    const inquiryForm = document.getElementById("inquiryForm");
    if (inquiryForm) {
        inquiryForm.addEventListener("submit", function (e) {
            e.preventDefault();

            const name = document.getElementById("custName") ? document.getElementById("custName").value : "";
            const phone = document.getElementById("custPhone") ? document.getElementById("custPhone").value : "";
            const service = document.getElementById("custService") ? document.getElementById("custService").value : "";

            const message = `Hello Shri Ram Events,%0A%0AMy Name: ${encodeURIComponent(name)}%0AMobile: ${encodeURIComponent(phone)}%0ARequired Service: ${encodeURIComponent(service)}%0A%0APlease share availability and pricing details.`;

            window.open(`https://wa.me/919024055240?text=${message}`, '_blank');
        });
    }

    // 5. Close Feature Modal on Outside Click
    window.addEventListener('click', function (e) {
        const featureModal = document.getElementById('featureModal');
        if (e.target === featureModal) {
            featureModal.style.display = 'none';
        }
    });
});




// Image Datasets for All 8 Signature Services (2 Images Each)
const serviceImages = {
    dryIce: {
        title: "Dry Ice Smoke Entry (2 Photos)",
        data: [
            { url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTIoOWMLyz7VUFW8mJwktDPGI4PyQn9jDaaw2XQvFMDpA&s=10", label: "Dense Fog Cloud Couple Entry" },
            { url: "https://www.flowernpetals.com/wp-content/uploads/2025/01/dry-ice.webp", label: "Dry Ice Stage Atmosphere" }
        ]
    },
    miller: {
        title: "Miller Wheel Sparkler Entry (2 Photos)",
        data: [
            { url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSUFAAkXqSPzCarD_erbJ_ztyk2XbkWjwwAXyNk6uH06Dj8krycEvV4a12P&s=10", label: "Spinning Wheel Sparklers" },
            { url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQfWMHhwFSY3v0FVAdI6KAUo-VO_3SWUv23yiYyox2LIEdgGGUM9jpHehDN&s=10", label: "Miller Cold Spark Setup" }
        ]
    },
    pyro: {
        title: "Pyro Cold Sparks Setup (2 Photos)",
        data: [
            { url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRzJOW39H0JcVepmVRoNtIg-M_cggrqI3jE8DuuEzd6oLIvxzOuewPxHmB_&s=10", label: "Cold Pyro Sparklers Pathway" },
            { url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSBSr_dyJafYZc6a1aqAThglEVvWe4esCavlLzcf7TVxKR1_qqgEo7yAyc&s=10", label: "Stage Cold Fireworks" }
        ]
    },
    royalEntry: {
        title: "Royal Bridal & Groom Entry (2 Photos)",
        data: [
            { url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR7F2DAGQlLYEVBWPkMPpuz6iroCfJ1fD3qJkAWVEIqUXvVTeM3-ieTrks&s=10", label: "Traditional Designer Doli Walk" },
            { url: "https://cep-files-production.s3.ap-south-1.amazonaws.com/HeroImages/1773366915607-BIRDAL%20ENTRY%204.jpeg", label: "Grand Royal Theme Entry" }
        ]
    },
    haldiMehndi: {
        title: "Haldi & Mehndi Theme Decor (2 Photos)",
        data: [
            { url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRgDRobc7xwb9W6Q5zmqwp6A40hQqX84lZBMPGQjSvpZQ&s=10", label: "Yellow Marigold Haldi Backdrop" },
            { url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRyspio4Jcy8cngQ-oc4fWbSfll1Jox6ygLdWnycwoIuQZI6Uz2m9Y96M_T&s=10", label: "Colorful Floral Mehndi Jhula" }
        ]
    },
    mandapStage: {
        title: "Exquisite Mandap & Stage (2 Photos)",
        data: [
            { url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQRVFYKH-wOJ0N4Vd7aNiljZx3ZRJ5lQFwKFAh53cBrAZhRZXVmfKsmkfY&s=10", label: "Royal Stage Floral Drapes" },
            { url: "https://5.imimg.com/data5/SELLER/Default/2022/4/EE/PG/NV/150930028/stage-setup-design-jpg-500x500.jpg", label: "Luxury Wedding Mandap" }
        ]
    },
    carDecor: {
        title: "Luxury Car Floral Decor (2 Photos)",
        data: [
            {
                url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRGdjNqiF63pu-od-F5DWcFV__vTRrhgjFee9lF9kn20w&s", label: "Rose Heart Bridal Car Decor"
            },
            { url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT1z4yLG1CkS4ClCPzrJuRoR3WJmnayTEPZFaA0eX-3cB3I8RtD0xE5Hcw&s=10", label: "Designer Luxury Flower Hood" }
        ]
    },
    djSound: {
        title: "DJ & Concert Sound Lighting (2 Photos)",
        data: [
            { url: "https://images.jdmagicbox.com/v2/comp/delhi/v1/011pxx11.xx11.200522034109.z1v1/catalogue/raj-audio-and-dj-system-new-usmanpur-delhi-audio-speaker-manufacturers-pgzj78nydx.jpg", label: "High Bass Concert DJ Stage" },
            { url: "https://content3.jdmagicbox.com/v2/comp/rajkot/y7/0281px281.x281.190831113225.m8y7/catalogue/payal-dj-and-sound-system-150-feet-ring-road-rajkot-disc-jockey-kq5mf0tqxd.jpg", label: "Sharpy & Ambient Event Lights" }
        ]
    }
};



// Open Service Modal (For 8 Signature Services)
function openServiceGallery(serviceKey) {
    const modal = document.getElementById('serviceModal');
    const title = document.getElementById('serviceModalTitle');
    const grid = document.getElementById('serviceGalleryGrid');

    const selected = serviceImages[serviceKey];
    if (!selected) return;

    title.innerText = selected.title;
    grid.innerHTML = "";

    selected.data.forEach(item => {
        const card = document.createElement('div');
        card.className = 'feature-img-card';
        card.innerHTML = `
            <img src="${item.url}" alt="${item.label}">
            <span>${item.label}</span>
        `;
        grid.appendChild(card);
    });

    modal.style.display = 'block';
}

// Close Service Modal
function closeServiceGallery() {
    document.getElementById('serviceModal').style.display = 'none';
}