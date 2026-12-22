//======================================================
// ELEMENTS
//======================================================

const hero = document.getElementById("hero");

const enterButton = document.getElementById("enterButton");

const loadingScreen = document.getElementById("loadingScreen");

const loadingFill = document.getElementById("loadingFill");

const loadingText = document.getElementById("loadingText");

const loadingPercent = document.getElementById("loadingPercent");

const portfolio = document.getElementById("portfolio");

const bugCounter = document.getElementById("bugCounter");

const fixedMessage = document.getElementById("fixedMessage");

let currentGame = null;

//======================================================
// BUG COUNTER
//======================================================

let bugs = 0;

setInterval(() =>
{
    bugs++;

    if (bugs > 10)
    {
        bugs = 0;

        fixedMessage.classList.add("show");

        setTimeout(() =>
        {
            fixedMessage.classList.remove("show");

        },1000);
    }

    bugCounter.textContent = bugs;

},800);

//======================================================
// LOADING MESSAGES
//======================================================

const loadingMessages =
[
    "Generating Level Layout...",
    "Placing Enemies Strategically...",
    "Designing Player Encounters...",
    "Balancing Difficulty... Again...",
    "Hiding Secret Areas...",
    "Convincing Players It's Not a Bug...",
    "Moving That Platform 2 Pixels..."
];

//======================================================
// ENTER
//======================================================

enterButton.addEventListener("click", () =>
{
    hero.classList.add("hide");

    setTimeout(() =>
    {
        hero.style.display = "none";

        loadingScreen.classList.add("show");

        startLoading();

    },200); // Tiempo para cargar la siguiente 

});

//======================================================
// LOADING
//======================================================

function startLoading()
{
    let progress = 0;

    let currentMessage = 0;

    loadingText.textContent = loadingMessages[0];

    const interval = setInterval(() =>
    {
        progress += Math.random() * 20; //Velocidad de carga cuant "+" mas rapido

        if(progress > 100)
            progress = 100;

        loadingFill.style.width = progress + "%";

        loadingPercent.textContent = Math.floor(progress) + "%";

        const messageIndex = Math.floor(

            progress / (100 / loadingMessages.length)

        );

        if(messageIndex !== currentMessage &&
           messageIndex < loadingMessages.length)
        {
            currentMessage = messageIndex;

            loadingText.textContent =
            loadingMessages[messageIndex];
        }

        if(progress >= 100)
        {
            clearInterval(interval);

            loadingText.textContent = "Level Ready. Good Luck!";

            setTimeout(() =>
            {
                loadingScreen.classList.add("hide");

                setTimeout(() =>
                {
                    portfolio.classList.add("show");

                },500);

            },600);
        }

    },120);

}

//======================================================
// PORTFOLIO NAVIGATION
//======================================================

const menuButtons =
document.querySelectorAll(".menu-button");

const pages =
document.querySelectorAll(".page");

menuButtons.forEach(button => {

    button.addEventListener("click", () => {

        const target = button.dataset.page;

        // 1. Cerrar el juego abierto, si lo hay
        if (currentCard !== null) {

            closeGame();

        }

        // 2. Restaurar el menú lateral
        menuButtons.forEach(menu => {

            menu.classList.remove("active");

        });

        button.classList.add("active");

        // 3. Ocultar las páginas
        pages.forEach(page => {

            page.classList.remove("active");

                page.scrollTop = 0;

        });

        // 4. Mostrar la página seleccionada
        document
            .getElementById(target)
            .classList.add("active");

    });

});

/*======================================================
              GAMES - MEDIA VIEWER
======================================================*/

function stopDetailsVideo() {

    const viewer = document.getElementById("detailsViewer");

    if (!viewer) return;

    const video = viewer.querySelector("video");

    if (video) {
        video.pause();
        video.removeAttribute("src");

        video.querySelectorAll("source").forEach(source => {
            source.removeAttribute("src");
        });

        video.load();
    }
}

function showDetailsScreenshot(image) {

    const viewer = document.getElementById("detailsViewer");

    if (!viewer) return;

    // Detener y eliminar el reproductor anterior
    stopDetailsVideo();

    viewer.innerHTML = "";

    // Crear de nuevo el visor de capturas
    const screenshot = document.createElement("img");

    screenshot.id = "detailsScreenshot";
    screenshot.src = image;
    screenshot.alt = "Game screenshot";

    viewer.appendChild(screenshot);
}

