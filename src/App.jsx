import React, { useState, useEffect } from 'react';
import EditorTab from './components/EditorTab';
import ReportTab from './components/ReportTab';
import ProjectsTab from './components/ProjectsTab';
import GuideTab from './components/GuideTab';
import Toast from './components/Toast';
import Modal from './components/Modal';

const initialFormState = {
  name: '', type: '', priority: 'media',
  what: '', why: '', where: '', when: '', who: '', how: '', howmuch: ''
};

export default function App() {
  const [currentTab, setCurrentTab] = useState('editor');
  const [currentProjectId, setCurrentProjectId] = useState(null);
  const [projects, setProjects] = useState([]);
  const [formData, setFormData] = useState(initialFormState);
  
  const [toast, setToast] = useState({ show: false, message: '', type: 'success' });
  const [modal, setModal] = useState({ show: false, title: '', text: '', onConfirm: () => {} });

  // Carregar projetos do localStorage na montagem
  useEffect(() => {
    const saved = localStorage.getItem('5w2h_projects');
    if (saved) setProjects(JSON.parse(saved));
  }, []);

  // Calcular progresso baseado nos 7 campos fundamentais do 5W2H
  const fieldsToCheck = ['what', 'why', 'where', 'when', 'who', 'how', 'howmuch'];
  const filledCount = fieldsToCheck.filter(f => formData[f]?.trim().length > 0).length;
  const progress = Math.round((filledCount / 7) * 100);

  const showToast = (message, type = 'success') => {
    setToast({ show: true, message, type });
  };

  const triggerModal = (title, text, onConfirm) => {
    setModal({ show: true, title, text, onConfirm });
  };

  const handleSaveProject = () => {
    if (!formData.name.trim()) {
      showToast('Por favor, informe o nome do projeto!', 'error');
      return;
    }

    const updatedProject = {
      ...formData,
      id: currentProjectId || Date.now().toString(),
      updatedAt: new Date().toISOString()
    };

    let newProjectsList = [...projects];
    if (currentProjectId) {
      const idx = projects.findIndex(p => p.id === currentProjectId);
      if (idx !== -1) newProjectsList[idx] = updatedProject;
    } else {
      newProjectsList.push(updatedProject);
      setCurrentProjectId(updatedProject.id);
    }

    setProjects(newProjectsList);
    localStorage.setItem('5w2h_projects', JSON.stringify(newProjectsList));
    showToast('Projeto salvo com sucesso! 💾');
  };

  const handleLoadProject = (id) => {
    const target = projects.find(p => p.id === id);
    if (!target) return;
    setCurrentProjectId(target.id);
    setFormData(target);
    setCurrentTab('editor');
    showToast('Projeto carregado! ✏️');
  };

  const handleDeleteProject = (id) => {
    triggerModal(
      'Excluir Projeto',
      'Tem certeza que deseja excluir este projeto? Esta ação não pode ser desfeita.',
      () => {
        const filtered = projects.filter(p => p.id !== id);
        setProjects(filtered);
        localStorage.setItem('5w2h_projects', JSON.stringify(filtered));
        if (currentProjectId === id) handleClearAll(true);
        showToast('Projeto excluído! 🗑️');
      }
    );
  };

  const handleViewProjectReport = (id) => {
    const target = projects.find(p => p.id === id);
    if (!target) return;
    setCurrentProjectId(target.id);
    setFormData(target);
    setCurrentTab('report');
  };

  const handleExportJSON = () => {
    const blob = new Blob([JSON.stringify({ ...formData, exportedAt: new Date().toISOString() }, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `5w2h_${(formData.name || 'projeto').replace(/\s+/g, '_').toLowerCase()}_${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Arquivo JSON exportado! 📤');
  };

  const handleClearAll = (bypassModal = false) => {
    const clear = () => {
      setCurrentProjectId(null);
      setFormData(initialFormState);
      showToast('Campos limpos! 🧹');
    };

    if (bypassModal) {
      clear();
    } else {
      triggerModal(
        'Limpar Tudo',
        'Tem certeza que deseja limpar todos os campos? Os projetos salvos não serão afetados.',
        clear
      );
    }
  };

  return (
    <>
      <header className="header">
        <h1>🚀 5W2H para Análise de Sistemas</h1>
        <p>Ferramenta estruturada para planejamento e análise de projetos de software</p>
      </header>

      <div className="container">
        <div className="tabs">
          <button className={`tab-btn ${currentTab === 'editor' ? 'active' : ''}`} onClick={() => setCurrentTab('editor')}>✏️ Editor</button>
          <button className={`tab-btn ${currentTab === 'report' ? 'active' : ''}`} onClick={() => setCurrentTab('report')}>📊 Relatório</button>
          <button className={`tab-btn ${currentTab === 'projects' ? 'active' : ''}`} onClick={() => setCurrentTab('projects')}>📁 Projetos Salvos</button>
          <button className={`tab-btn ${currentTab === 'guide' ? 'active' : ''}`} onClick={() => setCurrentTab('guide')}>📖 Guia</button>
        </div>

        {currentTab === 'editor' && (
          <EditorTab 
            formData={formData} 
            setFormData={setFormData} 
            progress={progress}
            onSave={handleSaveProject}
            onGenerateReport={() => setCurrentTab('report')}
            onExport={handleExportJSON}
            onClear={() => handleClearAll(false)}
          />
        )}

        {currentTab === 'report' && (
          <ReportTab formData={formData} onBack={() => setCurrentTab('editor')} />
        )}

        {currentTab === 'projects' && (
          <ProjectsTab 
            projects={projects} 
            onLoad={handleLoadProject} 
            onDelete={handleDeleteProject}
            onView={handleViewProjectReport}
          />
        )}

        {currentTab === 'guide' && <GuideTab />}
      </div>

      <Toast toast={toast} setToast={setToast} />
      <Modal modal={modal} setModal={setModal} />
    </>
  );
}