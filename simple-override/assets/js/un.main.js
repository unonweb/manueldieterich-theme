import { markCurrentLocationAnchorWithClass } from './un.lib.js';

document.addEventListener('DOMContentLoaded', evt => {
	const nav = document.querySelector('header > nav')
	markCurrentLocationAnchorWithClass(nav, 'current-location')
})