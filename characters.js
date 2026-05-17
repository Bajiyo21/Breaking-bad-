const characterData = [
    {
        name: "Walter White",
        playedBy: "Bryan Cranston",
        alias: "Heisenberg",
        role: "Main protagonist",
        overview: "Walter White is a high school chemistry teacher diagnosed with lung cancer. Struggling financially, he begins manufacturing methamphetamine with former student Jesse Pinkman to secure his family’s future. Over time, he transforms into the feared drug kingpin “Heisenberg.”",
        personality: ["Intelligent & calculating", "Pride-driven", "Manipulative", "Initially sympathetic, later ruthless"],
        skills: ["Chemistry expertise", "Strategic planning", "Leadership & intimidation"],
        relationships: ["Jesse Pinkman", "Skyler White", "Hank Schrader"],
        quote: "“I am the one who knocks.”",
        img: "character photos/walter.png"
    },
    {
        name: "Jesse Pinkman",
        playedBy: "Aaron Paul",
        alias: "Cap’n Cook",
        role: "Walter’s former student and business partner",
        overview: "Jesse Pinkman starts as a small-time drug dealer but becomes deeply involved in Walter White’s meth empire. Despite his criminal life, Jesse often shows compassion and emotional vulnerability.",
        personality: ["Emotional & loyal", "Impulsive", "Street-smart", "Morally conflicted"],
        skills: ["Drug distribution", "Survival instincts", "Adaptability"],
        relationships: ["Walter White", "Jane Margolis", "Andrea Cantillo"],
        quote: "“Yeah, science!”",
        img: "character photos/jesse.png"
    },
    {
        name: "Skyler White",
        playedBy: "Anna Gunn",
        alias: null,
        role: "Walter White’s wife",
        overview: "Skyler White is a strong-willed and intelligent woman who gradually discovers Walter’s criminal activities. She struggles between protecting her family and dealing with the consequences of Walter’s actions.",
        personality: ["Protective", "Intelligent", "Practical", "Emotionally resilient"],
        skills: ["Accounting & bookkeeping", "Problem-solving", "Family management"],
        relationships: ["Walter White", "Walter Jr.", "Ted Beneke"],
        quote: "“Someone has to protect this family from the man who protects this family.”",
        img: "character photos/skyle.png"
    },
    {
        name: "Gustavo Fring",
        playedBy: "Giancarlo Esposito",
        alias: "Gus",
        role: "Drug kingpin and businessman",
        overview: "Gus Fring operates the fast-food chain Los Pollos Hermanos as a front for a massive meth distribution network. Calm, professional, and terrifyingly precise, he becomes one of Walter White’s greatest enemies.",
        personality: ["Calm & disciplined", "Highly intelligent", "Patient & ruthless", "Secretive"],
        skills: ["Business management", "Logistics & strategy", "Intimidation"],
        relationships: ["Mike Ehrmantraut", "Walter White", "Hector Salamanca"],
        quote: "“I hide in plain sight.”",
        img: "character photos/gus.png"
    },
    {
        name: "Saul Goodman",
        playedBy: "Bob Odenkirk",
        alias: "Jimmy McGill",
        role: "Criminal lawyer",
        overview: "Saul Goodman is a flashy lawyer who helps criminals navigate legal trouble. He becomes an essential advisor to Walter and Jesse and later stars in the spin-off series Better Call Saul.",
        personality: ["Clever & persuasive", "Opportunistic", "Funny & charismatic", "Morally flexible"],
        skills: ["Legal expertise", "Negotiation", "Connections in the criminal world"],
        relationships: ["Walter White", "Jesse Pinkman", "Kim Wexler"],
        quote: "“Better call Saul!”",
        img: "character photos/goodman.png"
    },
    {
        name: "Hank Schrader",
        playedBy: "Dean Norris",
        alias: null,
        role: "DEA agent",
        overview: "Hank Schrader is Walter White’s brother-in-law and a determined DEA agent investigating the drug trade. He unknowingly hunts the mysterious Heisenberg for years.",
        personality: ["Tough & confident", "Loyal", "Persistent", "Courageous"],
        skills: ["Investigation", "Firearms & tactical operations", "Interrogation"],
        relationships: ["Walter White", "Marie Schrader", "Steve Gomez"],
        quote: "“You’re the smartest guy I ever met.”",
        img: "character photos/hank.png"
    },
    {
        name: "Marie Schrader",
        playedBy: "Betsy Brandt",
        alias: null,
        role: "Skyler’s sister and Hank’s wife",
        overview: "Marie Schrader provides emotional support to her family throughout the series. She is known for her outspoken personality and strong loyalty to Hank.",
        personality: ["Caring", "Emotional", "Talkative", "Protective"],
        skills: ["Medical support knowledge", "Emotional resilience"],
        relationships: ["Hank Schrader", "Skyler White", "Walter White family"],
        quote: "Famous Trait: Frequently wears purple clothing",
        img: "character photos/marie.png"
    },
    {
        name: "Mike Ehrmantraut",
        playedBy: "Jonathan Banks",
        alias: null,
        role: "Cleaner, fixer, and former police officer",
        overview: "Mike Ehrmantraut works as Gus Fring’s trusted fixer and enforcer. Highly experienced and calm under pressure, Mike is one of the most respected criminals in the series.",
        personality: ["Calm & disciplined", "Practical", "Stoic", "Highly observant"],
        skills: ["Surveillance", "Combat & firearms", "Problem-solving"],
        relationships: ["Gus Fring", "Saul Goodman", "Jesse Pinkman"],
        quote: "“No more half measures.”",
        img: "character photos/mike.png"
    }
];

