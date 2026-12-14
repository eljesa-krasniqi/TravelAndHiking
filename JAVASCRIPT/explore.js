let photo = document.getElementById("photo1");
let title1 = document.getElementById("main-title1");
let title2 = document.getElementById("main-title2");
let desc1 = document.getElementById("main-description");
let pageNumber = document.getElementById("page-number");
let slideOptions = document.querySelectorAll(".slide-option");

let offGrid = document.querySelector(".off-grid");
offGrid.addEventListener("click", function () {
    photo.src = "../imazhe/wp6506297-mountain-lake-ultra-hd-wallpapers.jpg";
    uptadeNavigation(offGrid, "01");
    title1.textContent = "TO ENDURE OR";
    title2.textContent = "TO EXPLORE";
    desc1.textContent = "Tuning in to the sounds of the world";
});

let features = document.querySelector(".features");
features.addEventListener("click", function () {
    photo.src = "../imazhe/wp8982698-4k-mountain-wallpapers.jpg";
    uptadeNavigation(features, "02");
    title1.textContent = "KINGDOM OF";
    title2.textContent = "FORTRESSES";
    desc1.textContent = "How diverse and far-flung Iron Age chiefdoms united to challenge the Assyrian Empire";
});

let exploring = document.querySelector(".exploring");
exploring.addEventListener("click", function () {
    photo.src = "../imazhe/907891-download-wallpaper-3840x2160-mountain-peak-tourists-trekking-nature-4k-uhd-169-hd-background.jpg";
    uptadeNavigation(exploring, "03");
    title1.textContent = "OFF THE GRID";
    title2.textContent = "San Agustín, Colombia";
    desc1.textContent = "“Walking is a man's best medicine.” — Hippocrates";
});

let musical = document.querySelector(".musical");
musical.addEventListener("click", function () {
    photo.src = "../imazhe/wp4291604.jpg";
    uptadeNavigation(musical, "04");
    title1.textContent = "MUSIC OF TIMES";
    title2.textContent = "Whimsical Sounds from the Mountains";
    desc1.textContent = "“Walking is a man's best medicine.” — Hippocrates";
});

let trending = document.querySelector(".trending");
trending.addEventListener("click", function () {
    photo.src = "../imazhe/wp9384871.jpg";
    uptadeNavigation(trending, "05");
    title1.textContent = "TRENDING";
    title2.textContent = "Secrets of the Seven Wonders";
    desc1.textContent = "Carry as little as possible, but choose that little with care.";
});

function uptadeNavigation(selectedOption, number) {
    pageNumber.textContent = number + " / 05";

    slideOptions.forEach(function (option) {
        option.classList.remove("active");
    });
    selectedOption.classList.add("active");
}

let stories = {
    hike: {
        tag: "RESCUE & SAFETY",
        title: "A Peaceful Hike Turned Dire",
        date: "12/11/2026",
        paragraphs: [
            "What started as a calm daytime hike quickly shifted when sudden weather changes rolled across the ridge and visibility dropped.",
            "After running low on food and water, the two hikers stayed near shelter and called for help before nightfall.",
            "Local mountain rescuers reached them safely hours later, and the teenager thanked the team for their quick response and guidance."
        ]
    },
    mountMorgan: {
        tag: "RESCUE & SAFETY",
        title: "Missing Hiker Found Dead After Fall on Mount Morgan",
        date: "10/13/2026",
        paragraphs: [
            "A hiker named Brian Seibert fell while descending from Mount Morgan, a peak in the Sierra Nevada range of California. The 53-year-old “peak bagger” was well known and loved in the area’s outdoor community. Mono County Sheriff Search and Rescue Team shared details about the search effort in a Facebook post.",
            "“On Monday, October 5th, at 1130 hours, the Team was paged by the Mono County Sheriff’s Office (MCSO) for a report of an overdue hiker (peak bagger), previously identified in a missing person’s report as Brian Seibert, who was last heard from after attempting Mt. Morgan via the North Ridge the night prior, at approximately 1900 hours,” wrote MCSO in the post.",
            "During the search effort, helicopter crews identified “an anomaly” near the bottom of Grand Central Couloir, a prominent east-facing gully off of the summit proper. The anomaly was Seibert, and MCSO determined that the victim “sustained an unsurvivable fall from a cliff band at the base of the couloir.”",
            "Sundi Reince commented on MCSO’s post, writing: “Brian is my ex husband and still a good friend. We were lucky to have that. His boys and I are so sad, we were always hoping he would be found maybe injured but alive. Even though that didn’t happen it was really comforting to know all the hard work you did for those days to find him. We are very grateful to you. This is heartbreaking, but just wanted to say we truly appreciate all you do. Thank you.”"
        ]
    },
   mtWhitney: {
        tag: "RESCUE & SAFETY",
        title: "Body Recovered From Mt. Whitney After Climber Missed Check out",
        date: "10/27/2026",
        paragraphs: [
            "A motel reported a guest missing after the person failed to check out. Search-and-rescue crews located the person’s body on Mount Whitney.",
            "Once the missed check-out raised concern, local authorities and search-and-rescue teams coordinated efforts to trace the climber’s last known route and high-altitude movement.",
            "Mount Whitney’s steep elevation, exposed ridges, and unpredictable alpine conditions make late-season ascents and descents especially demanding, underscoring the importance of clear itinerary plans and regular check-ins."
        ]
    },
};

