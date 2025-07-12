import React, { useEffect } from 'react';

export default function VerPropostaCompany() {
  useEffect(() => {
    console.log("ESTOU EM VerPropostaCompany.jsx");
  }, []);

  return (
    <div style={{ padding: "2rem" }}>
      <h1 style={{ color: "red" }}>TESTE - ESTA É A VER PROPOSTA</h1>
    </div>
  );
}
