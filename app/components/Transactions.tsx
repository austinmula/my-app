import React from "react";

export type Transaction = {
  id: string;
  type: "Payment" | "Credit"; // Payment = card top-up (+ amount), Credit = card expense (- amount)
  merchant: string; // Transaction Name (e.g., IKEA, Target)
  amount: number; // positive for Payment, negative for Credit
  description?: string; // Transaction Description (any text)
  date: string; // readable date string e.g. "Yesterday" or "Tuesday" or "10/1/22"
  location?: string; // e.g. "Round Rock, TX"
  pointsPercent?: number; // e.g. 3 means 3%
  pending?: boolean;
  authorizedUser?: string; // If performed by another person (e.g., "Diana")
};

function formatAmount(amount: number) {
  const abs = Math.abs(amount).toFixed(2);
  if (amount > 0) return `+$${abs}`; // Payment (top-up)
  return `$${abs}`; // Credit (expense)
}

// Random dark background colors for merchant icons
const iconColors = [
  "bg-zinc-800 text-white",
  "bg-slate-700 text-white",
  "bg-gray-800 text-white",
  "bg-neutral-800 text-white",
  "bg-stone-800 text-white",
  "bg-zinc-900 text-white",
  "bg-slate-900 text-white",
];

function getIconColor(merchant: string): string {
  // Use merchant name to consistently pick a color
  const hash = merchant.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
  return iconColors[hash % iconColors.length];
}

const merchantBg: Record<string, string> = {
  Apple: "bg-zinc-900 text-white",
  Payment: "bg-gradient-to-br from-orange-200 via-pink-300 to-violet-300 text-zinc-900",
  IKEA: "bg-blue-600 text-yellow-300",
  Target: "bg-red-600 text-white",
};

const TransactionItem: React.FC<{ tx: Transaction; onClick: () => void }> = ({ tx, onClick }) => {
  // Build the description line
  let descriptionParts: string[] = [];
  
  // Add "Pending" prefix if pending
  if (tx.pending && tx.description) {
    descriptionParts.push(`Pending - ${tx.description}`);
  } else if (tx.description) {
    descriptionParts.push(tx.description);
  } else if (tx.pending) {
    descriptionParts.push("Pending - Card Number Used");
  }
  
  // Add location if available
  if (tx.location) {
    descriptionParts.push(tx.location);
  }
  
  // Add authorized user before date if present
  if (tx.authorizedUser && tx.date) {
    descriptionParts.push(`${tx.authorizedUser} – ${tx.date}`);
  } else if (tx.date && !tx.location) {
    descriptionParts.push(tx.date);
  } else if (tx.date && tx.location) {
    descriptionParts.push(tx.date);
  }
  
  const descriptionText = descriptionParts.join('\n');
  const iconBg = merchantBg[tx.merchant] || getIconColor(tx.merchant);

  return (
    <li className="flex items-stretch">
      <button
        onClick={onClick}
        className="w-full flex items-stretch text-left active:bg-zinc-50 transition-colors rounded-lg"
      >
        <div
          className={`h-10 w-10 rounded-md flex items-center justify-center text-xs font-semibold shrink-0 mr-3 ${iconBg}`}
          aria-hidden
        >
          {tx.merchant[0]}
        </div>
        <div className="flex-1 flex flex-col justify-center py-1 border-b last:border-b-0 border-zinc-200">
          <div className="flex items-start justify-between">
            <div className="flex flex-col">
              <p className="text-sm font-medium leading-tight text-zinc-900">
                {tx.merchant}
              </p>
              {descriptionText && (
                <p className="text-[11px] text-zinc-600 whitespace-pre-line">
                  {descriptionText}
                </p>
              )}
            </div>
            <div className="text-right ml-2 flex flex-col items-end">
              <p
                className={`text-sm font-medium tabular-nums ${tx.amount > 0 ? "text-emerald-600" : "text-zinc-900"}`}
              >
                {formatAmount(tx.amount)}
              </p>
              {typeof tx.pointsPercent === "number" && (
                <span className="mt-0.5 inline-block rounded-full bg-zinc-100 px-1.5 py-[2px] text-[10px] font-medium text-zinc-600 border border-zinc-200">
                  {tx.pointsPercent}%
                </span>
              )}
            </div>
          </div>
        </div>
      </button>
    </li>
  );
};

type TransactionsProps = {
  transactions: Transaction[];
  onTransactionClick: (transaction: Transaction) => void;
};

export const Transactions: React.FC<TransactionsProps> = ({ transactions, onTransactionClick }) => {
  return (
    <section aria-label="Latest transactions" className="mt-2">
      <h2 className="text-lg font-semibold tracking-tight mb-3">Latest Transactions</h2>
      <ul className="space-y-0 bg-white rounded-xl shadow-sm border border-zinc-200 p-2 divide-y divide-transparent">
        {transactions.map((t) => (
          <TransactionItem key={t.id} tx={t} onClick={() => onTransactionClick(t)} />
        ))}
      </ul>
    </section>
  );
};

export default Transactions;