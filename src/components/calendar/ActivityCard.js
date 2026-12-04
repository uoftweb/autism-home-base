"use client";

import React, { useState } from "react";

export default function ActivityCard({ activityName, startTime, endTime, location, podId }) {
    const [isHovered, setIsHovered] = useState(false);

    return (
        <div
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            style={{
                width: "250px",
                height: "auto",
                borderRadius: "25px",
                backgroundColor: "var(--color-surface)",
                boxShadow: isHovered
                    ? "0px 14px 28px rgba(0, 0, 0, 0.22)"
                    : "0px 6px 18px rgba(0, 0, 0, 0.25)",
                transform: isHovered ? "translateY(-6px)" : "translateY(0)",
                transition: "transform 0.25s ease, box-shadow 0.25s ease",
                cursor: "pointer",
                overflow: "hidden"
            }}
        >
            <div style={{
                width: "100%",
                height: "fit-content",
                position: "relative",
                overflow: "hidden"
            }}>
                <div style={{
                    width: "100%",
                    height: "100%",
                    position: "absolute",
                    top: 0,
                    left: 0,
                    zIndex: 1,
                    backgroundColor: "#588157",
                    opacity: isHovered ? 0.2 : 0.4,
                    transition: "opacity 0.25s ease",
                    pointerEvents: "none"
                }}></div>
                <img
                    src="/sample.jpg"
                    alt={activityName || "Sample activity"}
                    style={{
                        width: "100%",
                        height: "50%",
                        objectFit: "cover",
                        display: "block",
                        transform: isHovered ? "scale(1.05)" : "scale(1)",
                        transition: "transform 0.35s ease"
                    }}
                />
            </div>
            <div style={{
                padding: "10px 0 20px 20px",
            }}>
                <h3 style={{
                    margin: 0,
                    color: isHovered
                        ? "var(--color-text-dark-green)"
                        : "var(--color-text-light-green)",
                    transition: "color 0.2s ease"
                }}>{activityName}</h3>
                <p style={{
                    marginTop: "5px",
                    marginBottom: "5px",
                    color: "var(--color-text-dark-green)",
                    fontSize: "var(--text-small)"
                }}>{`${location}, ${startTime} - ${endTime}`}</p>
                <p style={{
                    marginTop: "5px",
                    marginBottom: "5px",
                    color: "var(--color-text-dark-green)",
                    fontSize: "var(--text-small)"
                }}>{`${podId}`}</p>
            </div>
        </div>
    )
}