/*======================================================
                LOAD GAME
======================================================*/

function loadGame(game){

    //================ TITLE =================

    document.getElementById("detailsTitle").textContent =
    game.title;

    //================ OVERVIEW =================

    document.getElementById("detailsOverview").textContent =
    game.overview;

    //================ STATUS =================
    const status =
    document.getElementById("detailsStatus");

    status.textContent =
    "● " + game.status.text;

    status.className =
    "game-status " + game.status.class;

    //================ CONTRIBUTIONS =================

    const contributions =
    document.getElementById("detailsContributions");

    contributions.innerHTML="";

    game.contributions.forEach(item=>{

        const li=document.createElement("li");

        li.textContent=item;

        contributions.appendChild(li);

    });

    //================ PROJECT INFO =================

    const projectInfo =
    document.getElementById("detailsProjectInfo");

    projectInfo.innerHTML="";

    Object.entries(game.projectInfo).forEach(([key,value])=>{

        const li=document.createElement("li");

        li.innerHTML=`<strong>${key.charAt(0).toUpperCase() + key.slice(1)}</strong> · ${value}`;

        projectInfo.appendChild(li);

    });

    //================ LINKS =================

    const detailsLinks =
    document.getElementById("detailsLinks");

    detailsLinks.innerHTML="";

    game.links.forEach(link=>{

        const button=document.createElement("button");

        button.textContent=link.name;

        button.onclick = () => {
        
            if (link.url !== "#") {
        
                // Registrar el clic si Analytics está permitido
                if (
                    localStorage.getItem("arz_analytics_consent") === "accepted" &&
                    typeof window.gtag === "function"
                ) {
        
                    gtag("event", "game_link_click", {
                        game_name: game.title,
                        link_type: link.name.trim().toLowerCase(),
                        link_url: link.url
                    });
        
                }
        
                // Mantener el comportamiento original del botón
                window.open(link.url, "_blank", "noopener,noreferrer");
        
            }
        
        };

        detailsLinks.appendChild(button);

    });

    //================ SCREENSHOTS & TRAILER =================

    const selector =
        document.getElementById("detailsSelector");

    // Detener cualquier vídeo anterior
    stopDetailsVideo();

    // Limpiar las miniaturas del juego anterior
    selector.innerHTML = "";

    // Mostrar la primera captura del nuevo juego
    showDetailsScreenshot(game.screenshots[0]);

    // Crear miniaturas de capturas
    game.screenshots.forEach((image, index) => {

        const thumb = document.createElement("img");

        thumb.src = image;
        thumb.alt = `${game.title} screenshot ${index + 1}`;
        thumb.className = "details-thumb";

        if (index === 0) {
            thumb.classList.add("active");
        }

        thumb.addEventListener("click", () => {

            // Restaurar el visor de imágenes
            showDetailsScreenshot(image);

            // Actualizar selección
            selector.querySelectorAll(".details-thumb, .details-video")
                .forEach(item => item.classList.remove("active"));

            thumb.classList.add("active");

        });

        selector.appendChild(thumb);

    });

    // Crear miniatura del tráiler
    if (game.trailer) {

        const trailerThumb = document.createElement("button");

        trailerThumb.type = "button";
        trailerThumb.className = "details-video";
        trailerThumb.setAttribute(
            "aria-label",
            `Play ${game.title} trailer`
        );

        // Miniatura del tráiler
        const trailerImage = document.createElement("img");

        trailerImage.src = game.screenshots[0];
        trailerImage.alt = "";
        trailerImage.className = "details-trailer-image";

        const playIcon = document.createElement("span");

        playIcon.className = "details-trailer-play";
        playIcon.textContent = "▶";

        trailerThumb.appendChild(trailerImage);
        trailerThumb.appendChild(playIcon);

        trailerThumb.addEventListener("click", () => {

            const viewer =
                document.getElementById("detailsViewer");

            stopDetailsVideo();

            viewer.innerHTML = "";

            const trailer = document.createElement("video");

            trailer.id = "detailsVideo";
            trailer.src = game.trailer;
            trailer.controls = true;
            trailer.playsInline = true;
            trailer.preload = "metadata";

            viewer.appendChild(trailer);

            selector.querySelectorAll(".details-thumb, .details-video")
                .forEach(item => item.classList.remove("active"));

            trailerThumb.classList.add("active");

            trailer.addEventListener("error", () => {
                console.error(
                    "Error cargando el tráiler:",
                    game.title,
                    game.trailer,
                    trailer.error
                );
            });

            trailer.play().catch(error => {
                console.error(
                    "No se puede reproducir el tráiler:",
                    game.title,
                    game.trailer,
                    error
                );
            });

        });

        selector.appendChild(trailerThumb);

    }

}

