## 1. Architectural layers
Software architecture describes how the different parts of a software system are organised and how they communicate with each other. 
For Babcock FoodEase we are proposing a three-layer architecture. This separates the system into different sections, with each layer having its own 
responsibilities. This makes the system easier to understand, maintain, test and improve.

### 1.1 Presentation layer
The part of the system that users interact with. For Babcoch FoodEase it provides interfaces for students, food vendors and administrators.
Examples include:
1. Student registeration and login pages.
2. Food menus and vendor pages
3. Shoping cart and order pages
4. Vendor order management interface
It displays the food menu and order button.

### 1.2 Application layer
The application layer handles the main operations and business rules of the system. It receives requests from the presentation layer, processes them and
communicates with the data layer when information is needed.
For Babcock FoodEase, its responsibilities include:
1. Processing food orders.
2. Checking food availabilty
3. Calculating order totals.
4. Managing order status
5. Handling payments
6. Managing user authentication.

### 1.3 Data layer
The data layer is responsible for storing, retreiving and managing the information used by by the application. For Babcock FoodEase the information includes:
1. Student account details
2. Food name and prices
3. Food availability
4. Customer orders
5. Payment records.

## 2. Backend Components

The backend is the part of the application that works behind the scenes. It handles the main activities of the system and makes sure that information
is processed correctly.
The backend components of Babcock FoodEase include:

### 2.1 Server
The server receives requests from users and sends back the required information.
For example, when a student opens the food menu, the server helps retrieve the available food items and return them to the student.

### 2.2 API
API means Application Programming Interface. It allows different parts of the application to communicate with one another.
In Babcock FoodEase, the API will allow the student interface to communicate with the backend when students log in, view menus or place orders.

### 2.3 Business Logic
Business logic refers to the rules that control how the application works.
In Babcock FoodEase, it will make sure that students cannot order unavailable food, that the correct order total is calculated and that vendors can
update the status of orders.

### 2.4 Database Connection
The database connection allows the backend to communicate with the database.
It helps the system save new information, retrieve existing information and update records. For example, when a student places an order, the backend 
sends the order details to be stored in the database.

## 3. Technology Choices

### 3.1 JavaScript
JavaScript is the programming language proposed for developing Babcock FoodEase. It can be used to develop interactive web applications and can also
be used for backend development.
We selected JavaScript because it is the language we are currently learning, and using it will help us apply our programming knowledge to the project.

### 3.2 Node.js
Node.js allows JavaScript to run outside a web browser. It will be used to run the backend of Babcock FoodEase.
It will help the application receive requests, process information and communicate with other parts of the system.

### 3.3 Express.js
Express.js is a framework that works with Node.js. It makes backend development easier by helping developers organise routes and handle requests from
users. In Babcock FoodEase, it can be used to handle requests for student login, food menus, vendor information and food orders.

## 4. Conclusion
The architecture of Babcock FoodEase will help organise the system and explain how its different parts work together.The architectural layers divide 
the system according to their responsibilities, while the architectural steps explain the stages involved in planning its structure.

JavaScript, Node.js and Express.js are the proposed technologies for developing the backend.

