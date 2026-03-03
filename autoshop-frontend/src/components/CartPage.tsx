//CartPage.tsx

import React, { useState } from 'react';
import { useCart } from './CartContext';
import { useAuth } from './AuthContext';

const API_BASE = 'http://localhost:3000/resehistory';

const CartPage: React.FC = () => {
    const { items, removeItem, clear } = useCart();
    const { user } = useAuth();
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState<string>('');

    const total = items.reduce((sum, it) => sum + it.price, 0);

    const placeReservations = async () => {
        if (items.length === 0 || loading) return;
        setLoading(true);
        setMessage('');
        try {
            if (!user) throw new Error('กรุณาเข้าสู่ระบบก่อน');
            for (const it of items) {
                const res = await fetch(`${API_BASE}/resehistory`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        status: 'pending',
                        pickupAt: null,
                        returnAt: null,
                        totalPrice: it.price.toString(),
                        userId: user.id,
                        carId: it.id,
                    }),
                });
                if (!res.ok) throw new Error(await res.text());
            }
            clear();
            setMessage('บันทึกการจองเรียบร้อย');
        } catch (e) {
            setMessage((e as Error).message || 'จองไม่สำเร็จ');
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <div className="bag-title">Your bag</div>
            <div className="cart-layout">
                <div className="card-light">
                    {items.length === 0 ? (
                        <div className="empty-bag">Your bag is empty</div>
                    ) : (
                        items.map((it) => (
                            <div key={it.id} className="bag-row">
                                <img src={it.image} alt={it.name} style={{ width: 110, height: 74, objectFit: 'cover', borderRadius: 10 }} />
                                <div>
                                    <div style={{ fontWeight: 800 }}>{it.name}</div>
                                    <div style={{ color: '#4b5563' }}>{it.price.toLocaleString()} ฿</div>
                                </div>
                                <button className="remove" onClick={() => removeItem(it.id)}>ลบ</button>
                            </div>
                        ))
                    )}
                </div>
                <aside className="summary">
                    <div className="line"><span>Subtotal:</span><strong>{total.toLocaleString()} ฿</strong></div>
                    <button className="btn-wide btn-checkout" onClick={placeReservations} disabled={loading || items.length === 0}>{loading ? 'กำลังจอง...' : 'CHECKOUT NOW'}</button>
                    <div style={{ height: 10 }} />
                    <button className="btn-wide btn-shop">shop</button>
                    <div style={{ height: 10 }} />
                    <button className="btn-wide btn-paypal">PayPal</button>
                    <a className="continue-link" href="/">Continue shopping</a>
                    <div style={{ marginTop: 10, textAlign: 'right' }}>
                        <button onClick={clear} disabled={items.length === 0} style={{ background: 'transparent', border: 'none', color: '#6b7280', cursor: 'pointer' }}>Clear Cart</button>
                    </div>
                    {message && <div className="error" style={{ marginTop: 12 }}>{message}</div>}
                </aside>
            </div>
        </>
    );
};

export default CartPage;