/* ==========================
   GAME ANALYTICS
========================== */

function trackGameView(game) {

    if (typeof window.gtag !== "function") return;

    if (localStorage.getItem("arz_analytics_consent") !== "accepted") return;

    gtag("event", "view_game", {
        game_name: game.title
    });

}

function openGame(card, button, game){

    loadGame(game);

    trackGameView(game);

    card.after(gameDetails);

    // Primero mostramos el desplegable
    gameDetails.classList.add("open");

    // Después desplazamos la cámara hasta él


    const gamesPage = document.getElementById("gamesPage");
    
    if (gamesPage) {
        const detailsPosition =
            gameDetails.getBoundingClientRect().top -
            gamesPage.getBoundingClientRect().top +
            gamesPage.scrollTop;
    
        gamesPage.scrollTo({
            top: detailsPosition,
            behavior: "smooth"
        });
    }



    currentCard = card;

    gameCards.forEach(item => {
    const isOpen = item === card;
    item.classList.toggle("is-open", isOpen);
    item.setAttribute("aria-expanded", String(isOpen));
});

}


function closeGame() {

    // Detener cualquier vídeo abierto
    stopDetailsVideo();

    // Cerrar el panel
    gameDetails.classList.remove("open");

    currentCard = null;

    // Restaurar el estado de todas las tarjetas
    gameCards.forEach(item => {
        item.classList.remove("is-open");
        item.setAttribute("aria-expanded", "false");
    });

}


function switchGame(card, button, game){

    card.after(gameDetails);

    loadGame(game);

    trackGameView(game);

    gameDetails.scrollIntoView({

        behavior:"smooth",

        block:"start"

    });

    currentCard=card;

    gameCards.forEach(item => {
    const isOpen = item === card;
    item.classList.toggle("is-open", isOpen);
    item.setAttribute("aria-expanded", String(isOpen));
});

}

/*======================================================
              GAME CARD INTERACTION
======================================================*/

const gameDetails = document.getElementById("gameDetails");

let currentCard = null;

const gameCards = document.querySelectorAll(".game-card");

function toggleGameCard(card) {

    const gameName = card.dataset.game;
    const game = games[gameName];

    if (!game) return;

    if (currentCard === card) {
        closeGame();
        return;
    }

    if (currentCard === null) {
        openGame(card, null, game);
    } else {
        switchGame(card, null, game);
    }
}

gameCards.forEach(card => {

    card.setAttribute("tabindex", "0");
    card.setAttribute("role", "button");
    card.setAttribute("aria-expanded", "false");
    card.setAttribute(
        "aria-label",
        `View details for ${card.dataset.game}`
    );

    card.addEventListener("click", event => {

        if (event.target.closest(
            "button, a, input, select, textarea, video, [role='button']"
        )) {
            return;
        }

        toggleGameCard(card);
    });

    card.addEventListener("keydown", event => {

        if (event.target !== card) return;

        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            toggleGameCard(card);
        }
    });
});


/*======================================================
                    GAMES DATABASE
======================================================*/

