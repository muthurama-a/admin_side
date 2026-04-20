"use client";

import { useState, useEffect } from 'react';
import { Mail, Search, Trash2, Eye, Filter, Download, MoreVertical } from 'lucide-react';
import styles from './Inquiries.module.css';

interface Inquiry {
  id: number;
  name: string;
  email: string;
  subject: string;
  message: string;
  date: string;
  status: 'New' | 'Read';
}

const mockInquiries: Inquiry[] = [
  {
    id: 1,
    name: "John Doe",
    email: "john@example.com",
    subject: "Bulk Order Inquiry",
    message: "I am interested in ordering 500kg of Premium White Shrimp for my restaurant chain.",
    date: "Oct 24, 2023",
    status: 'New'
  },
  {
    id: 2,
    name: "Sarah Smith",
    email: "sarah.s@globalfish.com",
    subject: "Partnership Opportunity",
    message: "We are looking for reliable suppliers in the South Asian region for our European distribution network.",
    date: "Oct 23, 2023",
    status: 'Read'
  },
  {
    id: 3,
    name: "Robert Brown",
    email: "rbrown@seafood.org",
    subject: "Certification Question",
    message: "Could you please provide details about your MSC and HACCP certifications?",
    date: "Oct 22, 2023",
    status: 'New'
  }
];

export default function InquiriesPage() {
  const [inquiries, setInquiries] = useState<Inquiry[]>(mockInquiries);
  const [loading, setLoading] = useState(false);

  return (
    <div className="container">
      <header className={styles.header}>
        <div>
          <h1 className={styles.title}>Contact Inquiries</h1>
          <p className={styles.subtitle}>Manage and respond to direct messages from your clients.</p>
        </div>
      </header>

      <div className={styles.tableCard}>
        <div className={styles.tableHeader}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <h3 className={styles.tableTitle}>Recent Messages</h3>
            <span className={styles.badgeCount}>{inquiries.length} Messages</span>
          </div>
          <div style={{ display: 'flex', gap: '8px' }}>
             <button className={styles.secondaryButton}>
                <Filter size={16} /> Filter
             </button>
             <button className={styles.secondaryButton}>
                <Download size={16} /> Export
             </button>
          </div>
        </div>

        <div className={styles.tableWrapper}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>SENDER</th>
                <th>MESSAGE</th>
                <th>DATE</th>
                <th>STATUS</th>
                <th style={{ textAlign: 'right' }}>ACTIONS</th>
              </tr>
            </thead>
            <tbody>
              {inquiries.map((inquiry) => (
                <tr key={inquiry.id}>
                  <td>
                    <div className={styles.senderCell}>
                      <div className={styles.avatar}>
                        {inquiry.name.charAt(0)}
                      </div>
                      <div>
                        <p className={styles.senderName}>{inquiry.name}</p>
                        <p className={styles.senderEmail}>{inquiry.email}</p>
                      </div>
                    </div>
                  </td>
                  <td>
                    <div>
                      <p className={styles.subjectText}>{inquiry.subject}</p>
                      <p className={styles.messagePreview}>{inquiry.message}</p>
                    </div>
                  </td>
                  <td>
                    <span className={styles.dateCell}>{inquiry.date}</span>
                  </td>
                  <td>
                    <span className={`${styles.statusBadge} ${inquiry.status === 'New' ? styles.statusNew : styles.statusRead}`}>
                      {inquiry.status}
                    </span>
                  </td>
                  <td>
                    <div className={styles.actionButtons}>
                      <button className={styles.viewBtn} title="View Details"><Eye size={16} /></button>
                      <button className={styles.deleteBtn} title="Delete"><Trash2 size={16} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
