"use client";

import React, { useState } from "react";
import {
    ChevronLeft, ChevronRight
} from "lucide-react"

const DAYS = [
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
    "Sunday",
];

export default function WeekDaysButtons({ day = 0, setDay, week = 0, setWeek, weekLabel }) {
    const [hoveredButton, setHoveredButton] = useState(null);

    const buttonStyle = {
        border: "none",
        backgroundColor: "transparent",
        color: "var(--color-text-light)",
        fontSize: "var(--text-h3)",
        padding: "8px 10px",
        borderRadius: "var(--radius)",
        cursor: "pointer",
        transition: "background-color 0.2s ease, color 0.2s ease",
    };

    const buttonHoverStyle = {
        backgroundColor: "rgba(255, 255, 255, 0.2)",
    };

    const dayButtonStyle = {
        ...buttonStyle,
        ...buttonHoverStyle,
        cursor: "default",
    };

    const arrowButtonStyle = {
        backgroundColor: "transparent",
        border: "none",
        color: "var(--color-text-light)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "8px",
        borderRadius: "var(--radius)",
        cursor: "pointer",
        transition: "background-color 0.2s ease, color 0.2s ease",
    };

    return (
        <div style={{
            width: "850px",
            height: "fit-content",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "14px",
            padding: "16px 20px 24px",
            backgroundColor: "#A3B18A",
            boxShadow: "0 6px 6px rgba(0, 0, 0, 0.25)",
            color: "var(--color-text-light)",
        }}>
            {weekLabel && (
                <div style={{
                    width: "100%",
                    textAlign: "center",
                    fontSize: "var(--text-small)",
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    opacity: 0.9,
                    paddingBottom: "10px",
                    borderBottom: "1px solid rgba(255, 255, 255, 0.25)",
                    userSelect: "none",
                }}>
                    {weekLabel}
                </div>
            )}
            <div style={{
                width: "100%",
                display: "flex",
                justifyContent: "space-around",
                alignItems: "center",
            }}>
                <button
                    aria-label="Previous week"
                    style={hoveredButton === "prev" ? { ...arrowButtonStyle, ...buttonHoverStyle } : arrowButtonStyle}
                    onClick={() => setWeek?.(week - 1)}
                    onMouseEnter={() => setHoveredButton("prev")}
                    onMouseLeave={() => setHoveredButton(null)}
                >
                    <ChevronLeft />
                </button>
                {DAYS.map((dayName, index) => {
                    const isActive = day === index;

                    return (
                        <React.Fragment key={dayName}>
                            <button
                                disabled={isActive}
                                aria-pressed={isActive}
                                style={
                                    isActive
                                        ? dayButtonStyle
                                        : hoveredButton === dayName
                                            ? { ...buttonStyle, ...buttonHoverStyle }
                                            : buttonStyle
                                }
                                onClick={() => {
                                    setDay?.(index);
                                    setHoveredButton(null);
                                }}
                                onMouseEnter={() => {
                                    if (!isActive) setHoveredButton(dayName);
                                }}
                                onMouseLeave={() => setHoveredButton(null)}
                            >
                                {dayName}
                            </button>
                            {index < DAYS.length - 1 && <h2 style={{
                                margin: 0,
                                cursor: "default",
                                userSelect: "none"
                            }}>
                                ·</h2>}
                        </React.Fragment>
                    );
                })}
                <button
                    aria-label="Next week"
                    style={hoveredButton === "next" ? { ...arrowButtonStyle, ...buttonHoverStyle } : arrowButtonStyle}
                    onClick={() => setWeek?.(week + 1)}
                    onMouseEnter={() => setHoveredButton("next")}
                    onMouseLeave={() => setHoveredButton(null)}
                >
                    <ChevronRight />
                </button>
            </div>
        </div>
    );
}
