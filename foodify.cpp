#include <iostream>
#include <fstream>
#include <string>
#include <limits>

using namespace std;

// Structure to store food information
struct Food
{
    string name;
    int price;
};

// Array of available food items
Food menu[4] = {
    {"Burger", 45000},
    {"Pizza", 60000},
    {"Pasta", 50000},
    {"Sandwich", 35000}
};

// Display the food menu
void showMenu()
{
    cout << "\n============================" << endl;
    cout << "       WELCOME TO FOODIFY" << endl;
    cout << "============================" << endl;

    for (int i = 0; i < 4; i++)
    {
        cout << i + 1 << ". " << menu[i].name
             << " - " << menu[i].price << " UZS" << endl;
    }

    cout << "0. Finish order" << endl;
    cout << "Choose your food: ";
}

// Get a valid integer from the user
int getInteger()
{
    int number;

    while (!(cin >> number))
    {
        cout << "Invalid input! Enter a number: ";
        cin.clear();
        cin.ignore(numeric_limits<streamsize>::max(), '\n');
    }

    return number;
}

// Get food price
int getPrice(int choice)
{
    if (choice >= 1 && choice <= 4)
        return menu[choice - 1].price;

    return 0;
}

// Display selected food
void showSelection(int choice)
{
    if (choice >= 1 && choice <= 4)
        cout << "You selected " << menu[choice - 1].name << endl;
}

// Ask a yes/no question
char getYesNo(string question)
{
    char answer;

    while (true)
    {
        cout << question;
        cin >> answer;

        if (answer == 'y' || answer == 'Y' ||
            answer == 'n' || answer == 'N')
        {
            return answer;
        }

        cout << "Please enter y or n." << endl;
    }
}

// Save order information to a file
void saveOrder(ofstream &file, string foodName, int price)
{
    file << "Food: " << foodName
         << " | Price: " << price << " UZS" << endl;
}

int main()
{
    int cartTotal = 0;
    int itemCount = 0;
    char again;

    ofstream orderFile("orders.txt", ios::app);

    if (!orderFile.is_open())
    {
        cout << "Error: Could not open orders.txt" << endl;
        return 1;
    }

    do
    {
        showMenu();

        int choice = getInteger();

        if (choice == 0)
            break;

        if (choice < 1 || choice > 4)
        {
            cout << "Invalid choice! Please select 1-4." << endl;
            continue;
        }

        showSelection(choice);

        int price = getPrice(choice);
        string foodName = menu[choice - 1].name;

        // Extra cheese option for Burger
        if (choice == 1)
        {
            char cheese = getYesNo("Do you want extra cheese? (y/n): ");

            if (cheese == 'y' || cheese == 'Y')
            {
                price += 5000;
                cout << "Extra cheese added!" << endl;
            }

            // Sauce selection
            int sauce;

            cout << "\nChoose your sauce:" << endl;
            cout << "1. Ketchup" << endl;
            cout << "2. Mayonnaise" << endl;
            cout << "3. BBQ" << endl;
            cout << "Choose: ";

            sauce = getInteger();

            if (sauce == 1)
                cout << "Ketchup selected!" << endl;
            else if (sauce == 2)
                cout << "Mayonnaise selected!" << endl;
            else if (sauce == 3)
                cout << "BBQ selected!" << endl;
            else
                cout << "No valid sauce selected." << endl;
        }

        cartTotal += price;
        itemCount++;

        saveOrder(orderFile, foodName, price);

        cout << "Added to cart!" << endl;
        cout << "Items in cart: " << itemCount << endl;
        cout << "Cart total: " << cartTotal << " UZS" << endl;

        again = getYesNo("\nDo you want to order another food? (y/n): ");

    } while (again == 'y' || again == 'Y');

    cout << "\n======= FINAL RECEIPT =======" << endl;
    cout << "Total items: " << itemCount << endl;
    cout << "Total price: " << cartTotal << " UZS" << endl;
    cout << "Thank you for choosing FOODIFY!" << endl;

    orderFile << "Total items: " << itemCount << endl;
    orderFile << "Total price: " << cartTotal << " UZS" << endl;
    orderFile << "-----------------------------" << endl;

    orderFile.close();

    return 0;
}
