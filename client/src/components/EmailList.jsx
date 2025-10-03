// src/components/EmailList.jsx
import { useEffect, useState } from "react";
import API from "../api/api";

export default function EmailList() {
  const [emails, setEmails] = useState([]);

  const fetchEmails = async () => {
    try {
      const res = await API.get("/email"); // optional endpoint for sent emails
      setEmails(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchEmails();
  }, []);

  return (
    <div className="mt-6">
      <h2 className="text-xl font-bold mb-2">Sent Emails</h2>
      {emails.length === 0 ? (
        <p>No emails sent yet</p>
      ) : (
        <ul className="space-y-2">
          {emails.map((e) => (
            <li key={e._id} className="p-2 border rounded">
              <p><strong>To:</strong> {e.to}</p>
              <p><strong>Subject:</strong> {e.subject}</p>
              <p>{e.body}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
