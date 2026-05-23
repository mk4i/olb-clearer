# A script to clear user content from books in Oxford Learner's Bookshelf

This is a script that is made to show how it is possible to quickly remove all user content from books in Oxford Learner's Bookshelf. The script can be run from the JavaScript console of most modern desktop web browsers and does not require installing any extensions.

## Legal disclaimer

- **If using this script is considered *hacking*, it may be against [OLB Terms and Conditions](https://elt.oup.com/olb_terms_and_conditions#terms_and_conditions).**
- However, by default, this script does not bypass the security mechanisms of an information system or network.
- This is a school project.
- The license can be accessed [here](LICENSE).

## Steps to reproduce

View the steps to reproduce based on your preferred web browser:

- **[Firefox](firefox.md)** and its derivatives
- **[Chrome](chrome.md)** and its derivatives
- **[Opera](opera.md)**
- **[Safari](safari.md)**

To clear one book (<250 pages), the whole process from start to finish should take **under 15 minutes**.  
Every additional book of similar capacity that is cleared contiguously will add roughly 3 minutes.

## Source code

**[View the source code](src/clearer.js)**  
The code was minified with [Minify JS Online](https://minify-js.com/) `v1.3.2`. View the raw minified code [here](src/minified.js).

## Overview of what it does

When running the script correctly, it does the following:

- automatically clears all alert dialogs
- enables two page view
- goes to page 0
- for each set of two pages:
	- waits for the pages to load
	- deletes all bookmarks on those pages
	- deletes answers
	- deletes drawings
	- deletes answer notes
	- deletes voice memos
	- deletes memo texts
- goes back to page 0
- saves and closes the book

## Performance

The time taken depends on various factors, such as:

- number of pages (more is slower)
- number of voice memos (more is slower, very large impact)
- number of memo texts (more is slower)
- number of answer notes (more is slower)
- number of pages containing drawings (more is slower)
- number of pages containing answers (more is slower)
- number of bookmarks (more is slower, negligible)
- internet speed (faster is faster)
- preprogrammed post-click delay (more is slower but more stable)
