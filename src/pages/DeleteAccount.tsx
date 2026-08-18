import { useEffect } from "react";


export default function DeleteAccount() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div
      style={{
        fontFamily: "sans-serif",
        maxWidth: "800px",
        margin: "40px auto",
        lineHeight: 1.6,
        padding: "0 16px",
      }}
    >
      <h1>Delete Account — Vousvous</h1>

      <p>
        If you would like to delete your Vousvous account and all related data,
        please email us using the information below.
      </p>

      <h2>How to request deletion</h2>
      <p>Send an email to:</p>
      <p>
        <strong>rocky@vrozart.com</strong>
      </p>

      <p>Use subject line:</p>
      <p>
        <code>Delete my Vousvous account</code>
      </p>

      <p>Include the following:</p>
      <ul>
        <li>Your registered phone number (with country code)</li>
        <li>Email ID (if any)</li>
        <li>Reason for deletion (optional)</li>
      </ul>

      <h2>What data will be deleted</h2>
      <ul>
        <li>Profile details (name, phone, profile photo)</li>
        <li>AI generated images</li>
        <li>Usage analytics and device data</li>
      </ul>

      <p>
        We process deletion requests within 7 business days. Backup logs may
        retain data up to 90 days before permanent removal.
      </p>

      <p>
        For more assistance, contact: <strong>rocky@vrozart.com</strong>
      </p>
    </div>
  );
}