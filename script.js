let canMove = true;

function moveNoButton() {
	if (!canMove) return;

	const noButton = document.querySelector(".no-button");
	if (!noButton) return;

	canMove = false;
	setTimeout(() => (canMove = true), 250);

	// DÙNG FIXED → luôn theo viewport
	noButton.style.position = "fixed";

	const padding = 16;
	const btnW = noButton.offsetWidth;
	const btnH = noButton.offsetHeight;

	const maxX = window.innerWidth - btnW - padding;
	const maxY = window.innerHeight - btnH - padding;

	const x = Math.random() * maxX;
	const y = Math.random() * maxY;

	noButton.style.left = `${Math.max(padding, x)}px`;
	noButton.style.top = `${Math.max(padding, y)}px`;
}

document.addEventListener("DOMContentLoaded", () => {
	const noButton = document.querySelector(".no-button");
	const yesButton = document.querySelector(".yes-button");

	if (!noButton || !yesButton) return;

	// 👉 KHÔNG set left/top ban đầu
	// → No nằm đúng cạnh Yes

	// Desktop
	noButton.addEventListener("mouseenter", moveNoButton);

	// Mobile
	noButton.addEventListener("touchstart", (e) => {
		e.preventDefault();
		moveNoButton();
	});

	// Yes click vẫn hoạt động
	yesButton.addEventListener("click", () => {
		window.location.href = "yes_page.html";
	});
});
