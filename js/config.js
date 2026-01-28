// Gibt an, wie viele Sekunden Video pro Textbox gescrollt werden sollen --> 4 Sekunden pro Abschnitt
const duration = 4 


// Sucht die IDs aller Elemente mit der Klasse `scrolly` raus und initialisiert ein Scrollytelling
Array.from(document.querySelectorAll(".scrolly")).forEach(scrolly => {
		init(scrolly.id)
})

function handleStepProgress(response, id) {
	let progress = 0

	// Rechnet die Position im Video in Sekunden aus --> Wo muss Video Nach Position des Scrollens stehen
	progress = response.progress * duration + (response.index) * duration 

	// Performance-Optimierung. Nur neuzeichnen, wenn der Browser ready ist.
	window.requestAnimationFrame(() => { setVideo(progress, id)}) 
}

function setVideo(progress, id) {
	// Video auf die korrekte Zeit setzen
	document.querySelector(`#${id} video`).currentTime = progress 
}

// Anpassung der Höhe der Step-Elemente und Anpassung des Scrollers bei Fensteränderung
function handleResize(id, scroller) {

	// Setzt Grösse des Video Containers auf volle Fensterhöhe
	var figureHeight = window.innerHeight;
	var figureMarginTop = 0;

	let figure = document.querySelector(`#${id} .figure`)
	if (figure) {
		figure.style.height = figureHeight + "px"
		figure.style.top = figureMarginTop + "px"
	}

	// 2. tell scrollama to update new element dimensions
	scroller.resize();
}

function init(id) {
	var scroller = scrollama();

	// 1. force a resize on load to ensure proper dimensions are sent to scrollama
	handleResize(id, scroller);

	scroller
		.setup({
			step: `#${id} .step`,
			offset: 1,
			progress: true,
			debug: false
		})
		.onStepProgress((response) => {handleStepProgress(response, id)})
}
