import React from 'react';

export default function ReportTab({ formData, onBack }) {
  const colorMap = { what: '#2563eb', why: '#dc2626', where: '#059669', when: '#d97706', who: '#7c3aed', how: '#0891b2', howmuch: '#be185d' };
  const iconMap = { what: '❓', why: '🎯', where: '📍', when: '📅', who: '👥', how: '⚙️', howmuch: '💰' };
  const titleMap = { what: 'What — O quê?', why: 'Why — Por quê?', where: 'Where — Onde?', when: 'When — Quando?', who: 'Who — Quem?', how: 'How — Como?', howmuch: 'How Much — Quanto?' };

  const typeLabels = { web: 'Aplicação Web', mobile: 'Aplicativo Mobile', desktop: 'Sistema Desktop', api: 'API / Backend', database: 'Banco de Dados', integration: 'Integração de Sistemas', migration: 'Migração de Sistema', other: 'Outro' };
  const priorityLabels = { alta: '🔴 Alta', media: '🟡 Média', baixa: '🟢 Baixa' };

  return (
    <div className="tab-content">
      <div className="report">
        <div className="report-header">
          <h2>📋 Relatório 5W2H</h2>
          <h3 style={{ color: 'var(--text)', marginTop: '0.5rem' }}>{formData.name || 'Projeto Sem Nome'}</h3>
          <div className="report-meta">
            <span>📱 {typeLabels[formData.type] || 'Não especificado'}</span>
            <span>{priorityLabels[formData.priority] || 'Não definida'}</span>
            <span>📅 {new Date().toLocaleDateString('pt-BR')}</span>
          </div>
        </div>

        {Object.keys(titleMap).map((key) => {
          const value = formData[key]?.trim();
          const isEmpty = !value;
          return (
            <div key={key} className={`report-section ${isEmpty ? 'empty' : ''}`} style={{ '--section-color': colorMap[key] }}>
              <h4>{iconMap[key]} {titleMap[key]}</h4>
              <p>{isEmpty ? 'Não preenchido' : value}</p>
            </div>
          );
        })}
      </div>

      <div className="btn-group">
        <button className="btn btn-primary" onClick={() => window.print()}>🖨️ Imprimir / PDF</button>
        <button className="btn btn-secondary" onClick={onBack}>✏️ Voltar ao Editor</button>
      </div>
    </div>
  );
}