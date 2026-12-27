# OliONCi

OliONCi is an early interface prototype for a rare cancer genomics and bioinformatics research workspace, beginning with Ewing sarcoma.

## Run locally

This is a static, dependency-free prototype. Open `index.html` in a browser, or serve the repository folder locally, for example:

```powershell
python -m http.server 8000
```

Then open `http://localhost:8000`. No deployment, domain connection, external data service, or package installation is required.

## Project structure

- `index.html` provides the shared accessible application shell and navigation mount point.
- `styles.css` contains the responsive layout, brand colors, and reusable interface components.
- `app.js` defines the section navigation, reusable page templates, empty states, and in-page search.
- `assets/olionci-logo.png` is the supplied OliONCi logo artwork.

The sections are intentionally unpopulated: no scientific findings, publications, datasets, therapies, or clinical trials are fabricated. Search filters the currently displayed section's profile scaffold or catalog fields; it does not search an external source.

## Prototype limitations

This static interface does not provide authentication, secure storage, a database, or bioinformatics pipelines. The My Research page does not save notes. Do not enter patient-identifiable, confidential, or sensitive genetic data. Content is not for clinical decision-making.

The page templates and navigation are data-driven so a future EliGENi experience, storage layer, and analysis integrations can be designed as separate additions.
