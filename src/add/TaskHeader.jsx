import React from 'react'
import x from '../circle.svg'

export default function TaskHeader({ onClose,title }) {
    return (
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <button onClick={onClose}><img src={ x } alt='閉じる' /></button>
            <h2>{title}</h2>
            <div style={{ width: '40px' }}></div>
        </div> 
    );
}
