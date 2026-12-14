const destinationsData = {
    indonesia: {
        region: "SOUTHEAST ASIA",
        heroTitle: "Indonesia Hiking Tours",
        heroImg: "../imazhe/indonesiaa.webp",
        introHeading: "Volcanic Peaks & Tropical Highlands",
        introText:
            "Dramatic volcanic ridges, emerald rice terraces, and misty crater lakes make Indonesia an unforgettable destination for hikers. From sunrise ascents on Mount Bromo and Mount Rinjani to lush jungle trails across Bali and Java, our guided expeditions connect you with local culture and breathtaking landscapes.",
        splitHeading: "What Makes Our Indonesia Hiking Trips Special?",
        splitImg: "../imazhe/12-TIGERIND-wild-royal-bengal-tiger-jumping-india-1680x2240.jpg",
        ctaText: "BOOK INDONESIA TRIP",
        highlights: [
            {
                title: "Sunrise Volcanic Summits",
                text: "Climb iconic volcanoes like Mount Rinjani and Mount Ijen with timed departures to catch panoramic sunrise views above the clouds."
            },
            {
                title: "Expert Local Mountain Guides",
                text: "Our certified Indonesian guides share deep knowledge of volcanic terrain, island traditions, and safe high-ridge navigation."
            },
            {
                title: "Handpicked Eco-Lodges & Camps",
                text: "Stay in boutique highland lodges and fully supported mountain camps with hot meals prepared fresh along the trail."
            },
            {
                title: "Authentic Cultural Encounters",
                text: "Walk through traditional Sasak and Balinese villages, visit spice plantations, and experience local hospitality firsthand."
            }
        ],
        reviews: [
            {
                quote: "Watching the sunrise over volcanic ridges with such an attentive local team was a highlight of our travels.",
                author: "Hannah M.",
                location: "Seattle, WA"
            },
            {
                quote: "Every detail ran smoothly, from early highland trail starts to welcoming island stays.",
                author: "Tariq N.",
                location: "Toronto, ON"
            },
            {
                quote: "Lush tropical paths, dramatic craters, and warm hospitality made every day feel special.",
                author: "Maya L.",
                location: "Melbourne, Australia"
            }
        ]
    },
    egypt: {
        region: "NORTH AFRICA",
        heroTitle: "Egypt Hiking Tours",
        heroImg: "../imazhe/egypt1.jpg",
        introHeading: "Desert Canyons & Ancient Horizons",
        introText:
            "Golden desert dunes, rugged Sinai peaks, and timeless monuments make Egypt a remarkable place to explore on foot. Whether trekking Mount Sinai at dawn, crossing Red Sea mountain trails, or walking ancient routes near Luxor and Aswan, our itineraries blend adventure with living history.",
        splitHeading: "What Makes Our Egypt Hiking Trips Special?",
        splitImg: "../imazhe/egypt2ooking-at-tomb-valley-of-kings-luxor-egypt-ruins.webp",
        ctaText: "BOOK EGYPT TRIP",
        highlights: [
            {
                title: "Sinai Mountain & Canyon Trails",
                text: "Hike through colored sandstone canyons and ascend Mount Sinai for sweeping views across the desert peninsula."
            },
            {
                title: "Bedouin Guides & Hospitality",
                text: "Travel alongside experienced Bedouin trail leaders who know every desert pass, oasis, and star-filled camp spot."
            },
            {
                title: "Seamless History & Trail Balance",
                text: "Pair active morning hikes with private guided visits to ancient temples, tombs, and Nile riverside landmarks."
            },
            {
                title: "Comfortable Desert Stays",
                text: "Rest in welcoming eco-camps and historic Nile hotels designed for comfort after full days on the trail."
            }
        ],
        reviews: [
            {
                quote: "We were blown away by the accommodations in the mountain lodges—a far cry from camping!",
                author: "Louise V.",
                location: "South Casco, ME"
            },
            {
                quote: "Arriving at the Sun Gate above Machu Picchu at sunrise with our local guide was unforgettable.",
                author: "Daniel K.",
                location: "Chicago, IL"
            }
        ],
     reviews: [
            {
                quote: "Walking quiet desert canyons and pairing ancient history with open landscapes made this trip unforgettable.",
                author: "Claire R.",
                location: "Boston, MA"
            },
            {
                quote: "Every route was timed smartly for the weather, and our guide shared rich stories along the way.",
                author: "Omar H.",
                location: "London, UK"
            },
            {
                quote: "Spending evenings under wide desert skies after exploring timeless sites was pure magic.",
                author: "Nadia S.",
                location: "Vienna, Austria"
            }
        ]
        
    },
    peru: {
        region: "LATIN AMERICA",
        heroTitle: "Peru Hiking Tours",
        heroImg: "../imazhe/peru5-llamas-bridge-2048x1360.jpg",
        introHeading: "Ancient Ruins & Andean Adventures",
        introText:
            "Breathtaking landscapes, abundant archaeological sites, fabulous cuisine, and vibrant textiles make Peru a world-class destination. Whether you choose a cultural exploration of the Sacred Valley or an exhilarating trek along the Inca Trail to Machu Picchu, our expert Trip Leaders immerse you in the culture and landscapes.",
        splitHeading: "What Makes Our Peru Hiking Trips Special?",
        splitImg: "../imazhe/peru2-babyllama.jpg",
        ctaText: "BOOK PERU TRIP",
        highlights: [
            {
                title: "Decades of Experience in the Andes",
                text: "Carefully paced itineraries designed for smooth acclimatization and quiet access to Peru's most rewarding mountain passes."
            },
            {
                title: "Travel With Incomparable Trip Leaders",
                text: "Our leaders bring deep local knowledge of Inca history and Quechua culture, enriching every step of the journey."
            },
            {
                title: "The Best Lodges and Camping Amenities",
                text: "Stay in scenic Sacred Valley lodges and well-equipped mountain camps with warm dining tents and comfortable sleeping gear."
            },
            {
                title: "A True Insider's Experience",
                text: "Visit local weavers and artisans, enjoy traditional Andean dishes, and explore lesser-known ruins in the high Andes."
            }
        ],
        
        reviews: [
            {
                quote: "We were blown away by the accommodations in the mountain lodges—a far cry from camping!",
                author: "Louise V.",
                location: "South Casco, ME"
            },
            {
                quote: "Arriving at the Sun Gate above Machu Picchu at sunrise with our local guide was unforgettable.",
                author: "Daniel K.",
                location: "Chicago, IL"
            }
        ]
    }
};

