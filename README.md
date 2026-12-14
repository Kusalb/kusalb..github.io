# Kusal Bista | Data and AI portfolio

[Personal website](https://kusalbista.com.np/) built with static HTML, CSS and JavaScript. No build step, API credentials or package installation are needed.

## Open the site

Open `index.html` directly in a browser. If you downloaded a ZIP, extract the entire folder first. Keep the HTML, CSS, JavaScript and assets together. All pages are static. GitHub Pages serves the files as committed.

Filters, the gallery viewer and theme switching run in the browser. The projects, case studies and model results are readable with JavaScript disabled. Fonts, images, styles and the résumé are local files. Following an external link such as a GitHub notebook requires an internet connection.

## Optional checks

If Python 3 is installed, run `python3 tests/check_site.py` to check links, fragments, assets, metadata and sitemap entries. Python is optional and has no role in serving the website.

## Content and behaviour

- `index.html` contains the introductory copy, career outcomes, case study links, public repositories, timeline, education and credentials. All six repositories remain visible without scripts. The number shown by the filter is calculated from visible rows.
- `care-data.html` describes a migration without publishing care records. Keep the process diagram free of confidential information.
- `energy.html` lists the saved error measurements from [the energy notebook](https://github.com/Kusalb/predict_future_energy_use_in_household/blob/main/time_series_energy_prediction_using_ARIMA_LSTM_ConvLSTM.ipynb). Each CSS bar uses the corresponding score on a 0–100 scale. The controls in `data.js` distinguish evaluation methods. Reused windows cannot establish future performance.
- `sentiment.html` gives the context and limitations of the [hotel review experiment](https://github.com/Kusalb/tripadvisor_hotel_review_sentiment_analysis/blob/main/hotel_review_sentiment_analysis.ipynb). These pages display notebook results without training models in the browser.
- `main.js` controls the theme, mobile menu, repository filter, local Adelaide time and clipboard feedback. `styles.css` includes the light and dark palettes and honours reduced motion.
- `photography.html` contains each photograph once in the gallery. Use a WebP preview and a link to the full JPEG. Filters and the native modal viewer read the same markup.
- `assets/Kusal-Bista-Profile.pdf` is the public résumé. Check text, annotations and embedded links for personal or third-party contact details before replacing it.
- The local typefaces and their SIL Open Font Licenses are in `assets/fonts/`. Social cards use `assets/preview.jpg`.

## Before publishing

Check the navigation with a keyboard and at phone width, switch themes, filter repositories and model results, download the résumé, and open and close a photograph. Verify every new public page has a canonical URL and an entry in `sitemap.xml`.

GitHub Pages currently uses the root of the `Design-update` branch. Keep `CNAME` and `.nojekyll` in the root. Changes merged into the publishing branch can update the live website.