const games = {

    obstacool:{

        title:"OBSTACOOL",

        subtitle:"Physics-based puzzle roguelite where every decision counts for your future.",

        status:{

            text:"IN DEVELOPMENT",

            class:"development"

        },

        cover:"Assets/Covers/Obstacool.png",

        video:"Assets/Videos/Obstacool.mp4",

        trailer: "Assets/Trailers/Obstacool.mp4",

        screenshots:[
            "Assets/Screenshots/Obstacool/shot01.png",
            "Assets/Screenshots/Obstacool/shot02.png",
            "Assets/Screenshots/Obstacool/shot03.png",
            "Assets/Screenshots/Obstacool/shot04.png"
        ],

        overview:
        "Obstacool is a physics-based puzzle roguelite built around experimentation, spatial challenges and the consequences of each decision. Its level challenges encourage players to understand the mechanics, refine their approach and adapt across runs.",

        contributions:[
            "Game Design & Level Challenges",
            "Physics-based Gameplay",
            "Gameplay Programming",
            "UI & Tools Development"
        ],

        projectInfo:{
            engine:"Unity 6",
            language:"C#",
            role:"Gameplay Programmer",
            team:"Solo Developer",
            duration:"2025 - Present"
        },

        links: [
            {
                name: "ITCH.IO",
                url: "https://arzdev.itch.io/obstacool"
            },
            {
                name: "TRAILER",
                url: "https://www.youtube.com/watch?v=bmFF4ZxFLso"
            }
        ]

    },

    mariachi:{

        title:"MARIACHI LEGENDS",

        subtitle:"2D action-adventure inspired by Mexican folklore.",

        status:{

            text:"RELEASED",

            class:"released"

        },

        cover:"Assets/Covers/Mariachi_Legends.png",

        video:"Assets/Videos/Mariachi.mp4",

        trailer: "Assets/Trailers/Mariachi.mp4",

        screenshots:[
            "Assets/Screenshots/Mariachi/shot01.png",
            "Assets/Screenshots/Mariachi/shot02.png",
            "Assets/Screenshots/Mariachi/shot03.png",
            "Assets/Screenshots/Mariachi/shot04.png"
        ],

        overview:
        "Mariachi Legends is a 2D action-adventure inspired by Mexican folklore. Its combat, enemy encounters and audiovisual presentation work together to create a distinctive action experience.",

        contributions:[
            "Enemy Design & Balancing",
            "Enemy Behaviour",
            "Gameplay Testing & Iteration",
            "Combat Systems & Bug Fixing"
        ],

        projectInfo:{
            engine:"Unreal Engine 5",
            language:"Blueprints + C++",
            role:"Gameplay Programmer",
            team:"Large Team",
            duration:"Professional Production"
        },

        links: [
            {
                name: "STEAM",
                url: "https://store.steampowered.com/app/2376260/Mariachi_Legends/"
            },
            {
                name: "TRAILER",
                url: "https://www.youtube.com/watch?v=S8FxDXI6Rb4"
            }
        ]

    },

    soulveler:{

        title:"SOULVELER",

        subtitle:"Fast-paced 2.5D roguelike set inside a cursed circus.",

        status:{

            text:"RELEASED",

            class:"released"

        },

        cover:"Assets/Covers/Soulveler.png",

        video:"Assets/Videos/Soulveler.mp4",

        trailer: "Assets/Trailers/Soulveler.mp4",

        screenshots:[
            "Assets/Screenshots/Soulveler/shot01.png",
            "Assets/Screenshots/Soulveler/shot02.png",
            "Assets/Screenshots/Soulveler/shot03.png",
            "Assets/Screenshots/Soulveler/shot04.png"
        ],

        overview:
        "Soulveler is a fast-paced 2.5D roguelike set in a cursed circus. Combat encounters, enemy behaviour and the rhythm of each run shape a challenging experience built around adaptation and progression.",

        contributions:[
            "Combat Gameplay",
            "Enemy AI & Behaviour",
            "Gameplay Programming",
            "UI Implementation"
        ],

        projectInfo:{
            engine:"Unity",
            language:"C#",
            role:"Gameplay Programmer",
            team:"Student Team",
            duration:"University Project"
        },

        links: [
            {
                name: "ITCH.IO",
                url: "https://arzdev.itch.io/soulveler"
            },
            {
                name: "GITHUB",
                url: "https://github.com/AlexRodrigoZaragoza/Soulveler"
            },
            {
                name: "TRAILER",
                url: "https://www.youtube.com/watch?v=vi3M4E1koVs"
            }
        ]

    },

    traveller:{

        title:"THE TRAVELLER",

        subtitle:"Serious game focused on physical rehabilitation.",

        status:{

            text:"RELEASED",

            class:"released"

        },

        cover:"Assets/Covers/The_Traveller.png",

        screenshots:[
            "Assets/Screenshots/Traveller/shot01.png",
            "Assets/Screenshots/Traveller/shot02.png",
            "Assets/Screenshots/Traveller/shot03.png",
            "Assets/Screenshots/Traveller/shot04.png"
        ],

        overview:
        "The Traveller is a serious game designed to support physical rehabilitation through interactive tasks. Its experience focuses on accessible interactions, clear feedback and gameplay suited to the project’s therapeutic purpose.",

        contributions:[
            "Interaction Design & Systems",
            "Accessibility Considerations",
            "Gameplay Programming",
            "UI Implementation"
        ],

        projectInfo:{
            engine:"Unity",
            language:"C#",
            role:"Gameplay Programmer",
            team:"Small Team",
            duration:"Research Project"
        },

        links: [
            {
                name: "ITCH.IO",
                url: "https://arzdev.itch.io/the-traveller"
            },
            {
                name: "GITHUB",
                url: "https://github.com/AlexRodrigoZaragoza/The-Traveller"
            }
        ]

    },

    magicCampus:{

        title:"MAGIC CAMPUS",

        subtitle:"Virtual Reality experimentation environment.",

        status:{

            text:"RELEASED",

            class:"released"

        },

        cover:"Assets/Covers/Magic_Campus.png",

        screenshots:[
            "Assets/Screenshots/MagicCampus/shot01.png",
            "Assets/Screenshots/MagicCampus/shot02.png",
            "Assets/Screenshots/MagicCampus/shot03.png",
            "Assets/Screenshots/MagicCampus/shot04.png"
        ],

        overview:
        "Magic Campus is a virtual reality prototype exploring how players interact with objects and systems in immersive spaces. The project focuses on experimenting with VR mechanics, interaction clarity and usability.",

        contributions:[
            "VR Interaction Systems",
            "Gameplay Prototyping",
            "VR Programming",
            "UI Implementation"
        ],

        projectInfo:{
            engine:"Unity",
            language:"C#",
            role:"VR Programmer",
            team:"University Project",
            duration:"Prototype"
        },

        links: [
            {
                name: "ITCH.IO",
                url: "https://arzdev.itch.io/magic-campus"
            },
            {
                name: "GITHUB",
                url: "https://github.com/AlexRodrigoZaragoza/Magic-Campus-VR"
            }
        ]

    }

};


