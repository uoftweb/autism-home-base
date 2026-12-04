import React from 'react'

export default function Navbar() {
    return (
        <div style={{
            width: '100%',
            height: 'fit-content',
            padding: '5px 20px',
            marginBottom: '40px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            backgroundColor: 'var(--color-text-dark-green)',
            color: 'white'
        }}>
            <img src='navbar_logo.png' style={{
                width: '40px',
                height: 'auto'
            }} />
            <h3 style={{
                margin: 0,
                padding: 0
            }}>John Doe</h3>
        </div>
    )
}
