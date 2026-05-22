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
(async()=>{const e=document.getElementsByClassName.bind(document),t=document.getElementById.bind(document),i=document.querySelector.bind(document),a=(e,t)=>{const i=document.querySelectorAll(e),a=i.length;for(let e=0;e<a;e++){const a=i[e];if((a.textContent||a.innerText||"").indexOf(t)>=0)return a}return null},n=async(e,t=96)=>(e.click(),new Promise(e=>setTimeout(e,t))),o=async(e,t=0,i=document.documentElement)=>e&&i.contains(e)?new Promise((a,n)=>{const o=new MutationObserver(t=>{for(const i of t)if("childList"===i.type){for(const t of i.removedNodes)if(t===e||t.contains?.(e))return o.disconnect(),r&&clearTimeout(r),void a()}else if("attributes"===i.type&&"class"===i.attributeName){const t=i.target;if(t===e||t.contains?.(e)||e.contains?.(t))return o.disconnect(),r&&clearTimeout(r),void a()}i.contains(e)||(o.disconnect(),r&&clearTimeout(r),a())});o.observe(i,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["class"]});let r=null;t>0&&(r=setTimeout(()=>{o.disconnect(),n(new Error("waitUntilRemoved: timeout"))},t))}):Promise.resolve();if(console.clear(),!t("root"))return void console.log("[INFO] Run this script under the “OLB Web Viewer”.");for(window.confirm=e=>!0;t("alert-dimming");)await n(i(".sc-feUZmu.bUTdaa"));const r=t("menu-bar-page-view"),s=i("[title='Delete answers']")?.firstChild,c=t("menu-bar-pen-and-highlight"),l=t("menu-bar-page-jump");if(!s)return void console.log("[INFO] Zoom out until the “Delete answers” button appears. Then re-run the script.");await n(r),await n(r.nextSibling.firstChild.children[2].firstChild);const d=i(".next-page-move-icon");for(await n(l),await n(i(".page-jump-grid-wrapper").children[11]);;){await o(Array.from(e("loading-text")).at(-1)||null,1e5,t("interactive-pages-wrap")),[...e("book-mark-on")].forEach(e=>{e.click()}),s.disabled||(await n(s),await n(a(".sc-feUZmu.bUTdaa","OK"))),await n(c);const r=i("[title='Delete all marks']");r.disabled||await n(r),await n(c);for(const t of[...e("answer-note-ic")].filter(e=>""!==e.style.backgroundImage))await n(t),await n(i(".answer-note-clear-btn")),await n(i(".answer-note-close-btn"));for(const r of[...e("memo-audio-ic")])await n(r),await o(i(".memo-audio-status-loading"),3e4,i(".memo-audio-container")),await n(i(".memo-audio-close-btn").nextSibling),await n(a(".sc-feUZmu.bUTdaa","OK")),await o(t("alert-dimming"),2e4,t("root").firstChild);for(const t of[...e("memo-text-ic")])await n(t),await n(i(".sc-huFNyZ.dGUgTK"));if("hidden"===d.style.visibility)break;await n(d)}await n(l),await n(i(".page-jump-grid-wrapper").children[11]),i("[title='Save & close']").click()})();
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

# 11. Wait for the book to be cleared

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