const params = new URLSearchParams(window.location.search);
const placeKey = (params.get("place") || "peru").toLowerCase();
const current = destinationsData[placeKey] || destinationsData.peru;

document.title = `${current.heroTitle} — Edge`;
document.getElementById("heroRegion").textContent = current.region;
document.getElementById("heroTitle").textContent = current.heroTitle;
document.getElementById("heroImg").src = current.heroImg;
document.getElementById("heroImg").alt = current.heroTitle;

document.getElementById("introHeading").textContent = current.introHeading;
document.getElementById("introText").textContent = current.introText;

document.getElementById("splitHeading").textContent = current.splitHeading;
document.getElementById("splitImg").src = current.splitImg;
document.getElementById("splitImg").alt = current.heroTitle;

const formattedPlace = placeKey.charAt(0).toUpperCase() + placeKey.slice(1).toLowerCase();
bookBtn.textContent = current.ctaText;
bookBtn.href = `bookpage.html?dest=${encodeURIComponent(formattedPlace)}`;

const list = document.getElementById("highlightsList");
list.innerHTML = current.highlights
    .map(item => `<li><strong>${item.title}</strong> — ${item.text}</li>`)
    .join("");

    const reviews = current.reviews || [];
let reviewIndex = 0;

const reviewQuoteEl = document.getElementById("reviewQuote");
const reviewAuthorEl = document.getElementById("reviewAuthor");
const reviewLocationEl = document.getElementById("reviewLocation");
const prevReviewBtn = document.getElementById("prevReviewBtn");
const nextReviewBtn = document.getElementById("nextReviewBtn");

function renderReview() {
    if (!reviews.length || !reviewQuoteEl) return;
    const item = reviews[reviewIndex];
    reviewQuoteEl.textContent = item.quote;
    reviewAuthorEl.textContent = item.author;
    reviewLocationEl.textContent = item.location;
}

if (prevReviewBtn) {
    prevReviewBtn.addEventListener("click", () => {
        if (!reviews.length) return;
        reviewIndex = (reviewIndex - 1 + reviews.length) % reviews.length;
        renderReview();
    });
}

if (nextReviewBtn) {
    nextReviewBtn.addEventListener("click", () => {
        if (!reviews.length) return;
        reviewIndex = (reviewIndex + 1) % reviews.length;
        renderReview();
    });
}

renderReview();

