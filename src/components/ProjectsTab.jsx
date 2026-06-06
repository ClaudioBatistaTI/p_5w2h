import React from 'react';

export default function ProjectsTab({ projects, onLoad, onDelete, onView }) {
  const highPriorityCount = projects.filter(p => p.priority === 'alta').length;
  
  // Calcula total de campos preenchidos somando os textareas de todos os projetos
  const totalFields = projects.reduce((acc, curr) => {
    const fields = ['what', 'why', 'where', 'when', 'who', 'how', 'howmuch'];
    return acc + fields.filter(f => curr[f]?.trim().length > 0).length;
  }, 0);

  const typeLabels = { web: 'Web', mobile: 'Mobile', desktop: 'Desktop', api: 'API', database: 'DB', integration: 'Integração', migration: 'Migração', other: 'Outro' };

  return (
    <div className="tab-content">
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-number">{projects.length}</div>
          <div className="stat-label">Projetos Salvos</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">{highPriorityCount}</div>
          <div className="stat-label">Prioridade Alta</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">{totalFields}</div>
          <div className="stat-label">Campos Preenchidos</div>
        </div>
      </div>

      <div className="projects-list">
        {projects.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">📁</div>
            <h3>Nenhum projeto salvo</h3>
            <p>Seus projetos aparecerão aqui após salvá-los no editor.</p>
          </div>
        ) : (
          projects.map((p) => (
            <div key={p.id} className="project-item" onClick={() => onLoad(p.id)}>
              <div className="project-item-info">
                <h4>{p.priority === 'alta' ? '🔴' : p.priority === 'media' ? '🟡' : '🟢'} {p.name}</h4>
                <span>{typeLabels[p.type] || 'Não definido'} • Atualizado em {new Date(p.updatedAt).toLocaleDateString('pt-BR')}</span>
              </div>
              <div className="project-item-actions" onClick={(e) => e.stopPropagation()}>
                <button className="icon-btn view" onClick={() => onView(p.id)} title="Visualizar">👁️</button>
                <button className="icon-btn edit" onClick={() => onLoad(p.id)} title="Editar">✏️</button>
                <button className="icon-btn delete" onClick={() => onDelete(p.id)} title="Excluir">🗑️</button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}