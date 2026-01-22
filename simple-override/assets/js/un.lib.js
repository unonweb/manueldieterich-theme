export function markCurrentLocationAnchorWithClass(element, className = "current-location") {
	/*	
		Sets <className> on all anchors found in <element> whose href matches the current location
		Call on DOMContentLoaded
	*/

	const anchors = element.querySelectorAll("a");

	anchors.forEach(a => {
		if (
			a.href === window.location.href ||
			a.href === `${window.location.href}${document.querySelector("html").lang}/`
		) {
			a.classList.add(className);
			a.parentElement.classList.add(className);
		}
	});
}