*Steps to reproduce for Opera*

# 1. Open your web browser
<img src="img/opera0.png">

# 2. Go to [Oxford Learner's Bookshelf](https://www.oxfordlearnersbookshelf.com/)
<img src="img/opera1.png">

# 3. Sign in
<img src="img/opera2.png">

# 4. Open the book to be cleared
<img src="img/opera3.png">

You should see something like this:

<img src="img/opera4.png">

# 5. Open the JavaScript console

## 5.1. Open Developer Tools

- **Press `Option` + `Command` + `I`**
	- or `F12`
- or select *Developer* from the menu bar and then *Developer Tools* from the dropdown menu.
<img src="img/opera5.png">
<img src="img/opera6.png">

## 5.2. Open the *Console* tab

The *Console* tab can be found on the top of the developer tools.

<img src="img/opera8.png">

You should now see something like this:

<img src="img/opera9.png">

*The JavaScript console may be filled with red errors and yellow warnings. Ignore them.*

# 6. Select the *OLB Web Viewer* context

In the top-left corner of the JavaScript console, there is a dropdown menu that says *top*. Click on it and select ***olb-viewer (viewer.oxfordlearnersbookshelf.com)***.

<img src="img/opera10.png">

# 7. Zoom out until the *Delete answers* button is visible

**You can zoom out with `Command` + `-`.**  
If the button is already visible, you do not need to zoom out.

<img src="img/opera7.png">

# 8. Allow pasting code into the console

When trying to paste code into the console, Opera may give you a warning. To avoid this warning in advance, type the following into the console:

```text
allow pasting
```

Then press `Enter`.

<img src="img/opera11.png">

# 9. Paste the code

Copy the following code:

```javascript
(async()=>{const e=document.getElementsByClassName.bind(document),t=document.getElementById.bind(document),n=document.querySelector.bind(document);function a(e,t){const n=document.querySelectorAll(e),a=n.length;for(let e=0;e<a;e++){const a=n[e];if((a.textContent||a.innerText||"").indexOf(t)>=0)return a}return null}async function i(e,t=120){return e?.click(),new Promise(e=>setTimeout(e,t))}async function o(e,t=0,n=document.documentElement){const a=Array.from(e instanceof Element?[e]:e||[]);if(0===a.length)return Promise.resolve();const i=new Set;for(const e of a)e&&n.contains(e)&&i.add(e);return 0===i.size?Promise.resolve():new Promise((e,a)=>{let o=null;const r=t=>{i.delete(t),0===i.size&&(l(),e())},s=(e,t)=>e===t||e.contains&&e.contains(t)||t.contains&&t.contains(e),c=new MutationObserver(e=>{for(const t of e)if("childList"===t.type)for(const e of t.removedNodes)for(const t of Array.from(i))(e===t||e.contains?.(t))&&r(t);else if("attributes"===t.type&&"class"===t.attributeName)for(const e of Array.from(i))s(t.target,e)&&r(e);for(const e of Array.from(i))n.contains(e)||r(e)});c.observe(n,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["class"]});const l=()=>{c.disconnect(),o&&(clearTimeout(o),o=null)};t>0&&(o=setTimeout(()=>{l(),a(new Error("waitForAllRemovedOrClassChanged: timeout"))},t))})}if(console.clear(),!t("root"))return void console.log("[INFO] Run this script under the “OLB Web Viewer”.");for(window.confirm=e=>!0;t("alert-dimming");)await i(n(".sc-feUZmu.bUTdaa"));const r=t("menu-bar-page-view"),s=n("[title='Delete answers']")?.firstChild,c=t("menu-bar-page-jump");if(!s)return void console.log("[INFO] Zoom out until the “Delete answers” button appears. Then re-run the script.");await i(r),await i(r.nextSibling.firstChild.children[2].firstChild),await i(t("menu-bar-pen-and-highlight"));const l=n("[title='Delete all marks']"),m=n(".next-page-move-icon");for(await i(c),await i(n(".page-jump-grid-wrapper").children[11]);;){await o(e("loading-text"),1e5,t("interactive-pages-wrap")),i(null,90),[...e("book-mark-on")].forEach(e=>{e.click()}),s.disabled||(await i(s),await i(a(".sc-feUZmu.bUTdaa","OK"))),l.disabled||await i(l);const r=[...e("answer-note-ic")].filter(e=>""!==e.style.backgroundImage);for(const a of r)await i(a),await i(n(".answer-note-clear-btn")),await i(n(".answer-note-close-btn")),await o(e("answer-note-container-closing"),4e3,t("interactive-pages-wrap"));for(const r of[...e("memo-audio-ic")])await i(r),await o(n(".memo-audio-status-loading"),3e4,n(".memo-audio-container")),await i(n(".memo-audio-close-btn").nextSibling),await i(a(".sc-feUZmu.bUTdaa","OK")),await o(t("alert-dimming"),2e4,t("root").firstChild);for(const t of[...e("memo-text-ic")])await i(t),await i(n(".sc-huFNyZ.dGUgTK"));if("hidden"===m.style.visibility)break;await i(m)}await i(c),await i(n(".page-jump-grid-wrapper").children[11]),n("[title='Save & close']").click()})();
```

