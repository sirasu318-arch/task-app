import React from 'react'

export default function SaveButton({onSave,label}) {
    return (
        <div>
            <button
                onClick={onSave}
                style={{
                width: '100%',
                padding: '8px',
                borderRadius: '9999px',
                border: 'none',
                backgroundColor: '#6366f1',
                color: '#fff',
                fontSize: '16px',
                fontWeight: 'bold',
                cursor: 'pointer',
                marginTop: '20px'
                }}
            >
                <h2
                    style={{
                        fontSize:'16px'
                    }}
                >
                    {label}
                </h2>
            </button>
        </div>
    );
}
