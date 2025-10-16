import React, { useState } from "react";
import { addTransaction } from "../services/api";

const TransactionForm = ({ fetchTransactions }) => {
  const [text, setText] = useState("");
  const [amount, setAmount] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!text || !amount) return;
    await addTransaction({ text, amount: Number(amount) });
    setText("");
    setAmount("");
    fetchTransactions();
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3">
      <input
        type="text"
        placeholder="Description"
        value={text}
        onChange={(e) => setText(e.target.value)}
        className="border rounded-md p-2 focus:ring-2 focus:ring-blue-400 focus:outline-none"
      />
      <input
        type="number"
        placeholder="Amount (use - for expense)"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        className="border rounded-md p-2 focus:ring-2 focus:ring-blue-400 focus:outline-none"
      />
      <button
        type="submit"
        className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 rounded-md transition-colors"
      >
        Add Transaction
      </button>
    </form>
  );
};

export default TransactionForm;
