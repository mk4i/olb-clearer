(async () => {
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
	async function clickWithDelay(element, timeMillis = 120) {
		element?.click();
		return new Promise(resolve => setTimeout(resolve, timeMillis));
	}

	// Wait until all targets are either removed or receive at least one class-change
	// - targets: single Element, NodeList, Array, or Set of Elements
	// - timeout: ms (0 = no timeout)
	// - root: container to observe (for performance; must not be removed)
	async function waitForAllRemovedOrClassChanged(targets, timeout = 0, root = document.documentElement) {
		// Normalize targets to an array of Elements
		const list = Array.from(targets instanceof Element ? [targets] : targets || []);
		if (list.length === 0) return Promise.resolve();

		// Create a Set of pending elements we still watch
		const pending = new Set();
		for (const el of list) if (el && root.contains(el)) pending.add(el);

		// If none of the provided targets are inside root (already removed) -> resolve
		if (pending.size === 0) return Promise.resolve();

		return new Promise((resolve, reject) => {
			let timer = null;

			const markDone = (el) => {
				pending.delete(el);
				if (pending.size === 0) {
					cleanup();
					resolve();
				}
			};

			const isAffecting = (mutationNode, target) =>
				mutationNode === target ||
				(mutationNode.contains && mutationNode.contains(target)) ||
				(target.contains && target.contains(mutationNode));

			const observer = new MutationObserver(mutationList => {
				for (const mutation of mutationList) {
					if (mutation.type === "childList") {
						// nodes removed from the DOM
						for (const removed of mutation.removedNodes) {
							// check each pending target whether it was removed (or contained by removed node)
							for (const target of Array.from(pending)) {
								if (removed === target || removed.contains?.(target)) {
									markDone(target);
								}
							}
						}
					} else if (mutation.type === "attributes" && mutation.attributeName === "class") {
						// a class attribute changed somewhere; check which pending targets are affected
						for (const target of Array.from(pending)) {
							if (isAffecting(mutation.target, target)) {
								markDone(target); // treat any class mutation that affects the target as "changed"
							}
						}
					}
				}

				// If some targets were removed outside of observed mutations (rare), check containment
				for (const target of Array.from(pending)) {
					if (!root.contains(target)) markDone(target);
				}
			});

			observer.observe(root, { childList: true, subtree: true, attributes: true, attributeFilter: ["class"] });

			const cleanup = () => {
				observer.disconnect();
				if (timer) {
					clearTimeout(timer);
					timer = null;
				}
			};

			if (timeout > 0) {
				timer = setTimeout(() => {
					cleanup();
					reject(new Error("waitForAllRemovedOrClassChanged: timeout"));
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

	// Open the draw and hilight menu
	await clickWithDelay(elementById("menu-bar-pen-and-highlight"));

	const
	deleteDrawingsButton = elementQuery("[title='Delete all marks']"),
	nextPageButton = elementQuery(".next-page-move-icon");

	// Jump to start
	await clickWithDelay(pageJumpButton);
	await clickWithDelay(elementQuery(".page-jump-grid-wrapper").children[11]); // "GO" button

	while (true) {
		// Wait up to 100 seconds for the pages to load
		// The loading text will be removed
		await waitForAllRemovedOrClassChanged(elementsWithClass("loading-text"), 1e5, elementById("interactive-pages-wrap"));

		// Delay
		clickWithDelay(null, 90);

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
		if (!deleteDrawingsButton.disabled) {
			await clickWithDelay(deleteDrawingsButton);
		}

		// Delete answer notes that have text
		const filledAnswerNotes = [...elementsWithClass("answer-note-ic")].filter(el => el.style.backgroundImage !== "");
		for (const element of filledAnswerNotes) {
			await clickWithDelay(element);
			await clickWithDelay(elementQuery(".answer-note-clear-btn"));
			await clickWithDelay(elementQuery(".answer-note-close-btn"));
			await waitForAllRemovedOrClassChanged(elementsWithClass("answer-note-container-closing"), 4e3, elementById("interactive-pages-wrap"));
		}

		// Delete voice memos
		for (const element of [...elementsWithClass("memo-audio-ic")]) {
			await clickWithDelay(element);
			// Wait up to 30 seconds for the audio to load
			await waitForAllRemovedOrClassChanged(elementQuery(".memo-audio-status-loading"), 3e4, elementQuery(".memo-audio-container"));
			await clickWithDelay(elementQuery(".memo-audio-close-btn").nextSibling); // Delete button
			await clickWithDelay(elementQueryAndText(".sc-feUZmu.bUTdaa", "OK")); // Accept the dialog
			// Wait up to 20 seconds for the audio to delete
			// The dialog will be hidden after the audio has been deleted
			await waitForAllRemovedOrClassChanged(elementById("alert-dimming"), 2e4, elementById("root").firstChild);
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
})();