'use client';

import { useState } from 'react';

export default function DashboardPage() {

  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  const generate = async () => {
    setLoading(true);
    setResult(null);

    try {
      const res = await fetch('http://localhost:4000/ai/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          input: input || 'ابني مصنع كفرات',
        }),
      });

      const data = await res.json();
      setResult(data);

    } catch (err) {
      console.error(err);
      setResult({ error: 'Failed to connect API' });
    }

    setLoading(false);
  };

  return (
    <div style={{ padding: 20 }}>

      <h1>🧠 KVRAT AI Dashboard</h1>

      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="اكتب فكرتك هنا..."
        style={{
          padding: 10,
          width: 300,
          marginTop: 20,
          marginBottom: 10,
        }}
      />

      <br />

      <button
        onClick={generate}
        disabled={loading}
        style={{
          padding: 10,
          cursor: 'pointer',
        }}
      >
        {loading ? '⏳ جاري التوليد...' : '🚀 إنشاء مخطط'}
      </button>

      <hr style={{ marginTop: 20 }} />

      {result && (
        <pre style={{
          background: '#111',
          color: '#0f0',
          padding: 15,
          marginTop: 20,
          overflow: 'auto'
        }}>
          {JSON.stringify(result, null, 2)}
        </pre>
      )}

    </div>
  );
}