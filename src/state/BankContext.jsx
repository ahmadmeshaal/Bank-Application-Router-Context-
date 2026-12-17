import { createContext, useContext, useEffect, useState } from 'react';

const BankContext = createContext(null);
const exampleAccounts = [
  { id: 1, customerName: 'Israa Othman', accountNumber: '123456', accountType: 'Savings' },
  { id: 2, customerName: 'Ahmad Zahran', accountNumber: '987654', accountType: 'Student account' },
  { id: 3, customerName: 'Lina Saleh', accountNumber: '554433', accountType: 'Current' },
];

export function BankProvider({ children }) {
  const [accounts, setAccounts] = useState(() => JSON.parse(localStorage.getItem('bank-accounts') || 'null') || exampleAccounts);
  useEffect(() => localStorage.setItem('bank-accounts', JSON.stringify(accounts)), [accounts]);
  function addAccount(account) { setAccounts((old) => [...old, { ...account, id: Date.now() }]); }
  function deleteAccount(id) { setAccounts((old) => old.filter((account) => account.id !== id)); }
  return <BankContext.Provider value={{ accounts, addAccount, deleteAccount }}>{children}</BankContext.Provider>;
}

export function useBank() {
  const context = useContext(BankContext);
  if (!context) throw new Error('useBank must be used inside BankProvider');
  return context;
}
