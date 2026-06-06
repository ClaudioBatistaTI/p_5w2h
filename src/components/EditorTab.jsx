import React from 'react';

export default function EditorTab({ 
  formData, 
  setFormData, 
  progress, 
  onSave, 
  onGenerateReport, 
  onExport, 
  onClear 
}) {
  
  const fields = [
    { id: 'what', title: 'What — O quê?', subtitle: 'O que será desenvolvido?', icon: '❓', hint: '💡 Dica: Seja específico. Defina escopo, funcionalidades principais e entregáveis.', theme: 'card-what', placeholder: 'Descreva o sistema ou funcionalidade a ser desenvolvida...\nEx: Desenvolver um sistema web para controle de estoque com gestão de produtos.' },
    { id: 'why', title: 'Why — Por quê?', subtitle: 'Qual a justificativa?', icon: '🎯', hint: '💡 Dica: Conecte a necessidade de negócio aos benefícios técnicos.', theme: 'card-why', placeholder: 'Explique a motivação e os benefícios esperados...\nEx: O controle atual é feito em planilhas, gerando erros manuais.' },
    { id: 'where', title: 'Where — Onde?', subtitle: 'Ambiente de execução', icon: '📍', hint: '💡 Dica: Especifique infraestrutura, servidores, cloud e ambientes.', theme: 'card-where', placeholder: 'Defina o ambiente e local de implementação...\nEx: Ambiente cloud AWS (us-east-1), acessível via web browsers.' },
    { id: 'when', title: 'When — Quando?', subtitle: 'Cronograma e prazos', icon: '📅', hint: '💡 Dica: Use datas específicas e defina marcos intermediários.', theme: 'card-when', placeholder: 'Estabeleça prazos e marcos do projeto...\nEx:\n• Fase 1 (MVP): 01/07 a 30/08\n• Go-live: 15/11' },
    { id: 'who', title: 'Who — Quem?', subtitle: 'Equipe e responsáveis', icon: '👥', hint: '💡 Dica: Defina papéis claros (Scrum Master, PO, Dev, QA, etc.).', theme: 'card-who', placeholder: 'Liste os envolvidos e suas responsabilidades...\nEx:\n• Product Owner: Maria Silva\n• Tech Lead: João Santos' },
    { id: 'how', title: 'How — Como?', subtitle: 'Metodologia e tecnologias', icon: '⚙️', hint: '💡 Dica: Detalhe stack tecnológico, padrões de arquitetura e processos.', theme: 'card-how', placeholder: 'Descreva a abordagem técnica e metodológica...\nEx:\n• Frontend: React + TypeScript\n• Backend: Node.js + Express' },
    { id: 'howmuch', title: 'How Much — Quanto?', subtitle: 'Orçamento e custos', icon: '💰', hint: '💡 Dica: Inclua custos de desenvolvimento, infraestrutura e licenças.', theme: 'card-howmuch', placeholder: 'Estime os custos e recursos necessários...\nEx:\n• Desenvolvimento: R$ 80.000\n• Infraestrutura Cloud: R$ 500/mês' },
  ];

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="tab-content">
      <div className="project-info">
        <h3>📋 Informações do Projeto</h3>
        <div className="form-row">
          <div className="form-group">
            <label>Nome do Projeto/Sistema</label>
            <input 
              type="text" 
              value={formData.name} 
              onChange={(e) => handleInputChange('name', e.target.value)} 
              placeholder="Ex: Sistema de Gestão de Estoque" 
            />
          </div>
          <div className="form-group">
            <label>Tipo de Projeto</label>
            <select value={formData.type} onChange={(e) => handleInputChange('type', e.target.value)}>
              <option value="">Selecione...</option>
              <option value="web">Aplicação Web</option>
              <option value="mobile">Aplicativo Mobile</option>
              <option value="desktop">Sistema Desktop</option>
              <option value="api">API / Backend</option>
              <option value="database">Banco de Dados</option>
              <option value="integration">Integração de Sistemas</option>
              <option value="migration">Migração de Sistema</option>
              <option value="other">Outro</option>
            </select>
          </div>
          <div className="form-group">
            <label>Prioridade</label>
            <select value={formData.priority} onChange={(e) => handleInputChange('priority', e.target.value)}>
              <option value="alta">🔴 Alta</option>
              <option value="media">🟡 Média</option>
              <option value="baixa">🟢 Baixa</option>
            </select>
          </div>
        </div>
      </div>

      <div className="progress-container">
        <div className="progress-header">
          <span><strong>Progresso de Preenchimento</strong></span>
          <span>{progress}%</span>
        </div>
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: `${progress}%` }}></div>
        </div>
        <div className="progress-labels">
          <span>Início</span>
          <span>Metade</span>
          <span>Completo</span>
        </div>
      </div>

      <div className="cards-grid">
        {fields.map((f) => (
          <div key={f.id} className={`card ${f.theme}`}>
            <div className="card-header">
              <div className="card-icon">{f.icon}</div>
              <div>
                <div className="card-title">{f.title}</div>
                <div className="card-subtitle">{f.subtitle}</div>
              </div>
            </div>
            <textarea 
              value={formData[f.id]} 
              onChange={(e) => handleInputChange(f.id, e.target.value)} 
              placeholder={f.placeholder}
            />
            <div className="card-hint">{f.hint}</div>
          </div>
        ))}
      </div>

      <div className="btn-group">
        <button className="btn btn-primary" onClick={onSave}>💾 Salvar Projeto</button>
        <button className="btn btn-success" onClick={onGenerateReport}>📄 Gerar Relatório</button>
        <button className="btn btn-warning" onClick={onExport}>📤 Exportar JSON</button>
        <button className="btn btn-secondary" onClick={onClear}>🗑️ Limpar Tudo</button>
      </div>
    </div>
  );
}