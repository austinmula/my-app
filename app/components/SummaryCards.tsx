import React from "react";

type SummaryCardsProps = {
  balance: number; // current card balance remaining
  available: number; // available credit
  dailyPoints: string; // daily points display (e.g., "456" or "29K")
  paymentDue: boolean; // whether a payment is due
};

function formatCurrency(value: number) {
  return `$${value.toFixed(2)}`;
}

export const SummaryCards: React.FC<SummaryCardsProps> = ({
  balance,
  available,
  dailyPoints,
  paymentDue,
}) => {
  return (
    <section
      aria-label="Account summary"
      className="grid grid-cols-2 gap-3 mb-6 sm:mb-8"
    >
      {/* Card Balance */}
      <div className="col-span-2 rounded-xl bg-white shadow-sm border border-zinc-200 p-4 flex flex-col gap-1">
        <h2 className="text-xs font-medium tracking-wide text-zinc-500 uppercase">
          Card Balance
        </h2>
        <p className="text-3xl font-semibold tabular-nums">{formatCurrency(balance)}</p>
        <p className="text-[11px] text-zinc-500">{formatCurrency(available)} Available</p>
      </div>
      {/* Daily Points */}
      <div className="rounded-xl bg-white shadow-sm border border-zinc-200 p-4 flex flex-col justify-between">
        <h3 className="text-xs font-medium tracking-wide text-zinc-500 uppercase">
          Daily Points
        </h3>
        <p className="text-2xl font-semibold tabular-nums">{dailyPoints}</p>
      </div>
      {/* Payment Due */}
      <div className="rounded-xl bg-white shadow-sm border border-zinc-200 p-4 flex flex-col justify-between">
        <h3 className="text-xs font-medium tracking-wide text-zinc-500 uppercase">
          {paymentDue ? "Payment Due" : "No Payment Due"}
        </h3>
        <div className="flex items-center justify-between mt-1">
          {paymentDue ? (
            <p className="text-sm text-zinc-700">Action Required</p>
          ) : (
            <div
              aria-label="Payment status: clear"
              className="h-10 w-10 rounded-full bg-zinc-100 flex items-center justify-center border border-zinc-200"
            >
              <span className="text-xl" role="img" aria-hidden>
                ✓
              </span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default SummaryCards;