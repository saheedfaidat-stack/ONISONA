import { useState } from 'react';

export default function ArtisanCard({ artisan, onClick }) {
    const [isHovered, setIsHovered] = useState(false);

    return (
        <div 
            onClick={onClick} 
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            style={{ 
                cursor: 'pointer', 
                border: '1px solid #eee',
                borderRadius: 12, 
                overflow: 'hidden', 
                transition: 'transform 0.2s, boxShadow 0.2s',
                transform: isHovered ? 'scale(1.05)' : 'none',
                boxShadow: isHovered ? '0 4px 8px rgba(0,0,0,0.1)' : 'none'
            }}
        >
            <div style={{ background: '#1E4035', padding: '1rem' }}>
                <span style={{ color: 'white', fontWeight: 700 }}>
                    {artisan.full_name.split(' ').map(n => n[0]).join('').toUpperCase()}
                </span>
            </div>
            <div style={{ padding: '1rem' }}>
                <h3>{artisan.full_name}</h3>
                <p>{artisan.trade} · {artisan.location}</p>
                <p>⭐ {artisan.avg_rating} ({artisan.total_reviews} reviews)</p>
                {artisan.is_verified && <span style={{ color: 'green', fontWeight: 'bold' }}>✓ Verified</span>}
            </div>
        </div>
    );
}