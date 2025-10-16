import React from "react";
import { deleteTransaction } from "../services/api";

const TransactionList = ({ transactions, fetchTransactions }) => {
  const handleDelete = async (id) => {
    await deleteTransaction(id);
    fetchTransactions();
  };

  return (
    <ul className="divide-y divide-gray-200">
      {transactions.map((tx) => (
        <li key={tx._id} className="flex justify-between items-center py-2">
          <span
            className={`font-medium ${
              tx.amount >= 0 ? "text-green-500" : "text-red-500"
            }`}
          >
            {tx.text}: ${tx.amount}
          </span>
          <button
            onClick={() => handleDelete(tx._id)}
            className="text-red-500 hover:text-red-700 font-bold"
          >
            Delete
          </button>
        </li>
      ))}
    </ul>
  );
};

export default TransactionList;
