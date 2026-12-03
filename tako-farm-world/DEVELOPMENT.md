# FARMELUNE development workflow

- Production: index.html (TEST 2.14). Do not edit for experiments.
- Stable recovery branch: farmelune-stable-214, commit 2b67dacc7090d14d7c30feeb96996dc6d2b84b89.
- Development: test.html (DEV 2.14), separate localStorage save key farmelune_dev_graphic_test_09. Production key remains farmelune_graphic_test_09. Music preference also separated.
- Existing assets and scripts are shared read-only. For any experiment, create a new uniquely named JS, CSS or image file and reference it only from test.html or another development-only file. Do not overwrite production dependencies.
- Test on the actual published development page (phone and desktop if available) before promoting. Verify startup, restaurant, saves, barns, encyclopedia and relevant changed functions.
- Promote only after explicit approval; preserve the production save key and existing save format. Do not copy the development save key into production.
- Add PNG/WebP images as separate files and load only when needed. Avoid bulk conversions and unrelated changes.
- Keep changes small, reversible, and separately committed. Production rollback restores the known stable index and any changed dependencies without touching browser saves.
