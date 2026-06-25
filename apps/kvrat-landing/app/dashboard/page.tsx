'use client';

import { useState } from 'react';

const API = 'http://localhost:4000';

export default function DashboardPage() {
  const [idea, setIdea] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  async function runBrain() {
    if (!idea.trim()) return;

    setLoading(true);

    try {
        const res = await fetch(`${API}/ai/chat`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            message: idea,
          }),
        });
      
        const data = await res.json();
      
        console.log(data);
      
        setResult(data);
      } catch (err: any) {
        console.error(err);
      
        setResult({
          error: err?.message || 'Backend not reachable',
        });
      }

    setLoading(false);
  }

  const bp = result?.blueprint;

  return (
    <main
      style={{
        padding: 40,
        background: '#0f172a',
        minHeight: '100vh',
        color: 'white',
      }}
    >
      <h1
        style={{
          fontSize: 42,
          marginBottom: 10,
        }}
      >
        🧠 KVRAT AI
      </h1>

      <p
        style={{
          color: '#94a3b8',
          marginBottom: 30,
        }}
      >
        Build Full Projects Using AI
      </p>

      <textarea
        value={idea}
        onChange={(e) => setIdea(e.target.value)}
        placeholder="ابني متجر كفرات"
        style={{
          width: '100%',
          height: 150,
          padding: 20,
          borderRadius: 12,
          border: 'none',
          color: 'black',
          fontSize: 16,
        }}
      />

      <button
        onClick={runBrain}
        disabled={loading}
        style={{
          marginTop: 15,
          padding: '14px 28px',
          borderRadius: 12,
          border: 'none',
          cursor: 'pointer',
          fontSize: 16,
        }}
      >
        {loading ? 'Thinking...' : 'Generate Blueprint'}
      </button>

      {bp && (
        <>
          <div
            style={{
              marginTop: 40,
              background: '#1e293b',
              padding: 25,
              borderRadius: 15,
            }}
          >
            <h2>📌 Project Type</h2>
            <p>{bp.type}</p>
          </div>

          <div
            style={{
              marginTop: 20,
              background: '#1e293b',
              padding: 25,
              borderRadius: 15,
            }}
          >
            <h2>📦 Modules</h2>

            <ul>
              {bp.modules?.map((item: string) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div
            style={{
              marginTop: 20,
              background: '#1e293b',
              padding: 25,
              borderRadius: 15,
            }}
          >
            <h2>🗄 Database</h2>

            <ul>
              {bp.database?.map((item: string) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div
            style={{
              marginTop: 20,
              background: '#1e293b',
              padding: 25,
              borderRadius: 15,
            }}
          >
            <h2>🌐 API</h2>

            <ul>
              {bp.api?.map((item: string) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div
            style={{
              marginTop: 20,
              background: '#1e293b',
              padding: 25,
              borderRadius: 15,
            }}
          >
            <h2>🚀 Roadmap</h2>

            <ol>
              {bp.roadmap?.map((item: string) => (
                <li key={item}>{item}</li>
              ))}
            </ol>
          </div>
        </>
      )}

      {result?.error && (
        <div
          style={{
            marginTop: 20,
            color: '#ff6b6b',
            background: '#2a0f0f',
            padding: 15,
            borderRadius: 10,
          }}
        >
          <pre>
            {JSON.stringify(result.error, null, 2)}
          </pre>
        </div>
      )}
    </main>
  );
}