Then paste it into the console.

- **Press `Command` + `V`**
- or right-click and select *Paste*.

<img src="img/opera12.png">

# 10. Run the code with `Enter`

- If pages are being switched automatically, the script is working as intended.
- If the script stops, you may see a red error in the console.
	- You can clear the current pages manually and re-run the script.
	- The script may be broken.
- If you want to stop the script manually:
	- press the *Save & close* button,
	- reload the page with `Command` + `R`
	- or close the web browser.

## 10.1. Quick degubbing

- `[INFO] Zoom out until the “Delete answers” button appears. Then re-run the script.`
	- The *Delete answers* button is not visible on the screen and the script cannot click it.
	- *See [step 7](#7-zoom-out-until-the-delete-answers-button-is-visible).*
- `[INFO] Run this script under the “OLB Web Viewer”.`
	- An incorrect document context has been selected.
	- *See [step 6](#6-select-the-olb-web-viewer-context).*
- Book gets stuck on *currently loading page*.
	- Press *Save and Close*.
	- Re-open the book to be cleared (*[step 4](#4-open-the-book-to-be-cleared)*).
	- Select “OLB Web Viewer” (*[step 6](#6-select-the-olb-web-viewer-context)*).
	- Paste the code (*[step 9](#9-paste-the-code)*).
	- Press `Enter` (*[step 10](#10-run-the-code-with-enter)*).
	- Wait (*[step 11](#11-wait-for-the-book-to-be-cleared)*).

# 11. Wait for the book to be cleared

- It's best not to do anything with your computer while the script is running.
	- Avoid resizing your browser window.
	- You can, however, do other things while the script is running.
		- For that, it is recommended to open another browser window.
- The book will be saved and closed automatically once it has been cleared.
	- If this happens, it is very likely that the book has been cleared correctly.
- You may still want to verify whether the book has been cleared correctly by opening it afterwards.

# 12. Clearing more books

If you have cleared one book and wish to clear more, you only have to repeat these steps:
- If your session is inactive and you have been signed out:
	- Sign in again (*[step 3](#3-sign-in)*).
- Open the book to be cleared (*[step 4](#4-open-the-book-to-be-cleared)*).
- Select “OLB Web Viewer” (*[step 6](#6-select-the-olb-web-viewer-context)*).
- Paste the code (*[step 9](#9-paste-the-code)*).
- Press `Enter` (*[step 10](#10-run-the-code-with-enter)*).
- Wait (*[step 11](#11-wait-for-the-book-to-be-cleared)*).

**That's about it.**