# Expense Tracker App

A simple React application to track your income and expenses. Users can add, edit, and delete transactions, and see real-time updates of their total balance, income, and expenses.

---

## Features

- Add new transactions with a text description and amount.
- Delete transactions from the list.
- **Edit existing transactions** – clicking the edit button auto-fills the form with the selected transaction.
- Displays **total balance, income, and expenses** dynamically.
- Conditional rendering for form title and button text during editing.
- Responsive UI with hover effects for edit/delete buttons.

---

## Technologies Used

- React (with Hooks: `useState`, `useReducer`, `useEffect`)
- JavaScript (ES6+)
- CSS Modules for component styling
- Custom state management with `useReducer`

---

## Demo

![Expense Tracker Demo](https://files.codingninjas.in/joke-generatror-31178.gif)  
*(Replace with actual demo GIF if available)*

---

## Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/your-username/expense-tracker.git
Navigate into the project folder:

cd expense-tracker


2. Install dependencies:

npm install


3. Start the development server:

npm start


4. Open http://localhost:3000
 to view the app in the browser.

Usage

Add Transaction: Enter a text description and amount (negative for expense, positive for income) and click "Add Transaction".

Edit Transaction: Click the edit icon next to a transaction. The form will auto-fill with the selected transaction's details. After editing, click "Edit Transaction" to save changes.

Delete Transaction: Click the delete icon next to a transaction to remove it.

File Structure
expense-tracker/
├── src/
│   ├── components/
│   │   ├── ExpenseForm/
│   │   ├── ExpenseInfo/
│   │   ├── ExpenseList/
│   │   └── Transaction/
│   ├── App.js
│   ├── index.js
│   └── App.css
├── public/
│   └── index.html
├── package.json
└── README.md
