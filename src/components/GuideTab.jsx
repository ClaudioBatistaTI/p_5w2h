import React from 'react';

export default function GuideTab() {
  return (
    <div className="tab-content">
      <div className="cards-grid">
        <div className="card card-what">
          <div className="card-header">
            <div className="card-icon">❓</div>
            <div>
              <div className="card-title">What (O quê?)</div>
              <div className="card-subtitle">Definição do escopo</div>
            </div>
          </div>
          <p style={{ marginBottom: '1rem' }}>Defina <strong>o que</strong> será desenvolvido. No contexto de sistemas, isso inclui:</p>
          <ul className="checklist">
            <li>Funcionalidades principais do sistema</li>
            <li>Módulos e componentes</li>
            <li>Requisitos funcionais</li>
            <li>Entregáveis do projeto</li>
          </ul>
        </div>

        <div className="card card-why">
          <div className="card-header">
            <div className="card-icon">🎯</div>
            <div>
              <div className="card-title">Why (Por quê?)</div>
              <div className="card-subtitle">Justificativa do projeto</div>
            </div>
          </div>
          <p style={{ marginBottom: '1rem' }}>Explique <strong>por que</strong> o projeto é necessário:</p>
          <ul className="checklist">
            <li>Problemas atuais a serem resolvidos</li>
            <li>Benefícios esperados (ROI)</li>
            <li>Alinhamento estratégico</li>
          </ul>
        </div>

        <div className="card card-where">
          <div className="card-header">
            <div className="card-icon">📍</div>
            <div>
              <div className="card-title">Where (Onde?)</div>
              <div className="card-subtitle">Ambiente de implantação</div>
            </div>
          </div>
          <p style={{ marginBottom: '1rem' }}>Defina <strong>onde</strong> o sistema será executado:</p>
          <ul className="checklist">
            <li>Infraestrutura (cloud, on-premise, híbrido)</li>
            <li>Ambientes (dev, staging, produção)</li>
            <li>Dispositivos alvo (desktop, mobile, web)</li>
          </ul>
        </div>

        <div className="card card-when">
          <div className="card-header">
            <div className="card-icon">📅</div>
            <div>
              <div className="card-title">When (Quando?)</div>
              <div className="card-subtitle">Cronograma e prazos</div>
            </div>
          </div>
          <p style={{ marginBottom: '1rem' }}>Estabeleça <strong>quando</strong> cada etapa será executada:</p>
          <ul className="checklist">
            <li>Data de início e término</li>
            <li>Marcos (milestones) intermediários</li>
            <li>Sprints e releases</li>
          </ul>
        </div>

        <div className="card card-who">
          <div className="card-header">
            <div className="card-icon">👥</div>
            <div>
              <div className="card-title">Who (Quem?)</div>
              <div className="card-subtitle">Equipe e stakeholders</div>
            </div>
          </div>
          <p style={{ marginBottom: '1rem' }}>Identifique <strong>quem</strong> está envolvido:</p>
          <ul className="checklist">
            <li>Product Owner / Gerente de Projeto</li>
            <li>Tech Lead / Arquiteto & Dev Team</li>
            <li>Stakeholders e usuários finais</li>
          </ul>
        </div>

        <div className="card card-how">
          <div className="card-header">
            <div className="card-icon">⚙️</div>
            <div>
              <div className="card-title">How (Como?)</div>
              <div className="card-subtitle">Metodologia e tecnologia</div>
            </div>
          </div>
          <p style={{ marginBottom: '1rem' }}>Descreva <strong>como</strong> o projeto será executado:</p>
          <ul className="checklist">
            <li>Metodologia ágil (Scrum, Kanban, etc.)</li>
            <li>Stack tecnológico (linguagens, frameworks)</li>
            <li>Estratégia de testes e CI/CD</li>
          </ul>
        </div>

        <div className="card card-howmuch">
          <div className="card-header">
            <div className="card-icon">💰</div>
            <div>
              <div className="card-title">How Much (Quanto?)</div>
              <div className="card-subtitle">Orçamento e custos</div>
            </div>
          </div>
          <p style={{ marginBottom: '1rem' }}>Estime <strong>quanto</strong> o projeto custará:</p>
          <ul className="checklist">
            <li>Custo de desenvolvimento (horas x equipe)</li>
            <li>Infraestrutura e hosting</li>
            <li>Licenças de software e ferramentas</li>
          </ul>
        </div>
      </div>

      <div style={{ background: 'var(--card-bg)', borderRadius: '16px', padding: '2rem', marginTop: '2rem', border: '1px solid var(--border)' }}>
        <h3 style={{ marginBottom: '1rem', color: 'var(--primary)' }}>🎓 Dicas para Projetos de Sistemas</h3>
        <ul className="checklist">
          <li className="checked">Sempre documente decisões técnicas e arquiteturais</li>
          <li className="checked">Mantenha o escopo flexível mas bem definido</li>
          <li className="checked">Envolva o time desde o início do planejamento</li>
          <li className="checked">Considere requisitos não-funcionais (performance, segurança)</li>
        </ul>
      </div>
    </div>
  );
}