loadGame(games.obstacool);

/*======================================
        GAME CARD EXTERNAL LINKS
======================================*/

document.querySelectorAll(".game-card").forEach(card => {

    const gameName = card.dataset.game;
    const game = games[gameName];

    if (!game) return;

    const linksContainer = card.querySelector(".game-links");

    if (!linksContainer) return;

    // Buscar los botones externos, sin tocar VIEW GAME
    const externalButtons = linksContainer.querySelectorAll(
        "button:not(.view-game)"
    );

    // Asociar cada botón con su enlace correspondiente
    externalButtons.forEach(button => {

        const linkName = button.textContent.trim().toUpperCase();

        const link = game.links.find(item =>
            item.name.toUpperCase() === linkName
        );

        if (link && link.url !== "#") {

            button.addEventListener("click", () => {

                window.open(
                    link.url,
                    "_blank",
                    "noopener,noreferrer"
                );

            });

        } else {

            // Ocultar botones sin un enlace válido
            button.style.display = "none";

        }

    });

});

/*======================================================
                HOME - FEATURED GAMES
======================================================*/

const featuredGameCards =
    document.querySelectorAll(".featured-game-card");

featuredGameCards.forEach(card => {

    const gameName = card.dataset.featuredGame;
    const game = games[gameName];

    const video = card.querySelector("video");

    if (!game || !video) return;

    // Utilizar la misma ruta de vídeo que en GAMES
    const source = video.querySelector("source");

    if (source && game.video) {
        source.src = game.video;
        video.load();
    }

    // Reproducir el vídeo al pasar el ratón
    function playFeaturedVideo() {

        video.muted = true;

        const playPromise = video.play();

        if (playPromise !== undefined) {

            playPromise.catch(() => {
                card.classList.remove("is-playing");
            });

        }
    }

    // Mostrar el vídeo cuando comienza a reproducirse
    video.addEventListener("playing", () => {

        card.classList.add("is-playing");

    });

    // Detener el vídeo y recuperar la imagen
    function stopFeaturedVideo() {

        card.classList.remove("is-playing");

        video.pause();

        video.currentTime = 0;

    }

    card.addEventListener("mouseenter", playFeaturedVideo);

    card.addEventListener("mouseleave", stopFeaturedVideo);

    // Abrir los detalles del juego correspondiente
    function openFeaturedGame() {

        stopFeaturedVideo();

        const gamesMenuButton =
            document.querySelector(
                '.menu-button[data-page="gamesPage"]'
            );

        const gameCard =
            document.querySelector(
                `.game-card[data-game="${gameName}"]`
            );

        if (!gamesMenuButton || !gameCard) return;

        

        // Cambiar a la página GAMES
        gamesMenuButton.click();

        // Abrir el juego seleccionado
        toggleGameCard(gameCard);
    }

    card.addEventListener("click", openFeaturedGame);

    // Accesibilidad con teclado
    card.addEventListener("keydown", event => {

        if (event.key === "Enter" || event.key === " ") {

            event.preventDefault();

            openFeaturedGame();

        }

    });

});