let modal = document.getElementById("story-modal");
let modalTag = document.getElementById("modal-tag");
let modalTitle = document.getElementById("modal-title");
let modalDate = document.getElementById("modal-date");
let modalBody = document.getElementById("modal-body");
let closeBtn = document.querySelector(".story-close");
let readLinks = document.querySelectorAll(".read-story");

readLinks.forEach(function (link) {
    link.addEventListener("click", function (event) {
        event.preventDefault();

        let storyKey = link.getAttribute("data-story");
        let selectedStory = stories[storyKey];

        if (!selectedStory || !modal) {
            return;
        }

        modalTag.textContent = selectedStory.tag;
        modalTitle.textContent = selectedStory.title;
        modalDate.textContent = selectedStory.date;

        let htmlText = "";
        for (let i = 0; i < selectedStory.paragraphs.length; i++) {
            htmlText += "<p>" + selectedStory.paragraphs[i] + "</p>";
        }
        modalBody.innerHTML = htmlText;

        modal.classList.add("open");
        modal.setAttribute("aria-hidden", "false");
    });
});

function closeModal() {
    if (!modal) return;
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
}

if (closeBtn) {
    closeBtn.addEventListener("click", closeModal);
}

if (modal) {
    modal.addEventListener("click", function (event) {
        if (event.target === modal) {
            closeModal();
        }
    });
}

document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && modal && modal.classList.contains("open")) {
        closeModal();
    }
});
let track = document.getElementById("tripsTrack");
let prevBtn = document.querySelector(".prev-btn");
let nextBtn = document.querySelector(".next-btn");

