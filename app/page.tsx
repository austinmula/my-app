"use client";

import React, { useState } from "react";
import SummaryCards from "./components/SummaryCards";
import Transactions, { Transaction } from "./components/Transactions";
import TransactionDetail from "./components/TransactionDetail";
import transactionsData from "./data/transactions.json";
import { calculateDailyPoints, formatPoints } from "./utils/pointsCalculator";

const transactions = transactionsData as Transaction[];

export default function Home() {
  const dailyPoints = calculateDailyPoints();
  const formattedPoints = formatPoints(dailyPoints);
  const [selectedTransaction, setSelectedTransaction] = useState<Transaction | null>(null);

  const handleTransactionClick = (transaction: Transaction) => {
    setSelectedTransaction(transaction);
  };

  const handleCloseDetail = () => {
    setSelectedTransaction(null);
  };

  return (
    <div className="min-h-screen w-full flex items-start justify-center bg-zinc-50 py-6 md:py-10">
      {/* Mobile-only wrapper */}
      <main className="md:hidden w-full max-w-[430px] px-4">
        <SummaryCards
          balance={17.3}
          available={1482.7}
          dailyPoints={formattedPoints}
          paymentDue={false}
        />
        <Transactions 
          transactions={transactions} 
          onTransactionClick={handleTransactionClick}
        />
        <p className="text-[10px] text-center text-zinc-400 mt-8">
          Demo layout • Mobile view only
        </p>
      </main>
      {/* Fallback for larger screens */}
      <div className="hidden md:flex flex-col items-center mt-24 text-zinc-500">
        <p className="text-sm">Resize to a mobile viewport (&lt;768px) to view the demo.</p>
      </div>

      {/* Transaction detail modal */}
      {selectedTransaction && (
        <TransactionDetail
          transaction={selectedTransaction}
          onClose={handleCloseDetail}
        />
      )}
    </div>
  );
}
