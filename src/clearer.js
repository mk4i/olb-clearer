async function clearTheEntireBook() {
	// Aliases
	const
	elementsWithClass = document.getElementsByClassName.bind(document),
	elementById = document.getElementById.bind(document),
	elementQuery = document.querySelector.bind(document);

	// Function to find an element that matches a query and has specific text
	function elementQueryAndText(query, text) {
		const
		elementsMatchingQuery = document.querySelectorAll(query),
		len = elementsMatchingQuery.length;

		for (let i = 0; i < len; i++) {
			const element = elementsMatchingQuery[i];
			if ((element.textContent || element.innerText || "").indexOf(text) >= 0) {
				return element;
			}
		}

		return null;
	}

	// Click function with delay
	async function clickWithDelay(element, timeMillis = 96) {
		element.click();
		return new Promise(resolve => setTimeout(resolve, timeMillis));
	}

	// Wait until an element is removed or changes class.
	// For performance reasons, set the `root` to the container of the element.
	// The containter should not be removed.
	async function waitForRemoval(target, timeout = 0, root = document.documentElement) {
		if (!target || !root.contains(target)) return Promise.resolve();

		return new Promise((resolve, reject) => {
			const observer = new MutationObserver(mutationList => {
				for (const mutation of mutationList) {
					if (mutation.type === "childList") {
						for (const removed of mutation.removedNodes) {
							if (removed === target || removed.contains?.(target)) {
								observer.disconnect();
								if (timer) clearTimeout(timer);
								resolve();
								return;
							}
						}
					} else if (mutation.type === "attributes" && mutation.attributeName === "class") {
						// class changed on mutation.target (could be target itself or an ancestor)
						// decide which class-change should resolve; here we resolve on any class change affecting the target node
						const node = mutation.target;
						if (node === target || node.contains?.(target) || target.contains?.(node)) {
							observer.disconnect();
							if (timer) clearTimeout(timer);
							resolve();
							return;
						}
					}
				}

				if (!root.contains(target)) {
					observer.disconnect();
					if (timer) clearTimeout(timer);
					resolve();
				}
			});

			observer.observe(root, {childList: true, subtree: true, attributes: true, attributeFilter: ["class"]});

			let timer = null;
			if (timeout > 0) {
				timer = setTimeout(() => {
					observer.disconnect();
					reject(new Error("waitUntilRemoved: timeout"))
				}, timeout);
			}
		});
	}

	// Clear the console to make warnings created by this script more visible.
	console.clear();

	if (!elementById("root")) {
		console.log("[INFO] Run this script under the “OLB Web Viewer”.");
		return;
	}

	// Overwrite the confirm function such that it can be automated.
	// Warning: this forcibly accepts everything.
	window.confirm = (a) => {
		return true;
	};

	// Close all dialogs
	while (elementById("alert-dimming")) {
		await clickWithDelay(elementQuery(".sc-feUZmu.bUTdaa"));
	}

	const
	pageViewButton = elementById("menu-bar-page-view"),
	deleteAnswersButton = elementQuery("[title='Delete answers']")?.firstChild,
	drawAndHilightButton = elementById("menu-bar-pen-and-highlight"),
	pageJumpButton = elementById("menu-bar-page-jump");

	if (!deleteAnswersButton) {
		console.log("[INFO] Zoom out until the “Delete answers” button appears. Then re-run the script.");
		return;
	}

	// Change view to two page view.
	// Two pages at once is faster, because there is less switching
	// between operations. With very slow internet, the single page
	// view may perform better.
	await clickWithDelay(pageViewButton);
	await clickWithDelay(pageViewButton.nextSibling.firstChild.children[2].firstChild);

	const
	nextPageButton = elementQuery(".next-page-move-icon");

	// Jump to start
	await clickWithDelay(pageJumpButton);
	await clickWithDelay(elementQuery(".page-jump-grid-wrapper").children[11]); // "GO" button

	while (true) {
		// Wait up to 100 seconds for the page to load
		// The loading text will be removed
		await waitForRemoval(Array.from(elementsWithClass("loading-text")).at(-1) || null, 1e5, elementById("interactive-pages-wrap"));

		// Delete bookmarks if they exist.
		[...elementsWithClass("book-mark-on")].forEach(element => {
			element.click();
		});

		// Delete answers if they exist.
		if (!deleteAnswersButton.disabled) {
			await clickWithDelay(deleteAnswersButton);
			await clickWithDelay(elementQueryAndText(".sc-feUZmu.bUTdaa", "OK"));
		}

		// Delete drawings
		await clickWithDelay(drawAndHilightButton);
		const deleteDrawingsButton = elementQuery("[title='Delete all marks']");
		if (!deleteDrawingsButton.disabled) {
			await clickWithDelay(deleteDrawingsButton);
		}
		await clickWithDelay(drawAndHilightButton);

		// Delete answer notes that have text
		for (const element of [...elementsWithClass("answer-note-ic")].filter(el => el.style.backgroundImage !== "")) {
			await clickWithDelay(element);
			await clickWithDelay(elementQuery(".answer-note-clear-btn"));
			await clickWithDelay(elementQuery(".answer-note-close-btn"));
		}

		// Delete voice memos
		for (const element of [...elementsWithClass("memo-audio-ic")]) {
			await clickWithDelay(element);
			// Wait up to 30 seconds for the audio to load
			await waitForRemoval(elementQuery(".memo-audio-status-loading"), 3e4, elementQuery(".memo-audio-container"));
			await clickWithDelay(elementQuery(".memo-audio-close-btn").nextSibling); // Delete button
			await clickWithDelay(elementQueryAndText(".sc-feUZmu.bUTdaa", "OK")); // Accept the dialog
			// Wait up to 20 seconds for the audio to delete
			// The dialog will be hidden after the audio has been deleted
			await waitForRemoval(elementById("alert-dimming"), 2e4, elementById("root").firstChild);
		}

		// Delete memo texts
		for (const element of [...elementsWithClass("memo-text-ic")]) {
			await clickWithDelay(element);
			await clickWithDelay(elementQuery(".sc-huFNyZ.dGUgTK"));
		}

		// If the next page button is hidden, the last page has been reached.
		if (nextPageButton.style.visibility === "hidden") {
			break;
		}

		// Go to the next page
		await clickWithDelay(nextPageButton);
	}

	// Jump back to start
	await clickWithDelay(pageJumpButton);
	await clickWithDelay(elementQuery(".page-jump-grid-wrapper").children[11]); // "GO" button

	// Save and close the book.
	elementQuery("[title='Save & close']").click();

	// That's about it.
}

clearTheEntireBook();