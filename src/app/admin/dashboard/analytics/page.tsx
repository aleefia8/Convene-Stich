'use client';

import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend,
    PointElement,
    LineElement,
    ArcElement
} from 'chart.js';
import { Bar, Line, Pie } from 'react-chartjs-2';
import styles from '../page.module.css';

ChartJS.register(
    CategoryScale,
    LinearScale,
    BarElement,
    PointElement,
    LineElement,
    ArcElement,
    Title,
    Tooltip,
    Legend
);

export default function AnalyticsAdminPage() {
    const barData = {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
        datasets: [
            {
                label: 'New Attendees',
                data: [420, 580, 490, 820, 950, 1100],
                backgroundColor: 'rgba(245, 196, 81, 0.7)',
                borderRadius: 8,
            }
        ],
    };

    const lineData = {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
        datasets: [
            {
                label: 'Revenue (USD)',
                data: [12000, 19000, 15000, 22000, 31000, 45000],
                borderColor: '#f5c451',
                backgroundColor: 'rgba(245, 196, 81, 0.1)',
                fill: true,
                tension: 0.4,
            }
        ],
    };

    const chartOptions = {
        responsive: true,
        plugins: {
            legend: {
                display: false,
            },
        },
        scales: {
            y: {
                grid: {
                    color: 'rgba(255, 255, 255, 0.05)',
                },
                ticks: {
                    color: 'rgba(255, 255, 255, 0.5)',
                }
            },
            x: {
                grid: {
                    display: false,
                },
                ticks: {
                    color: 'rgba(255, 255, 255, 0.5)',
                }
            }
        }
    };

    return (
        <div className={styles.analyticsGrid}>
            <div className={styles.card}>
                <div className={styles.sectionHeader}>
                    <h3>Registration Growth</h3>
                </div>
                <div style={{ padding: '2rem' }}>
                    <Bar data={barData} options={chartOptions} />
                </div>
            </div>

            <div className={styles.card}>
                <div className={styles.sectionHeader}>
                    <h3>Financial Performance</h3>
                </div>
                <div style={{ padding: '2rem' }}>
                    <Line data={lineData} options={chartOptions} />
                </div>
            </div>

            <div className={styles.card}>
                <div className={styles.sectionHeader}>
                    <h3>Engagement Snapshot</h3>
                </div>
                <div className={styles.overviewSection}>
                    <div className={styles.activityList}>
                        <div className={styles.activityItem}>
                            <div className={styles.activityText}>Average Session Time</div>
                            <div className={styles.itemValue}>14m 22s</div>
                        </div>
                        <div className={styles.activityItem}>
                            <div className={styles.activityText}>Event Conversion Rate</div>
                            <div className={styles.itemValue}>6.8%</div>
                        </div>
                        <div className={styles.activityItem}>
                            <div className={styles.activityText}>Returning Members</div>
                            <div className={styles.itemValue}>72%</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
