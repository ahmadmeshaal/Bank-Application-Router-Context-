import { Link, NavLink, Route, Routes } from 'react-router-dom';
import { useBank } from './state/BankContext.jsx';

function Header() { return <header><Link className="brand" to="/">Simple Bank</Link><nav><NavLink to="/">Home</NavLink><NavLink to="/add">Add Account</NavLink><NavLink to="/about">About</NavLink></nav></header>; }
function Home() {
  const { accounts, deleteAccount } = useBank();
  return <main><h1>Bank accounts</h1><p>We have {accounts.length} accounts.</p><div className="grid">{accounts.map((a) => <article className="card" key={a.id}><small>{a.accountType}</small><h2>{a.customerName}</h2><p>Account: {a.accountNumber}</p><button onClick={() => deleteAccount(a.id)}>Delete</button></article>)}</div></main>;
}
function AddAccount() {
  const { addAccount } = useBank();
  function submit(event) { event.preventDefault(); const form = new FormData(event.currentTarget); addAccount({ customerName: form.get('customerName'), accountNumber: form.get('accountNumber'), accountType: form.get('accountType') }); event.currentTarget.reset(); }
  return <main><h1>Add account</h1><form className="form" onSubmit={submit}><label>Customer name<input name="customerName" required /></label><label>Account number<input name="accountNumber" required /></label><label>Account type<select name="accountType"><option>Savings</option><option>Student account</option><option>Current</option></select></label><button>Add account</button></form></main>;
}
function About() { return <main><h1>About Simple Bank</h1><p>This small learning app keeps account data in React Context so the pages can share it without passing props through every component.</p></main>; }
export default function App() { return <><Header /><Routes><Route path="/" element={<Home />} /><Route path="/add" element={<AddAccount />} /><Route path="/about" element={<About />} /><Route path="*" element={<main><h1>Page not found</h1><Link to="/">Go home</Link></main>} /></Routes><footer>Beginner React Router and Context practice</footer></>; }
