# Two roads to Perth

The Finkelstein and Lederer family history, published at https://jay-stein.github.io/finkelstein-lederer-family/

`index.html` is the splash page; `home/` is the family history front page. Each other folder is one page with its own images.

## The menu bar

`nav.js` and `nav.css` draw the bar pinned to the top of every page except the splash. To add a new page:

1. Put these in the page. The first goes in `<head>` before the page's own styles, the other two straight after `<body>`:

   ```html
   <link rel="stylesheet" href="../nav.css">

   <nav id="sitenav" aria-label="Site"><a href="../home/">Family history home</a></nav>
   <script src="../nav.js"></script>
   ```

2. Add one line for it to `MENU` in `nav.js`, and a card on `home/index.html`.

If a page has its own bar that sticks while scrolling, give it `top:var(--sitenav-h)` so it sits under the menu.
