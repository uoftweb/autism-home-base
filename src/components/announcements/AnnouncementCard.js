export default function AnnouncementCard({ id, podId, date, title, body }) {
    return (
        <div id={id}>
            {/*pfp*/}
            <div>
                <div>
                    {/*username*/}
                    <p>{date}</p>
                </div>
                <div>
                    <p>{title}</p>
                    <p>{body}</p>
                </div>
                {/*attachments*/}
            </div>
        </div>
    );
}