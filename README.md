# FOODIFY — A Taste of Perfection

## Project Description
FOODIFY is a customizable food ordering website. It allows users to create their own meals by selecting ingredients and viewing the total price.

The project combines web development technologies with C++ programming.

## Technologies Used
- HTML
- CSS
- JavaScript
- C++
- File handling

## Main Features
- Custom meal creation
- Ingredient selection
- Automatic price calculation
- Shopping cart
- Order submission
- Saving orders to a file
- Input validation in the C++ console program

## Project Structure
- `index.html` — website structure
- `style.css` — website design
- `script.js` — website functionality
- `foodify.cpp` — C++ console ordering program
- `server.cpp` — C++ server for receiving website orders
- `orders.txt` — saved order records
- Image files — food and ingredient pictures

## How to Run the C++ Console Program

Compile:
```bash
clang++ foodify.cpp -o foodify
```

Run:
```bash
./foodify
```

## How to Run the Website

Start the C++ server:
```bash
clang++ server.cpp -o foodify_server
./foodify_server
```

Open another terminal and start the website:
```bash
python3 -m http.server 5500
```

Then open `http://localhost:5500` in your browser.

## Team Members
- Durdona Sadikhjanova — Student ID: 260875
- Diyora Bahadirova — Student ID: 260874

## Future Improvements
- User accounts
- Online payment
- Order tracking
- More food and ingredient options

## Conclusion
FOODIFY demonstrates how C++ programming and web technologies can work together to create a customizable food ordering system.
