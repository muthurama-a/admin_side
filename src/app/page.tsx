"use client";

import Link from 'next/link';
import { 
  TrendingUp, 
  MessageSquare, 
  Globe, 
  Layers,
  FileDown,
  Plus
} from 'lucide-react';
import styles from './Dashboard.module.css';

const stats = [
  { label: 'Total Products', value: '124', change: '+12%', sub: 'ACTIVE INVENTORY ITEMS', icon: Layers, color: 'var(--primary)' },
  { label: 'Total Inquiries', value: '842', change: '+5%', sub: 'INBOUND REQUESTS THIS WEEK', icon: MessageSquare, color: 'var(--accent-blue)' },
  { label: 'Countries Served', value: '42', change: '', sub: 'GLOBAL EXPORT NETWORK', icon: Globe, color: 'var(--accent-green)' },
  { label: 'Active Categories', value: '8', change: '', sub: 'CURRENT MARKET SEGMENTS', icon: Layers, color: 'var(--accent-orange)' },
];

const recentRequests = [
  { id: 1, name: 'Global Seafoods Inc.', product: 'Fresh Salmon', quantity: '50', status: 'Pending', initial: 'GS' },
  { id: 2, name: 'Oceanic Logistics Ltd', product: 'Tiger Prawns', quantity: '120', status: 'Shipped', initial: 'OL' },
  { id: 3, name: 'Asia Pacific Traders', product: 'Squid Rings', quantity: '85', status: 'Delivered', initial: 'AP' },
  { id: 4, name: 'Emirates Food Group', product: 'Pomfret', quantity: '40', status: 'Pending', initial: 'EF' },
];

export default function Dashboard() {
  return (
    <div className="container">
      <header className={styles.header}>
        <div>
          <p className={styles.subtitle}>ENTERPRISE MANAGEMENT</p>
          <h1 className={styles.title}>Dashboard</h1>
        </div>
        <div className={styles.actions}>
          <Link href="/products" className={styles.primaryButton}>
            <Plus size={18} />
            <span>New Product</span>
          </Link>
        </div>
      </header>

      <div className={styles.statsGrid}>
        {stats.map((stat) => (
          <div key={stat.label} className="card">
            <div className={styles.statCard}>
              <div className={styles.statHeader}>
                <div className={styles.statIcon} style={{ color: stat.color, background: `${stat.color}15` }}>
                  <stat.icon size={24} />
                </div>
                {stat.change && (
                  <span className={styles.statChange}>{stat.change}</span>
                )}
              </div>
              <div className={styles.statBody}>
                <p className={styles.statLabel}>{stat.label}</p>
                <h2 className={styles.statValue}>{stat.value}</h2>
                <p className={styles.statSub}>{stat.sub}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className={styles.contentGrid}>
        <div className="card" style={{ flex: 2 }}>
          <div className={styles.tableCard}>
            <div className={styles.tableHeader}>
              <div>
                <h3 className={styles.tableTitle}>Recent Quote Requests</h3>
                <p className={styles.tableSubtitle}>Overview of the latest 4 inbound logistics requests.</p>
              </div>
              <Link href="/quotes" className={styles.viewAll}>
                View All Requests
              </Link>
            </div>
            
            <div className={styles.tableWrapper}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>NAME</th>
                    <th>PRODUCT</th>
                    <th>QUANTITY (MT)</th>
                    <th>STATUS</th>
                  </tr>
                </thead>
                <tbody>
                  {recentRequests.map((req) => (
                    <tr key={req.id}>
                      <td>
                        <div className={styles.clientCell}>
                          <div className={styles.clientInitial}>{req.initial}</div>
                          <span>{req.name}</span>
                        </div>
                      </td>
                      <td>{req.product}</td>
                      <td>{req.quantity}</td>
                      <td>
                        <span className={`badge badge-${req.status.toLowerCase()}`}>
                          {req.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
