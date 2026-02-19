// Variables globales pour le carrousel
let currentSlide = 0;
let slideInterval;
let slideCount;

// Initialise le carrousel une fois que le DOM est chargé
document.addEventListener("DOMContentLoaded", () => {
  // Éléments du message de bienvenue
  const welcomeMessage = document.getElementById("welcomeMessage");
  const centralButton = document.getElementById("centralButton");
  
  // Éléments du carrousel
  const showCarouselButton = document.getElementById("show-carousel");
  const track = document.querySelector(".carousel-track");
  const prev = document.querySelector(".prev");
  const next = document.querySelector(".next");
  const carousel = document.querySelector(".carousel");
  const slides = document.querySelectorAll(".carousel-slide");
  
  // Initialisation des variables du carrousel
  slideCount = slides.length;

  // Fonction pour mettre à jour la position du carrousel
  function goToSlide(n) {
    currentSlide = (n + slideCount) % slideCount;
    track.style.transform = `translateX(-${currentSlide * 100}%)`;
    
    // Mise à jour de la classe active pour les animations
    slides.forEach((slide, i) => {
      slide.classList.toggle('active', i === currentSlide);
    });
  }

  // Fonction pour passer à la diapositive suivante
  function nextSlide() {
    goToSlide(currentSlide + 1);
  }

  // Fonction pour passer à la diapositive précédente
  function prevSlide() {
    goToSlide(currentSlide - 1);
  }

  // Démarrer le défilement automatique
  function startAutoSlide() {
    stopAutoSlide();
    // Utiliser window pour s'assurer que setInterval est appelé sur l'objet global
    slideInterval = window.setInterval(function() {
      nextSlide();
    }, 3000); // 3 secondes pour le test, vous pouvez remettre à 5000 après vérification
  }

  // Arrêter le défilement automatique
  function stopAutoSlide() {
    clearInterval(slideInterval);
  }

  // Initialiser le carrousel
  goToSlide(0);
  startAutoSlide();

  // Affiche le message de bienvenue avec animation
  function showWelcomeMessage() {
    welcomeMessage.classList.add('visible');
  }

  // Cache le message de bienvenue
  function hideWelcomeMessage() {
    welcomeMessage.classList.remove('visible');
  }

  // Affiche le message de bienvenue au chargement de la page
  setTimeout(showWelcomeMessage, 500);

  // Cache le message après 5 secondes
  setTimeout(hideWelcomeMessage, 5000);

  // Affiche le message quand on clique sur le bouton central
  centralButton.addEventListener("click", () => {
    showWelcomeMessage();
    // Cache le message après 3 secondes
    setTimeout(hideWelcomeMessage, 3000);
  });

  // Gestion du bouton "Cliquez moi" dans l'overlay du carrousel
  showCarouselButton.addEventListener("click", () => {
    // Affiche une alerte avec un message personnalisé
    if (confirm("Venez vite les rencontrer !\n\nCliquez sur OK pour accéder à la page de contact et réservation.")) {
      // Redirection vers la page de contact après confirmation
      window.location.href = "Contact-Reservation.html";
    }
  });

  // Navigation au clic sur les boutons
  next.addEventListener("click", nextSlide);
  prev.addEventListener("click", prevSlide);

  // Gestion du survol de la souris
  carousel.addEventListener("mouseenter", stopAutoSlide);
  carousel.addEventListener("mouseleave", startAutoSlide);

  // Redimensionnement de la fenêtre
  window.addEventListener("resize", () => {
    goToSlide(currentSlide);
  });

  // Gestion de la visibilité de l'onglet
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      stopAutoSlide();
    } else {
      startAutoSlide();
    }
  });
});