if (track && prevBtn && nextBtn) {
    nextBtn.addEventListener("click", function () {
        let maxScroll = track.scrollWidth - track.clientWidth;

        if (track.scrollLeft >= maxScroll - 5) {
            track.scrollTo({
                left: 0,
                behavior: "smooth"
            });
        } else {
            track.scrollBy({
                left: 320,
                behavior: "smooth"
            });
        }
    });

    prevBtn.addEventListener("click", function () {
        let maxScroll = track.scrollWidth - track.clientWidth;

        if (track.scrollLeft <= 5) {
            track.scrollTo({
                left: maxScroll,
                behavior: "smooth"
            });
        } else {
            track.scrollBy({
                left: -320,
                behavior: "smooth"
            });
        }
    });
}
const destData = {
    "Italy": {
        headline: "Trekking Trips Across Highlands & Ridges",
        intro: "If you're planning to hike across the Scottish Highlands and rocky ridges, our routes offer a steady pace, wide views over green valleys, and local guides who know every trail and shifting mountain weather.",
        specialTitle: "What Makes Our UK Trail Special?",
        specialPhoto: "../imazhe/italyr-man-and-woman-standing-view-of-dolomites-2048x1364.webp",
        highlights: [
            ["Scenic Ridge Routes", "Curated trails along dramatic ridges with sweeping views over open valleys."],
            ["Balanced Daily Pace", "Well-measured daily stages so you can enjoy the scenery without rushing."],
            ["Local Trail Guides", "Experienced guides who adapt the route to daily weather conditions."]
        ],
        gallery: [
            "../imazhe/italy-of-amalfi-coast-from-sea-italy-1680x1116.jpg",
            "../imazhe/italy-of-taormina-town-sicily-architecture-2048x1365.webp",
            "../imazhe/italyr-man-and-woman-standing-view-of-dolomites-2048x1364.webp",
            "../imazhe/italy-man-standing-in-front-of-deli-storefront-italy-1680x1120.jpg"
        ],
        trips: [
            {
                tag: "Small Group Adventure",
                title: "Hiking Corsica & Sardinia",
                location: "France, Italy",
                level: "Level 3+",
                days: "11 Days",
                price: "From $7,895",
                img: "../imazhe/italytrip1-CORSARDN-punta-cristallo-sardinia-hiking-group-021224.webp"
            },
            {
                tag: "Small Group Adventure",
                title: "Hiking the Tour du Mont Blanc",
                location: "France, Italy, Switzerland",
                level: "Level 5",
                days: "9 Days",
                price: "From $6,995",
                img: "../imazhe/italytrip2reflection-mountain-tour-du-mont-blanc-alps-adventure-couple-012224.webp"
            },
            {
                tag: "Small Group Adventure",
                title: "Hiking in the Cortina Dolomites",
                location: "Italy",
                level: "Level 4/5",
                days: "8 Days",
                price: "From $6,195",
                img: "../imazhe/italytrip1-CORSARDN-punta-cristallo-sardinia-hiking-group-021224.webp"
            },
            {
                tag: "Small Group Adventure",
                title: "Hiking Amalfi & Capri",
                location: "Italy",
                level: "Level 3+",
                days: "9 Days",
                price: "From $7,795",
                img: "../imazhe/italytrip4-AMALFI-sentiero-degli-dei-coastal-hiking-trail-italy.webp"
            }
        ]
    },
    "Alps": {
        headline: "Trekking Trips to the Alpine Peaks",
        intro: "Alpine trails bring together snow-dusted summits, calm mountain lakes, and high meadows. Every day on the trail is planned to balance unforgettable views with comfortable recovery.",
        specialTitle: "What Makes Our Alps Climb Special?",
        specialPhoto: "../imazhe/alps-chamonix-mont-blanc-2-2048x1366.jpg.webp",
        highlights: [
            ["Gradual Elevation", "Thoughtful elevation gains that help you adjust naturally to higher altitudes."],
            ["Crystal Alpine Lakes", "Stops beside clear mountain lakes and reflective high-altitude waters."],
            ["Trusted Mountain Routes", "Proven paths with strong safety standards and clear navigation."]
        ],
        gallery: [
            "../imazhe/alps-dolomites-meadow-2048x1366.jpg.webp",
            "../imazhe/alps-happy-hikers-2048x1360.jpg.webp",
            "../imazhe/alps-hikers-trail-2048x1366.jpg.webp",
            "../imazhe/alps-italy-meal.jpg.webp",
            "../imazhe/alps-waterfall-switzerland-2048x2048.jpg.webp",
        
        ],
        trips: [
    {
        tag: "Small Group Adventure",
        title: "Hiking Engadine to Lake Como",
        location: "Switzerland, Italy",
        level: "Level 4",
        days: "11 Days",
        price: "From $9,695",
        img: "../imazhe/alptrip3-switzerland-matterhorn-hikers-lake.webp"
    },
    {
        tag: "Small Group Adventure",
        title: "Hiking Bergamo to Innsbruck",
        location: "Italy, Switzerland, Austria, Liechtenstein",
        level: "Level 3+",
        days: "12 Days",
        price:"From$8,495",
        img: "../imazhe/alptrip2-BERGAMO-weissfluhjoch-hiking-tour-switzerland-012224.webp"
    },
    {
        tag: "Small Group Adventure",
        title: "Treasures of Mont Blanc",
        location: "France, Italy, Switzerland",
        level: "Level 3",
        days: "11 Days",
        price: "From $7,9955",
        img: "../imazhe/alptrip1-ENGADIN-morteratsch-glacier-engadin-swiss-alps-hiker.webp"
    },
    {
     tag: "Small Group Adventure",
     title: "Hiking in Slovenia",
     location: "Slovenia",
     level: "Level 3",
     days: "12 Days",
     price: "From $6,495",
     img: "../imazhe/alpsss-BLANCMED-hikers-cross-lac-du-vaches-french-alps-vanoise-012324.jpg"
            },
]
    },
    "New Zealand": {
        headline: "Trekking Trips Through Green Valleys",
        intro: "From lush forests to wide valleys, experiencing New Zealand gives you a sense of unspoiled nature and quiet space away from everyday noise.",
        specialTitle: "What Makes Our New Zealand Journey Special?",
        specialPhoto: "../imazhe/woman-sea-kayaking-coastline-abel-tasman--2048x1365.webp",
        highlights: [
            ["Lush Native Landscapes", "Walks through dense greenery and vibrant natural trails."],
            ["Uncrowded Trails", "Quieter routes where the focus stays on nature and stillness."],
            ["Flexible Exploration", "Plenty of time for photography, rest, and taking in the landscape."]
        ],
        gallery: [
            "../imazhe/wanaka-three-hikers-happy-jumping-peaks-2048x1365.webp",
            "../imazhe/mount-cook-woman-hiker-2048x1365.webp",
            "../imazhe/waterfall-ship-tourist-passengers-2048x1362.webp",
            "../imazhe/milford-sound-sunset-one-person-peaks-2048x1367.webp",
            "../imazhe/taranaki-coast-rock-arch-beach-one-person-2048x1536.webp",
        ],
        trips: [
    {
        tag: "Cruise Collection",
        title: "Antarctica: Voyage through the Ross Sea",
        location: "New Zealand, Antarctica",
        level: "Level 1+",
        days: "28 Days",
        price: "From $33,075",
        img: "../imazhe/newzelandtrip2-PICANT-tourists-on-viewing-platform-sea-moutains-antarctica.webp"
    },
    {
        tag: "Cruise Collection",
        title: "Epic Antarctica: Crossing the 7th Continent",
        location: "Antarctica, New Zealand, Argentina",
        level: "Level 1+",
        days: "34 Days",
        price: "From $45,895",
        img: "../imazhe/newzelandtrip1-ross-sea-scott-shackleton-zodiac-ship-penguins-2048x1346.webp"
    },
    {
        tag: "Small Group Adventure",
        title: "New Zealand: Hidden Treasures of the Far North",
        location: "New Zealand",
        level: "Level 2+",
        days: "9 Days",
        price: "From $6,295",
        img: "../imazhe/newzelandddd-bridge-to-nowhere-new-zealand-wanganui.webp"
    },
    {
        tag: "Small Group Adventure",
        title: "Hiker's Journey to New Zealand",
        location: "New Zealand",
        level: "Level 4",
        days: "12 Days",
        price: "From $7,895",
        img: "../imazhe/newzelanda-NZOTBP-two-backpackers-hiking-trail-christchurch-new-zealand.webp"
    },
]


        
},
    "Patagonia": {
        headline: "Trekking Trips Across Wild Horizons",
        intro: "Patagonia offers wide-open spaces, dramatic granite towers, and crisp southern winds. It is built for hikers drawn to bold landscapes and raw natural beauty.",
        specialTitle: "What Makes Our Patagonia Route Special?",
        specialPhoto: "../imazhe/patagonia-sunset-mt-fitz-roy-2048x1366.jpg.webp",
        highlights: [
            ["Dramatic Granite Peaks", "Direct views toward sharp peaks and towering rock formations."],
            ["Glacial & Lake Views", "Trails passing cold glacial waters, ice, and sweeping basins."],
            ["Prepared for Weather Shifts", "Careful planning for fast-changing southern mountain weather."]
        ],
        gallery: [
            "../imazhe/patagonia-club-house.jpg.webp",
            "../imazhe/patagonia-expedition-boat.jpg.webp",
            "../imazhe/patagonia-landscape-2048x1366.jpg.webp",
            "../imazhe/patagonia-sunset-mt-fitz-roy-2048x1366.jpg.webp",
            "../imazhe/patagonia-chef.webp",
        ],
        trips: [
    {
        tag: "Cruise Collection",
        title: "Darwin's Route: Cruising through Patagonia",
        location: "Argentina, Chile",
        level: "Level 1",
        days: "9 Days",
        price: "From $8,509",
        img: "../imazhe/patagoniatrip1.-DARWINRT-australis-ventus-cruise-ship-glacier-chile-fjords-tour.jpg"
    },
    {
        tag: "Cruise Collection",
        title: "Tierra del Fuego, Punta Arenas to Ushuaia",
        location: "Argentina, Chile",
        level: "Level 1+",
        days: "5 Days",
        price: "From $2,435",
        img: "../imazhe/patagoniatrip2-PATEXTPU-patagonia-argentina-cruise-ship-glacier-nature-tour-2048x1365.webp"
    },
    {
        tag: "Small Group Adventure",
        title: "Patagonia: Tracking Pumas & Cruising the Fjords",
        location: "Argentina, Chile",
        level: "Level 2",
        days: "11 Days",
        price: "From $14,395",
        img: "../imazhe/patagonia33-PATWILD-petrohue-waterfalls-chile-landscape.jpg"
    },
    {
        tag: "Small Group Adventure",
        title: "Remote Parks of Patagonia's Wild North",
        location: "Chile",
        level: "Level 3",
        days: "10 Days",
        price: "From $8,795",
        img: "../imazhe/patagoniaa-PATPUMAS-puma-tracking-trip-torres-del-paine-patagonia-012424.webp"
    }
   ]
    },
    "Himalayas": {
        headline: "Trekking Trips to High Glaciers",
        intro: "Climbing in the high Himalayas calls for calm focus, preparation, and a steady rhythm. Each stage brings glaciers, high ridges, and a rare sense of scale.",
        specialTitle: "What Makes Our Himalayas Climb Special?",
        specialPhoto: "../imazhe/himalayas-everest-base-camp-hiker-2048x1367.jpg.webp",
        highlights: [
            ["Steady Acclimatization", "Careful pacing to support safe acclimatization at high elevation."],
            ["Glacier & High Ridges", "Distinctive terrain with snow, ice, and views across major peaks."],
            ["Focused Safety First", "Full priority on safety, support, and group rhythm."]
        ],
        gallery: [
            "../imazhe/himalayas-nepal-dining.webp",
            "../imazhe/himalayas-novice-buddhist-monk.jpg.webp",
            "../imazhe/himalayas-punakha-dzong-2048x1212.jpg.webp",
            "../imazhe/himalyas-snow-leopard-2048x1338.jpg.webp",
            "../imazhe/himalayas-blue-bird-2048x1365.webp",
        ],
        trips: [
    {
        tag: "Private Journey",
        title: "Bhutan Private Journey",
        location: "Bhutan",
        level: "Level 3",
        days: "9 Days",
        price: "From $4,895",
        img: "../imazhe/himalayastrip1-DSPJBHUT10-tourist-spinning-prayer-wheels-bhutan.webp"
    },
    {
        tag: "Small Group Adventure",
        title: "Nepal: Lodge to Lodge Hiking in Upper Mustang",
        location: "Nepal",
        level: "Level 4",
        days: "16 Days",
        price: "From $8,195",
        img: "../imazhe/himalayass-MUSTLODG-mustang-nepal-village-stupa.webp"
    },
    {
        tag: "Small Group Adventure",
        title: "Pakistan: Hiking the Hunza Valley",
        location: "Pakistan",
        level: "Level 3+",
        days: "17 Days",
        price: "From $10,595",
        img: "../imazhe/himalayassss-zanskar-tourist-happy-monk-ladakh.webp"
    },
    {
        tag: "Small Group Adventure",
        title: "Hiker's Journey to Ladakh",
        location: "India",
        level: "Level 3+",
        days: "12 Days",
        price: "From $8,395",
        img: "../imazhe/himalayastrip5-gilgit-hunza-pakistan-mountains-blue-sky-2048x1365.webp"
    }
]
    },
    "Kilimanjaro": {
        headline: "Trekking Trips to the Roof of Africa",
        intro: "If you're planning to hike to the summit of Mt. Kilimanjaro, the highest mountain in Africa, a steady pace, thoughtful acclimatization, and experienced guides make all the difference on the mountain.",
        specialTitle: "What Makes Our Kilimanjaro Climb Special?",
        specialPhoto: "../imazhe/kilimanjaro.jpg",
        highlights: [
            ["Gradual Acclimatization", "Well-paced stages designed to help you adjust comfortably to high elevation."],
            ["Scenic High Slopes", "Broad views across shifting terrain from lush lower forests to high ridges."],
            ["Experienced Trail Support", "Knowledgeable guides and a steady rhythm from start to summit."]
        ],
        gallery: [
            "../imazhe/kilimanjaro-hiker-smiling-2048x1367.jpg",
            "../imazhe/kilimanjaro-summit.jpg",
            "../imazhe/kilimanjaroexpr.jpg",
            "../imazhe/kilimanjaroe.jpg",
           
        ],
        trips: [
            {
        tag: "Private Journey",
        title: "Kilimanjaro Private Journey",
        location: "Tanzania",
        level: "Level 6+",
        days: "11 Days",
        price: "From $8,395",
        img: "../imazhe/kilimanjaro-summit.jpg"
    },
    {
        tag: "Small Group Adventure",
        title: "7 Days Machame Route",
        location: "Marangu ",
        level: "Level 5",
        days: "7 Days",
        price: "From $2,185",
        img: "../imazhe/lite-series-09.jpg"
    },
   {
        tag: "Small Group Adventure",
        title: "8 Days Lemosho Route Trek",
        location: "Lemosho ",
        level: "Level 5+",
        days: "8 Days",
        price: "From $2,520",
        img: "../imazhe/kilimanjaro-campers-2048x2048.jpg.webp"
    },
    {
        tag: "Small Group Adventure",
        title: "6 Days Marangu Route",
        location: "Tanzania ",
        level: "Level 5",
        days: "6 Days",
        price: "From $2,145",
        img: "../imazhe/feti-2-7ii-2ajh.jpg"
    }    
]


    }
};

