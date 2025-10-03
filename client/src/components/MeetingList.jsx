// src/components/MeetingList.jsx
import { useEffect, useState } from "react";
import API from "../api/api";

export default function MeetingList() {
  const [meetings, setMeetings] = useState([]);

  const fetchMeetings = async () => {
    try {
      const res = await API.get("/meetings");
      setMeetings(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchMeetings();
  }, []);

  return (
    <div className="mt-6">
      <h2 className="text-xl font-bold mb-2">Meetings</h2>
      {meetings.length === 0 ? (
        <p>No meetings scheduled</p>
      ) : (
        <ul className="space-y-2">
          {meetings.map((m) => (
            <li key={m._id} className="p-2 border rounded flex justify-between">
              <span>{m.title}</span>
              <span>{new Date(m.datetime).toLocaleString()}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
