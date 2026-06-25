'use client';

import { useState } from 'react';

export default function HomePage() {
  const [idea, setIdea] = useState('');

  return (
    <main
      style={{
        minHeight: '100vh',
        background: '#020617',
        color: 'white',
        fontFamily: 'Arial',
      }}
    >
      {/* HERO */}
      <section
        style={{
          padding: '120px 40px',
          textAlign: 'center',
          maxWidth: 1200,
          margin: '0 auto',
        }}
      >
        <h1
          style={{
            fontSize: 64,
            fontWeight: 700,
            marginBottom: 20,
          }}
        >
          KVRAT AI
        </h1>

        <p
          style={{
            fontSize: 24,
            color: '#94a3b8',
            marginBottom: 40,
          }}
        >
          Build Complete Projects Using Artificial Intelligence
        </p>

        <input
          value={idea}
          onChange={(e) => setIdea(e.target.value)}
          placeholder="ابني متجر كفرات ذكي"
          style={{
            width: '100%',
            maxWidth: 700,
            padding: 20,
            borderRadius: 15,
            border: 'none',
            fontSize: 18,
            color: '#000',
          }}
        />

        <br />

        <button
          style={{
            marginTop: 20,
            padding: '16px 35px',
            borderRadius: 14,
            border: 'none',
            cursor: 'pointer',
            fontSize: 18,
            fontWeight: 'bold',
          }}
        >
          Generate Project
        </button>
      </section>

      {/* FEATURES */}
      <section
        style={{
          maxWidth: 1200,
          margin: '0 auto',
          padding: 40,
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit,minmax(250px,1fr))',
          gap: 20,
        }}
      >
        {[
          'AI Project Builder',
          'Full Backend Generation',
          'Next.js Frontend',
          'Flutter Mobile App',
          'Admin Dashboard',
          'Auto API Creation',
        ].map((item) => (
          <div
            key={item}
            style={{
              background: '#111827',
              padding: 25,
              borderRadius: 15,
            }}
          >
            <h3>{item}</h3>
          </div>
        ))}
      </section>

      {/* HOW IT WORKS */}
      <section
        style={{
          maxWidth: 1200,
          margin: '0 auto',
          padding: 60,
        }}
      >
        <h2
          style={{
            fontSize: 42,
            marginBottom: 30,
          }}
        >
          How It Works
        </h2>

        <ol
          style={{
            fontSize: 20,
            lineHeight: 2,
          }}
        >
          <li>Describe your idea</li>
          <li>AI generates blueprint</li>
          <li>Backend is created</li>
          <li>Frontend is generated</li>
          <li>Deploy instantly</li>
        </ol>
      </section>

      {/* CTA */}
      <section
        style={{
          textAlign: 'center',
          padding: 100,
        }}
      >
        <h2
          style={{
            fontSize: 48,
            marginBottom: 20,
          }}
        >
          Start Building Today
        </h2>

        <p
          style={{
            color: '#94a3b8',
            marginBottom: 30,
          }}
        >
          Turn ideas into real products in minutes.
        </p>

        <button
          style={{
            padding: '18px 40px',
            borderRadius: 15,
            border: 'none',
            cursor: 'pointer',
            fontSize: 18,
            fontWeight: 'bold',
          }}
        >
          Launch KVRAT AI
        </button>
      </section>
    </main>
  );
}