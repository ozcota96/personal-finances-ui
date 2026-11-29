import React, { useState } from "react";
import api from "../services/api";

function AccountForm({ account, onClose, onSuccess }) {
  const [accountName, setAccountName] = useState(account?.name || "");
  const [balance, setBalance] = useState(account?.balance ?? 0);
  const [type, setType] = useState(account?.type || 0);
  const [statementClosingDay, setstatementClosingDay] = useState(
    account?.statementClosingDay || 1,
  );
  const [creditLimit, setCreditLimit] = useState(account?.creditLimit ?? 0);
  const [paymentDueDay, setPaymentDueDay] = useState(
    account?.paymentDueDay || 1,
  );
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const token = localStorage.getItem("token");
      const accountData = {
        name: accountName,
        balance: parseFloat(balance) || 0,
        type: type,
        statementClosingDay: parseInt(statementClosingDay) || 1,
        creditLimit: parseFloat(creditLimit) || 0,
        paymentDueDay: parseInt(paymentDueDay) || 1,
      };

      if (account) {
        await api.put(`/accounts/${account.id}`, accountData, {
          headers: { Authorization: `Bearer ${token}` },
        });
      } else {
        await api.post("accounts", accountData, {
          headers: { Authorization: `Bearer ${token}` },
        });
      }
      onSuccess();
    } catch (error) {
      if (error.response?.data?.message) setError(error.response.data.message);
      else setError("An unexpected error occurred.");
    }
  };

  return (
    <div className="fixed inset-0 z-20 flex items-center justify-center bg-gray-900/40 p-4">
      <div className="w-full max-w-md rounded-lg bg-gray-50 p-6 text-gray-600 shadow-lg">
        <h2 className="mb-4 text-xl font-semibold">
          {account ? "Edit Account" : "New Account"}
        </h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <label htmlFor="accountName" className="block text-sm font-medium">
            Account Name
          </label>
          <input
            type="text"
            value={accountName}
            onChange={(e) => setAccountName(e.target.value)}
            className="w-full border rounded-lg px-3 py-2"
            required
          />
          <label htmlFor="type" className="block text-sm font-medium">
            Account Type
          </label>
          <select
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-slate-800 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
            disabled={account? true : false}
          >
            <option value="0">Debit Card</option>
            <option value="1">Credit Card</option>
          </select>
          <label htmlFor="balance" className="block text-sm font-medium">
            Balance
          </label>
          <input
            type="number"
            step="0.01"
            value={balance}
            onChange={(e) => setBalance(e.target.value)}
            className="w-full border rounded-lg px-3 py-2"
            required
          />
          <label
            htmlFor="statementClosingDay"
            className="block text-sm font-medium"
          >
            Statement Closing Date
          </label>
          <input
            type="number"
            value={statementClosingDay}
            onChange={(e) => setstatementClosingDay(e.target.value)}
            className="w-full border rounded-lg px-3 py-2"
          />
          {(type === "1" || account?.type === 1) && (
            <div className="space-y-4">
              <label
                htmlFor="creditLimit"
                className="block text-sm font-medium"
              >
                Credit Limit
              </label>
              <input
                type="number"
                step="0.01"
                value={creditLimit}
                onChange={(e) => setCreditLimit(e.target.value)}
                className="w-full border rounded-lg px-3 py-2"
              />
              <label
                htmlFor="paymentDueDay"
                className="block text-sm font-medium"
              >
                Payment Due Date
              </label>
              <input
                type="number"
                value={paymentDueDay}
                onChange={(e) => setPaymentDueDay(e.target.value)}
                className="w-full border rounded-lg px-3 py-2"
              />
            </div>
          )}

          {error && <p className="text-red-600 text-sm">{error}</p>}

          <div className="flex justify-end space-x-2">
            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 transition text-white px-4 py-2 rounded-lg"
            >
              Save
            </button>
            <button
              type="button"
              onClick={onClose}
              className="bg-gray-200 hover:bg-gray-300 transition px-4 py-2 rounded-lg"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AccountForm;