let currentIndex = 0;
let lightbox, lightboxImg, lightboxClose;

function initCarousel() {
    const carouselPhotos = document.getElementById('carousel-photos');
    if (!carouselPhotos) return;

    lightbox = document.getElementById('lightbox');
    lightboxImg = document.getElementById('lightbox-img');
    lightboxClose = document.getElementById('lightbox-close');

    if (lightboxClose) {
        lightboxClose.addEventListener('click', closeLightbox);
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) closeLightbox();
        });
    }

    // Create Photo items
    characterData.forEach((char, index) => {
        const item = document.createElement('div');
        item.className = 'carousel-item';
        item.setAttribute('data-index', index);
        item.innerHTML = `<div class="char-photo" style="background-image: url('${char.img}');"></div>`;
        item.addEventListener('click', () => {
            if (currentIndex !== index) {
                currentIndex = index;
                updateCarousel();
            } else {
                openLightbox(char.img);
            }
        });
        carouselPhotos.appendChild(item);
    });

    // Add navigation buttons listener
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');

    if(prevBtn) prevBtn.addEventListener('click', () => {
        currentIndex = (currentIndex - 1 + characterData.length) % characterData.length;
        updateCarousel();
    });

    if(nextBtn) nextBtn.addEventListener('click', () => {
        currentIndex = (currentIndex + 1) % characterData.length;
        updateCarousel();
    });

    updateCarousel();
}

function updateCarousel() {
    const items = document.querySelectorAll('.carousel-item');
    
    items.forEach((item, index) => {
        item.className = 'carousel-item'; // reset classes
        
        let diff = index - currentIndex;
        
        // Handle wrap around for smooth visual indexing
        if (diff > characterData.length / 2) diff -= characterData.length;
        if (diff < -characterData.length / 2) diff += characterData.length;

        if (diff === 0) {
            item.classList.add('active');
            item.style.transform = `translateX(0) scale(1) translateZ(0)`;
            item.style.zIndex = 10;
            item.style.opacity = 1;
        } else if (diff === 1) {
            item.classList.add('next');
            item.style.transform = `translateX(130%) scale(0.85) translateZ(-100px) rotateY(-15deg)`;
            item.style.zIndex = 5;
            item.style.opacity = 0.6;
        } else if (diff === -1) {
            item.classList.add('prev');
            item.style.transform = `translateX(-130%) scale(0.85) translateZ(-100px) rotateY(15deg)`;
            item.style.zIndex = 5;
            item.style.opacity = 0.6;
        } else if (diff > 1) {
            item.style.transform = `translateX(220%) scale(0.7) translateZ(-200px) rotateY(-25deg)`;
            item.style.zIndex = 1;
            item.style.opacity = 0;
        } else if (diff < -1) {
            item.style.transform = `translateX(-220%) scale(0.7) translateZ(-200px) rotateY(25deg)`;
            item.style.zIndex = 1;
            item.style.opacity = 0;
        }
    });

    updateDetails(currentIndex);
}

function updateDetails(index) {
    const char = characterData[index];
    const detailsContainer = document.getElementById('character-details');
    if (!detailsContainer) return;
    
    const createList = (items) => items.map(item => `<li>${item}</li>`).join('');
    const aliasHtml = char.alias ? `<div class="char-alias">aka <span>${char.alias}</span></div>` : '';

    // Add fade out effect
    detailsContainer.style.opacity = 0;
    
    setTimeout(() => {
        detailsContainer.innerHTML = `
            <div class="details-header">
                <h2>${char.name}</h2>
                <div class="char-played-by">Played by: ${char.playedBy}</div>
                ${aliasHtml}
                <div class="char-role">${char.role}</div>
            </div>
            
            <div class="details-body">
                <p class="char-overview">${char.overview}</p>
                
                <div class="details-grid">
                    <div class="details-section">
                        <h3>Personality</h3>
                        <ul>${createList(char.personality)}</ul>
                    </div>
                    <div class="details-section">
                        <h3>Skills</h3>
                        <ul>${createList(char.skills)}</ul>
                    </div>
                </div>
                
                <div class="details-section" style="text-align: center;">
                    <h3>Key Relationships</h3>
                    <div class="char-tags" style="justify-content: center;">
                        ${char.relationships.map(rel => `<span class="tag">${rel}</span>`).join('')}
                    </div>
                </div>
                
                <div class="char-quote">${char.quote}</div>
            </div>
        `;
        // Fade back in
        detailsContainer.style.opacity = 1;
    }, 300); // Wait for fade out to complete before swapping content
}

function openLightbox(imgSrc) {
    if (!lightbox || !lightboxImg) return;
    lightboxImg.src = imgSrc;
    lightbox.classList.add('show');
}

function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove('show');
}

document.addEventListener('DOMContentLoaded', initCarousel);
