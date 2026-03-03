//HistoryPage.tsx

import React, { useEffect, useMemo, useState } from 'react';
import { useAuth } from './AuthContext';

const API_BASE = 'http://localhost:3000/resehistory';

type Row = {
    id: number;
    status: string;
    pickupAt: string | null;
    returnAt: string | null;
    totalPrice: string | null;
    userId: number;
    carId: number;
    createdAt: string;
};

const HistoryPage: React.FC = () => {
    const { user } = useAuth();
    const [rows, setRows] = useState<Row[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!user) return;
        (async () => {
            setLoading(true);
            try {
                const res = await fetch(`${API_BASE}/resehistory?userId=${user.id}`);
                const data = await res.json();
                setRows(data);
            } finally {
                setLoading(false);
            }
        })();
    }, [user]);

    if (!user) return <div className="grid"><div className="card">ยังไม่ได้ล็อกอิน</div></div>;

    const rowsView = useMemo(() => rows.map((r) => ({
        id: r.id,
        car: `#${r.carId}`,
        status: r.status,
        period: `${r.pickupAt ? new Date(r.pickupAt).toLocaleString() : '-'} → ${r.returnAt ? new Date(r.returnAt).toLocaleString() : '-'}`,
        price: r.totalPrice ? Number(r.totalPrice).toLocaleString() + ' ฿' : '-',
        created: new Date(r.createdAt).toLocaleString(),
    })), [rows]);

    return (
        <>
            <div className="bag-title">Reservation history</div>
            <div className="cart-layout">
                <div className="card-light">
                    {loading ? (
                        <div className="empty-bag">กำลังโหลด...</div>
                    ) : rows.length === 0 ? (
                        <div className="empty-bag">ยังไม่ได้จอง</div>
                    ) : (
                        <div className="table-wrap">
                            <table className="table">
                                <thead>
                                    <tr>
                                        <th>Order</th>
                                        <th>Car</th>
                                        <th>Status</th>
                                        <th>Pickup → Return</th>
                                        <th>Price</th>
                                        <th>Created</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {rowsView.map((v) => (
                                        <tr key={v.id}>
                                            <td className="mono">#{v.id}</td>
                                            <td>{v.car}</td>
                                            <td><span className={`badge ${v.status}`}>{v.status}</span></td>
                                            <td>{v.period}</td>
                                            <td className="mono">{v.price}</td>
                                            <td className="mono">{v.created}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>
                <aside className="summary">
                    <div className="line"><span>จำนวนที่จอง</span><strong>{rows.length}</strong></div>
                    <a className="continue-link" href="/">Continue shopping</a>
                </aside>
            </div>
        </>
    );
};

export default HistoryPage;