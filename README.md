# Kusal Bista | Data and AI portfolio

[Personal website](https://kusalbista.com.np/) built with static HTML, CSS and JavaScript. No build step, API credentials or package installation are needed.

## Preview and check

Run these commands from the repository root with Python 3.

```sh
python3 tests/check_site.py
python3 -m http.server 8000 --bind 127.0.0.1
```

Visit [the local homepage](http://127.0.0.1:8000/). The check catches broken local links, missing fragments, duplicate IDs, missing assets and sitemap mismatches. It does not contact external sites.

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