const cards = document.querySelectorAll(".trip-card");
const panel = document.getElementById("destination-details");

let activeName = "";
let photoIndex = 0;

function showDestination(name, shouldScroll) {
    const data = destData[name];
    if (!data || !panel) return;

    activeName = name;
    const pics = data.gallery;
    const prevPic = pics[(photoIndex - 1 + pics.length) % pics.length];
    const mainPic = pics[photoIndex % pics.length];
    const nextPic = pics[(photoIndex + 1) % pics.length];

    let points = "";
    for (let i = 0; i < data.highlights.length; i++) {
        points += "<li><strong>" + data.highlights[i][0] + " —</strong> " + data.highlights[i][1] + "</li>";
    }

    let tripsCards = "";
    if (data.trips) {
        for (let i = 0; i < data.trips.length; i++) {
            let trip = data.trips[i];
            tripsCards += '<div class="trip-box">';
            tripsCards += '<img src="' + trip.img + '" alt="' + trip.title + '">';
            tripsCards += '<div class="trip-info">';
            tripsCards += '<span class="tag">' + trip.tag + '</span>';
            tripsCards += '<h4>' + trip.title + '</h4>';
            tripsCards += '<p>Location: ' + trip.location + '</p>';
            tripsCards += '<p>Level: ' + trip.level + '</p>';
            tripsCards += '<p>Duration: ' + trip.days + '</p>';
            if (trip.price) {
            }
            tripsCards += '</div>';
            tripsCards += '</div>';
        }
    }

    panel.style.display = "block";
    panel.innerHTML = `
    <div class="all-trips">
            <div class="all-trips-top">
                <h3>All Trips to ${name}</h3>
            </div>
            <div class="trips-row">${tripsCards}</div>
            <a href="contact.html" class="contact-more-btn">Contact Us About More</a>
        </div>
        <div class="exp-top-bar">
            <button type="button" class="dest-close-btn" onclick="hideDestination()">Close &times;</button>
        </div>

        <div class="exp-intro-grid">
            <h2>${data.headline}</h2>
            <p>${data.intro}</p>
        </div>

        <div class="exp-special-section">
            <div class="exp-special-text">
                <h3>${data.specialTitle}</h3>
                <ul class="exp-special-list">${points}</ul>
            </div>
            <div class="exp-special-photo">
                <img src="${data.specialPhoto}" alt="${name}">
            </div>
        </div>

        <div class="exp-dark-showcase">
            <h3>Experience ${name}</h3>
            <div class="exp-gallery-wrap">
                <button type="button" class="exp-gal-btn" onclick="changePhoto(-1)">&lt;</button>
                <img src="${prevPic}" alt="${name}" class="exp-side-img">
                <img src="${mainPic}" alt="${name}" class="exp-center-img">
                <img src="${nextPic}" alt="${name}" class="exp-side-img">
                <button type="button" class="exp-gal-btn" style="left: auto; right: 28px;" onclick="changePhoto(1)">&gt;</button>
            </div>
        </div>
    `;

    if (shouldScroll) {
        panel.scrollIntoView({ behavior: "smooth", block: "start" });
    }
}

function changePhoto(step) {
    const data = destData[activeName];
    if (!data) return;  
    photoIndex = (photoIndex + step + data.gallery.length) % data.gallery.length;
    showDestination(activeName, false);
}

function hideDestination() {
    if (panel) panel.style.display = "none";
}

cards.forEach(function (card) {
    card.addEventListener("click", function () {
        const label = card.querySelector(".trip-label");
        if (!label) return;
        photoIndex = 0;
        showDestination(label.textContent.trim(), true);
    });
});
