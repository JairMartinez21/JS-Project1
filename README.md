Mexican Motors 🚗
This is a responsive, multi-page car dealership website created for a class assignment. It's built with a Node.js and Express.js backend that serves a static front-end (HTML, CSS, JavaScript) and provides a simple API for vehicle data.

Features
Multi-Page Website: Includes four pages: Home, Inventory, About Us, and Contact.

Static File Serving: Uses the express.static middleware to serve all front-end assets from the public folder.

Dynamic Data Fetching: The Inventory page features a button that uses the fetch API (async/await) to dynamically load vehicle data from a local API endpoint.

Local API: A simple /api/vehicles GET route in app.js reads from a data/vehicles.json file and sends the data to the client.

Responsive Design: The CSS uses media queries and CSS Grid to ensure the layout adapts to different screen sizes, from mobile to desktop.

Technology Stack
Backend: Node.js, Express.js

Frontend: HTML5, CSS3, JavaScript (ES6+)

Data: Static vehicles.json file

Development: nodemon for live server reloading

How to Run
Clone the Repository (Or make sure all the project files are in a single folder).

Install Dependencies Open your terminal in the project's root directory and run:

Bash

npm install
Run the Server To run the server in development mode (which uses nodemon to auto-restart on changes), run:

Bash

npm run dev
You can also run npm start to run it with plain node.

View the Site Open your web browser and navigate to: http://localhost:3000

Project Structure
/car-dealership
├── data/
│ └── vehicles.json # Holds the 10 car objects
├── public/
│ ├── css/
│ │ └── style.css # All styles
│ ├── js/
│ │ └── main.js # Client-side script for fetching data
│ ├── about.html
│ ├── contact.html
│ ├── index.html # Homepage
│ └── inventory.html # Page with the API button
├── app.js # The main Express server file
├── package.json
└── readme.md
API Endpoint
GET /api/vehicles
Description: Responds with the full array of vehicle objects stored in data/vehicles.json.

Usage: This endpoint is called by the main.js script when the "Load Full Inventory" button is clicked on the /inventory.html page.
