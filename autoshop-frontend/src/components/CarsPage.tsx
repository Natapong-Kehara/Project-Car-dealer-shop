//CarPage.tsx

import React, { useState } from 'react';
import { useCart } from './CartContext';

type Car = { id: number; name: string; price: number; description: string; image: string };

const CARS: Car[] = [
    { id: 1, name: 'McLaren 750S', price: 32000000, description: 'Next-level supercar. Surpassing benchmarks.', image: 'https://images.unsplash.com/photo-1619767886558-efdc259cde1e?q=80&w=1600&auto=format&fit=crop' },
    { id: 2, name: 'McLaren Elva', price: 20000000, description: 'Roofless roadster created to deliver purity.', image: 'https://images.unsplash.com/photo-1606664693547-63c9d9530f45?q=80&w=1600&auto=format&fit=crop' },
    { id: 3, name: 'McLaren Senna', price: 34700000, description: 'Inspired by Senna. Limited track-focused hypercar.', image: 'https://images.unsplash.com/photo-1606664674807-83a2bb6a4215?q=80&w=1600&auto=format&fit=crop' },
];

const CarsPage: React.FC = () => {
    const { addItem } = useCart();
    const [confirm, setConfirm] = useState<Car | null>(null);

    const onChoose = (car: Car) => setConfirm(car);
    const confirmAdd = () => {
        if (!confirm) return;
        addItem({ id: confirm.id, name: confirm.name, price: confirm.price, image: confirm.image });
        setConfirm(null);
    };

    return (
        <>
            <h1 className="title">All Models</h1>
            <div className="grid">
                {CARS.map((car) => (
                    <div key={car.id} className="card">
                        <img src={car.image} alt={car.name} style={{ width: '100%', height: 220, objectFit: 'cover', borderRadius: 12, marginBottom: 12 }} />
                        <h3 style={{ color: '#fff', margin: '6px 0 4px' }}>{car.name}</h3>
                        <div style={{ color: '#9ca3af', fontSize: 14, marginBottom: 10 }}>Price: {car.price.toLocaleString()} Bath</div>
                        <div style={{ color: '#d1d5db', fontSize: 14, marginBottom: 12 }}>{car.description}</div>
                        <div style={{ display: 'flex', gap: 12 }}>
                            <button className="form button" style={{ background: '#111', color: '#e5e7eb' }} onClick={() => onChoose(car)}>เลือกเพื่อจอง</button>
                            <button className="form button" style={{ background: '#222', color: '#e5e7eb' }}>Specs</button>
                        </div>
                    </div>
                ))}
            </div>

            {confirm && (
                <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,.55)', display: 'grid', placeItems: 'center', zIndex: 50 }}>
                    <div className="card" style={{ width: 420 }}>
                        <h3 style={{ color: '#fff', marginBottom: 8 }}>ต้องการจอง?</h3>
                        <p style={{ color: '#d1d5db', marginBottom: 16 }}>{confirm.name} ราคา {confirm.price.toLocaleString()} Bath</p>
                        <div style={{ display: 'flex', gap: 12, justifyContent: 'flex-end' }}>
                            <button onClick={() => setConfirm(null)} style={{ background: '#374151', color: '#e5e7eb', border: 'none', borderRadius: 10, padding: '10px 14px', cursor: 'pointer' }}>ไม่</button>
                            <button onClick={confirmAdd} style={{ background: '#f97316', color: '#111', border: 'none', borderRadius: 10, padding: '10px 14px', fontWeight: 800, cursor: 'pointer' }}>ใช่, ใส่ตะกร้า</button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};

export default CarsPage;