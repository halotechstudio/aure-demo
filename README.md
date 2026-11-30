# AURÉ demo

Clickable simulation of a beauty and fashion D2C app, plus an admin ops console. AURÉ is a placeholder brand. All products, prices, ratings, customers and orders are synthetic.

## Run
Open `index.html` (the app) and `admin.html` (the ops console) in Chrome. No build step.
Orders placed in the app appear in the console (they share browser storage, so open both in the same browser).
Face and body scans use the camera or an uploaded photo and run on the device with MediaPipe, loaded from a CDN. They need internet the first time.

## Files
- `index.html` phone app: welcome and login, Style ID, home, shop, try-on (live camera), Find my fit, store locator with stock check, reserve and restock requests, bag, checkout, rewards
- `admin.html` ops console: live map and rider dispatch, orders with tracking, fulfilment, payments and returns, inventory, customers, events and audit
- `storemanager.html` store manager app: stock per shade, warehouse orders, customer restock requests, pickups, store customers
- `shared.js` store data and shared state (stock, requests, reservations) used by all three
- `media/` placeholder photos from Wikimedia Commons (see `media/CREDITS.txt`); drop `<productId>.jpg` here to override the drawn art
- `PRODUCT.md`, `DESIGN.md` product and design notes

## Known gaps
- Real camera detection and the size and shape maths were not validated on real people
- Fit sizing is an estimate, about one size accuracy
