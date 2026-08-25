# 💗 Daily Surprise App

A polished 30-day surprise web app that works on phones and computers.

## Run it

1. Extract the ZIP.
2. Open the folder in VS Code.
3. Double-click `index.html` or use the VS Code Live Server extension.
4. Edit `script.js` to personalize the name and surprises.

## Personalize

At the top of `script.js`:

```js
const CONFIG = {
  HER_NAME: "Sunshine",
  TOTAL_DAYS: 30,
  START_DATE: null
};
```

Change `HER_NAME` to the name/nickname you want.

### Add photos

Put an image in this folder, for example `memory1.jpg`, then change a surprise's HTML to:

```js
html: `<img class="memory-img" src="memory1.jpg" alt="Our memory">`
```

Add this CSS to `style.css` if desired:

```css
.memory-img{
  width:100%;
  max-height:420px;
  object-fit:cover;
  border-radius:20px;
  margin:18px 0;
}
```

### Add music

Put a royalty-free MP3 named `music.mp3` in the project folder. The 🔇 button will then toggle it.

## Important behavior

The app uses browser `localStorage` to remember opened days.

The default start date is the first date the app is opened on that browser. To force a specific start date, use:

```js
START_DATE: "2026-08-25"
```

Future days remain locked until their calendar date arrives.

## Put it online

The simplest free option is GitHub Pages:

1. Create a GitHub repository.
2. Upload all files from this folder.
3. Open the repository's **Settings → Pages**.
4. Choose **Deploy from a branch**.
5. Select the `main` branch and `/ (root)`.
6. Save and wait for the Pages URL to appear.

Do not put private passwords, personal documents, phone numbers, or other sensitive information in a public repository.
