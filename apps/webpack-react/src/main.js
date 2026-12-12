import { createElement as h } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';

const Nav = () =>
  h('nav', null, h('b', null, 'Northwind'), h('a', { href: '/pricing' }, 'Pricing'), h('a', { href: '/' }, 'Home'));
const Home = () =>
  h('main', null, h('h1', null, 'Ship invoices in minutes'), h('p', null, 'Billing for small teams.'), h('a', { className: 'btn' }, 'Get started'));
const Pricing = () =>
  h('main', null, h('h1', null, 'Pricing'), h('div', { className: 'grid' },
    h('div', { className: 'card' }, h('b', null, 'Starter'), h('div', { className: 'price' }, '$9'), h('a', { className: 'btn' }, 'Choose Starter')),
    h('div', { className: 'card' }, h('b', null, 'Team'), h('div', { className: 'price' }, '$29'), h('a', { className: 'btn' }, 'Choose Team')),
    h('div', { className: 'card' }, h('b', null, 'Scale'), h('div', { className: 'price' }, '$79'), h('a', { className: 'btn' }, 'Choose Scale'))));
const Page = location.pathname === '/pricing' ? Pricing : Home;

const root = document.createElement('div');
document.body.append(root);
createRoot(root).render(h('div', null, h(Nav), h(Page)));
