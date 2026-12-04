import React from 'react'

export default function WeekGrid({ children }) {
    return (
        <div style={{
            width: "fit-content",
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            columnGap: "50px",
            rowGap: "25px"
        }}>
            {children}
        </div>
    )
}
