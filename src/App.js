import { useState, useReducer } from "react";
import "./App.css";
import {collection, addDoc, deleteDoc, doc, updateDoc, getDocs} from "firebase/firestore";
import { db } from "./firebase";  


// components imports
import ExpenseForm from "./components/ExpenseForm/ExpenseForm";
import ExpenseInfo from "./components/ExpenseInfo/ExpenseInfo";
import ExpenseList from "./components/ExpenseList/ExpenseList";

// react toasts
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

// import firebase methods here

const reducer = (state, action) => {
  const { payload } = action;
  switch (action.type) {
    case "ADD_EXPENSE": {
      return {
        expenses: [payload.expense, ...state.expenses]
      };
    }
    case "REMOVE_EXPENSE": {
      return {
        expenses: state.expenses.filter((expense) => expense.id !== payload.id)
      };
    }
    case "UPDATE_EXPENSE": {
      const expensesDuplicate = state.expenses;
      expensesDuplicate[payload.expensePos] = payload.expense;
      return {
        expenses: expensesDuplicate
      };
    }
    default:
      return state;
  }
};

function App() {
  const [state, dispatch] = useReducer(reducer, { expenses: [] });
  const [expenseToUpdate, setExpenseToUpdate] = useState(null);

  const addExpense = async (expense) => {
    // add expense to firestore here
     try {
    const expenseRef = await addDoc(collection(db, "expenses"), expense);
    
    dispatch({
      type: "ADD_EXPENSE",
      payload: {
        expense: { ...expense, id: expenseRef.id }
      }
    });

    toast.success("Expense added successfully.");
  } catch (error) {
    console.error("Error adding expense: ", error);
    toast.error("Failed to add expense.");
  }
};

  const deleteExpense = async (id) => {
    try {
      await deleteDoc(doc(db, "expenses", id));
      dispatch({ type: "REMOVE_EXPENSE", payload: { id } });
      toast.success("Expense deleted successfully.");
    } catch (error) {
      console.error("Error deleting expense: ", error);
      toast.error("Failed to delete expense.");
    }
  };

  const resetExpenseToUpdate = () => {
    setExpenseToUpdate(null);
  };

  const updateExpense = async (expense) => {
  try {
    const expenseDocRef = doc(db, "expenses", expense.id);

  
    await setDoc(expenseDocRef, expense);

    const expensePos = state.expenses
      .map((exp) => exp.id)
      .indexOf(expense.id);

    if (expensePos !== -1) {
      dispatch({
        type: "UPDATE_EXPENSE",
        payload: { expensePos, expense }
      });
    }

    toast.success("Expense updated successfully.");
  } catch (error) {
    console.error("Error updating expense:", error);
    toast.error("Failed to update expense.");
  }
};


  return (
    <>
      <ToastContainer />
      <h2 className="mainHeading">Expense Tracker</h2>
      <div className="App">
        <ExpenseForm
          addExpense={addExpense}
          expenseToUpdate={expenseToUpdate}
          updateExpense={updateExpense}
          resetExpenseToUpdate={resetExpenseToUpdate}
        />
        <div className="expenseContainer">
          <ExpenseInfo expenses={state.expenses} />
          <ExpenseList
            expenses={state.expenses}
            deleteExpense={deleteExpense}
            changeExpenseToUpdate={setExpenseToUpdate}
          />
        </div>
      </div>
    </>
  );
}

export default App;
