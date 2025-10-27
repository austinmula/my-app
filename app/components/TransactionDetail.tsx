import React from "react";
import { Transaction } from "./Transactions";

interface TransactionDetailProps {
  transaction: Transaction;
  onClose: () => void;
}

function formatCurrency(amount: number): string {
  return `$${Math.abs(amount).toFixed(2)}`;
}

function formatDateTime(dateStr: string): string {
  // For demo purposes, we'll show the date string as-is with a time
  // In production, you'd parse actual dates and format them properly
  return dateStr.includes('/') ? `${dateStr}, 12:47` : dateStr;
}

export const TransactionDetail: React.FC<TransactionDetailProps> = ({
  transaction,
  onClose,
}) => {
  const isPayment = transaction.amount > 0;
  const status = transaction.pending ? "Pending" : "Approved";
  const paymentMethod = transaction.pending 
    ? "Card Number Used" 
    : "RBC Bank Debit Card";

  return (
    <div className="fixed inset-0 bg-zinc-100 z-50 overflow-y-auto">
      {/* Header with back button */}
      <div className="flex items-center justify-between px-4 py-3 bg-zinc-100">
        <button
          onClick={onClose}
          className="p-2 -ml-2 text-blue-500 active:opacity-70"
          aria-label="Go back"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 19l-7-7 7-7"
            />
          </svg>
        </button>
        <div className="flex items-center gap-2 text-sm">
          <span>10:48</span>
          <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 12 12">
            <path d="M10.5 3L6 7.5 1.5 3" />
          </svg>
        </div>
      </div>

      {/* Main content */}
      <div className="px-4 pt-8 pb-6">
        {/* Large amount */}
        <div className="text-center mb-1">
          <h1 className="text-6xl font-semibold tracking-tight">
            {formatCurrency(transaction.amount)}
          </h1>
        </div>

        {/* Merchant name */}
        <p className="text-center text-zinc-500 text-base mb-0.5">
          {transaction.merchant}
        </p>

        {/* Date/time */}
        <p className="text-center text-zinc-400 text-sm">
          {formatDateTime(transaction.date)}
        </p>

        {/* Details card */}
        <div className="mt-8 bg-white rounded-2xl shadow-sm overflow-hidden">
          {/* Status row */}
          <div className="px-4 py-3.5 border-b border-zinc-100">
            <div className="flex items-center justify-between">
              <span className="text-sm text-zinc-900 font-medium">
                Status: {status}
              </span>
            </div>
            <p className="text-xs text-zinc-500 mt-0.5">{paymentMethod}</p>
          </div>

          {/* Total row */}
          <div className="px-4 py-3.5">
            <div className="flex items-center justify-between">
              <span className="text-sm text-zinc-900 font-medium">Total</span>
              <span className="text-sm font-semibold">
                {formatCurrency(transaction.amount)}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TransactionDetail;
