# CampusConnect – Smart Campus Lost & Found Portal

A responsive final-year mini-project built with **HTML5, CSS3 and vanilla JavaScript**. It helps students report lost belongings, post found items, search listings and manage their own posts.

## Features
- Dashboard with live listing statistics
- Create lost-item and found-item reports
- Search by item name, description, category or location
- Filter by report type and category; sort by date
- My Listings page with resolve/reopen and delete actions
- Contact details displayed through a contact action
- Responsive layout for desktop, tablet and mobile
- Light/dark theme toggle
- Browser `localStorage` persistence
- Sample listings included for demonstration

## Run the project
1. Extract the ZIP file.
2. Open the `CampusConnect_Lost_and_Found` folder.
3. Double-click `index.html`, or open the folder in Visual Studio Code and use the Live Server extension.
4. The app runs in a modern browser. No package installation is required.

## Technology used
- **HTML5:** page structure and forms
- **CSS3:** responsive layout, styling and dark theme
- **JavaScript:** application logic, filtering, validation and local storage

## Project modules
1. Dashboard – overview statistics and recent activity.
2. Listing Management – create, view, resolve and delete listings.
3. Search and Filter – find relevant reports quickly.
4. My Listings – manage reports created by the current browser user.
5. Theme and Responsive UI – improve usability across devices.

## Important project limitation
This is a **front-end prototype**. Data is saved only in the browser where it is created. It does not include a server, database, real user authentication, or cross-device synchronization. For a full production final-year system, add a backend API, database, verified student login and secure contact workflow.

## Suggested future enhancements
- Backend with Java / Node.js / PHP and MySQL
- Student and administrator authentication
- Image upload for item photos
- Email or in-app notifications
- Admin moderation and analytics
- QR code-based item handover verification

## Folder structure
```
CampusConnect_Lost_and_Found/
├── index.html
├── style.css
├── script.js
├── README.md
└── assets/
```

## GitHub upload
Create a new GitHub repository, extract this ZIP, then upload the project files or run:
```
git init
git add .
git commit -m "Add CampusConnect lost and found portal"
git branch -M main
git remote add origin YOUR_NEW_REPOSITORY_URL
git push -u origin main
```
