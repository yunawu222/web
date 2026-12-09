// This file uses the event listeners and functions from class.

var tickets = document.querySelectorAll(".ticket");
var checkout = document.getElementById("checkout");
var openCheckout = document.getElementById("openCheckout");
var closeCheckout = document.querySelector(".close");
var selectedPass = document.getElementById("selectedPass");
var checkoutForm = document.getElementById("checkoutForm");
var successMessage = document.querySelector(".success");
var festivalButton = document.querySelector(".festival-trigger");
var festivalDropdown = document.getElementById("festivalDropdown");
var hamburger = document.querySelector(".hamburger");
var navigation = document.querySelector(".navlinks");

// Choose a ticket.
for (var i = 0; i < tickets.length; i++) {
	tickets[i].addEventListener("click", function() {
		for (var j = 0; j < tickets.length; j++) {
			tickets[j].classList.remove("selected");
			tickets[j].setAttribute("aria-checked", "false");
		}
		this.classList.add("selected");
		this.setAttribute("aria-checked", "true");
	});
}

// Open and close the ticket window.
openCheckout.addEventListener("click", function() {
	var chosenTicket = document.querySelector(".ticket.selected");
	selectedPass.textContent = chosenTicket.getAttribute("data-ticket");
	checkout.classList.add("open");
	document.body.style.overflow = "hidden";
});

function closeTicketWindow() {
	checkout.classList.remove("open");
	document.body.style.overflow = "";
	successMessage.classList.remove("show");
}

closeCheckout.addEventListener("click", closeTicketWindow);

checkout.addEventListener("click", function(event) {
	if (event.target === checkout) {
		closeTicketWindow();
	}
});

checkoutForm.addEventListener("submit", function(event) {
	event.preventDefault();
	successMessage.classList.add("show");
});

// Open or close the Festivals & Events dropdown.
festivalButton.addEventListener("click", function() {
	var menuIsOpen = festivalDropdown.hidden;
	festivalDropdown.hidden = !menuIsOpen;
	festivalButton.setAttribute("aria-expanded", menuIsOpen);
});

document.addEventListener("click", function(event) {
	if (!event.target.closest(".festival-menu")) {
		festivalDropdown.hidden = true;
		festivalButton.setAttribute("aria-expanded", "false");
	}
});

// Show the navigation menu on a small screen.
hamburger.addEventListener("click", function() {
	var menuIsOpen = navigation.classList.toggle("open");
	hamburger.setAttribute("aria-expanded", menuIsOpen);
	hamburger.textContent = menuIsOpen ? "×" : "☰";
});

// Close the mobile menu after choosing a link.
var navigationLinks = navigation.querySelectorAll("a, button");
for (var k = 0; k < navigationLinks.length; k++) {
	navigationLinks[k].addEventListener("click", function() {
		navigation.classList.remove("open");
		hamburger.setAttribute("aria-expanded", "false");
		hamburger.textContent = "☰";
	});
}

// Let More… jump to the event details.
var moreButton = document.querySelector(".nav-event");
moreButton.addEventListener("click", function() {
	document.getElementById("details").scrollIntoView();
});

// Switch between the home artwork and the poster every five seconds.
var hero = document.querySelector(".hero");
var posterIsShowing = false;

window.setInterval(function() {
	posterIsShowing = !posterIsShowing;
	if (posterIsShowing) {
		hero.classList.add("poster-active");
	} else {
		hero.classList.remove("poster-active");
	}
}, 5000);