/* ==========================
   ANALYTICS CONSENT
========================== */

function initializeAnalyticsConsent() {
    const STORAGE_KEY = "arz_analytics_consent";

    const banner = document.getElementById("cookieBanner");
    const accept = document.getElementById("acceptAnalytics");
    const reject = document.getElementById("rejectAnalytics");
    const settings = document.getElementById("privacySettings");

    if (!banner || !accept || !reject || !settings) {
        console.error("ARZ Analytics: consent elements not found.");
        return;
    }

    function saveConsent(value) {
        localStorage.setItem(STORAGE_KEY, value);

        banner.hidden = true;
        settings.hidden = false;

        if (value === "accepted") {
            window.arzLoadAnalytics();
        } else if (window.arzAnalyticsLoaded) {
            window.location.reload();
        }
    }

    accept.addEventListener("click", () => {
        saveConsent("accepted");
    });

    reject.addEventListener("click", () => {
        saveConsent("rejected");
    });

    settings.addEventListener("click", () => {
        banner.hidden = false;
    });

    const consent = localStorage.getItem(STORAGE_KEY);

    if (consent === "accepted") {
        window.arzLoadAnalytics();
        settings.hidden = false;
    } else if (consent === "rejected") {
        settings.hidden = false;
    } else {
        banner.hidden = false;
    }
}

if (document.readyState === "loading") {
    document.addEventListener(
        "DOMContentLoaded",
        initializeAnalyticsConsent
    );
} else {
    initializeAnalyticsConsent();
}


/* ==========================
   PORTFOLIO LINK ANALYTICS
========================== */

document.addEventListener("click", function (event) {

    const link = event.target.closest("a[href]");

    if (!link) return;

    // Solo registrar con consentimiento
    if (localStorage.getItem("arz_analytics_consent") !== "accepted") return;

    if (typeof window.gtag !== "function") return;

    const url = link.getAttribute("href") || "";
    const normalizedUrl = url.toLowerCase();

    let linkType = null;

    if (normalizedUrl.includes("github.com")) {
        linkType = "github";
    } else if (normalizedUrl.includes("linkedin.com")) {
        linkType = "linkedin";
    } else if (normalizedUrl.includes("itch.io")) {
        linkType = "itchio";
    } else if (
        link.hasAttribute("download") ||
        (normalizedUrl.includes("/cv/") && normalizedUrl.endsWith(".pdf"))
    ) {
        linkType = "cv";
    }

    if (!linkType) return;

    let linkLocation = "other";

    if (link.closest(".portfolio-footer")) {
        linkLocation = "footer";
    } else if (link.closest(".contact-links")) {
        linkLocation = "contact";
    }

    gtag("event", "portfolio_link_click", {
        link_type: linkType,
        link_location: linkLocation
    });

});

