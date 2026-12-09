
import "./announcements.css";

function toDate(date) {
    return new Date(date + "T00:00:00").toLocaleDateString("en-US", {
        weekday: "long",
        month: "long",
        day: "numeric",
        year: "numeric",
    });
}

export default function AnnouncementCard({ id, podId, date, title, body }) {
    return (
        <div id={id} className="announcement-card">
            {/* pfp */}
            <div className="announcement-content">
                <div className="announcement-header">
                    {/* username */}
                    <p className="announcement-username">Username</p>
                    <p className="announcement-date">{toDate(date)}</p>
                </div>

                <div className="announcement-body">
                    <p>{title}</p>
                    <p>{body}</p>
                </div>

                {/* attachments */}
                <div className="announcement-attachments">
                </div>
            </div>
        </div>
    );
}
