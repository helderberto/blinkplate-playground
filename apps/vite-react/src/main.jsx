import { createRoot } from 'react-dom/client';
import './styles.css';

const Home = () => <main><h1>Ship invoices in minutes</h1><p>Billing for small teams.</p><a className="btn">Get started</a></main>;
const Pricing = () => <main><h1>Pricing</h1><div className="grid"><div className="card"><b>Starter</b><div className="price">$9</div><a className="btn">Choose Starter</a></div><div className="card"><b>Team</b><div className="price">$29</div><a className="btn">Choose Team</a></div><div className="card"><b>Scale</b><div className="price">$79</div><a className="btn">Choose Scale</a></div></div></main>;
const Page = location.pathname === '/pricing' ? Pricing : Home;

createRoot(document.getElementById('root')).render(
  <>
    <nav><b>Northwind</b><a href="/pricing">Pricing</a><a href="/">Home</a></nav>
    <Page />
  </>,
);
