(() => {
	const form = document.querySelector("#callback-request-form");
	if (!(form instanceof HTMLFormElement)) {
		return;
	}

	const dateInput = form.elements.namedItem("callDate");
	const status = form.querySelector(".callback-request__status");
	if (!(dateInput instanceof HTMLInputElement) || !(status instanceof HTMLElement)) {
		return;
	}

	const today = new Date();
	const month = String(today.getMonth() + 1).padStart(2, "0");
	const day = String(today.getDate()).padStart(2, "0");
	dateInput.min = `${today.getFullYear()}-${month}-${day}`;

	form.addEventListener("submit", (event) => {
		event.preventDefault();

		const fields = new FormData(form);
		const firstName = String(fields.get("firstName") || "").trim();
		const lastName = String(fields.get("lastName") || "").trim();
		const subject = `Discovery call request - ${firstName} ${lastName}`.trim();
		const body = [
			"New discovery call request",
			"",
			`First name: ${firstName}`,
			`Last name: ${lastName}`,
			`Phone: ${String(fields.get("phone") || "").trim()}`,
			`Email: ${String(fields.get("email") || "").trim()}`,
			`Solution: ${String(fields.get("solution") || "").trim()}`,
			`ZIP code: ${String(fields.get("zipCode") || "").trim() || "Not provided"}`,
			`Preferred call date: ${String(fields.get("callDate") || "").trim()}`,
			`Preferred call time: ${String(fields.get("callTime") || "").trim()} Central Time`,
			"",
			"How can we help?",
			String(fields.get("message") || "").trim(),
		].join("\n");
		const mailto = `mailto:info@nashvilletaxsolutions.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

		status.textContent = "Your email app should open with this request. Review it and press Send to email our team.";
		window.location.href = mailto;
	});
})();
