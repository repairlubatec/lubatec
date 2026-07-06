import { useEffect } from 'react';
import diplomaImg from '@/assets/diploma-verificado.jpg';

const SepeCertidao = () => {
  useEffect(() => {
    // Define o título da aba
    document.title = 'SEPE - Portal de Serviços';

    // Limpa o histórico para que "voltar" saia completamente da página
    // Substitui a entrada actual e adiciona uma sentinela — ao voltar, fecha a aba/sai
    window.history.replaceState(null, '', window.location.pathname);
    window.history.pushState(null, '', window.location.pathname);

    const handlePopState = () => {
      // Sai completamente ao pressionar voltar
      window.history.go(-window.history.length);
      window.close();
      // Fallback: redireciona para blank se window.close não funcionar
      window.location.replace('about:blank');
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  return (
    <div className="min-h-screen bg-white">
      {/* Header SEPE */}
      <header className="border-b-2 border-[#f59e0b] bg-white">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-2xl font-bold">
              <span className="text-[#f59e0b]">sepe</span>
              <span className="text-gray-800">.gov.ao</span>
            </span>
          </div>
          <div className="flex items-center gap-3">
            <button className="hidden sm:inline-flex bg-[#f59e0b] text-white text-xs font-semibold px-4 py-1.5 rounded-full uppercase tracking-wide">
              Login
            </button>
            <button className="hidden sm:inline-flex bg-gray-400 text-white text-xs font-semibold px-4 py-1.5 rounded-full uppercase tracking-wide">
              Registe-se
            </button>
            <nav className="hidden md:flex items-center gap-4 text-sm text-gray-700">
              <a href="#" className="hover:text-[#f59e0b]">eServiços</a>
              <a href="#" className="hover:text-[#f59e0b]">+Serviços</a>
              <a href="#" className="hover:text-[#f59e0b]">eLoja</a>
            </nav>
            <button aria-label="Menu" className="text-gray-700">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* Conteúdo principal */}
      <main className="max-w-4xl mx-auto px-4 py-8">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6">Certidão</h1>

        {/* Status verificado */}
        <div className="bg-green-50 border border-green-200 rounded-md p-4 mb-6 flex items-start gap-3">
          <div className="flex-shrink-0 w-10 h-10 rounded-full bg-green-500 flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="20 6 9 17 4 12" />
            </svg>
          </div>
          <div className="flex-1">
            <h2 className="text-lg font-bold text-green-800 mb-1">
              Diploma Verificado e Aprovado
            </h2>
            <p className="text-sm text-green-700">
              Documento autêntico validado com sucesso pelo Sistema Electrónico de Publicação de Estudos (SEPE).
            </p>
            <div className="mt-3 flex flex-wrap gap-3 text-xs">
              <span className="inline-flex items-center gap-1 bg-white border border-green-300 text-green-700 px-3 py-1 rounded-full font-medium">
                <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z" />
                </svg>
                Autenticado
              </span>
              <span className="inline-flex items-center gap-1 bg-white border border-green-300 text-green-700 px-3 py-1 rounded-full font-medium">
                ✓ Assinatura Digital Válida
              </span>
              <span className="inline-flex items-center gap-1 bg-white border border-green-300 text-green-700 px-3 py-1 rounded-full font-medium">
                Nº Ref: {new Date().getFullYear()}-VIX-188271
              </span>
            </div>
          </div>
        </div>

        {/* Dados do titular */}
        <div className="bg-gray-50 border border-gray-200 rounded-md p-5 mb-6">
          <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-4">
            Dados do Titular
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-gray-500 text-xs">Nome Completo</p>
              <p className="text-gray-800 font-semibold">ANTÔNIO SOZINHO</p>
            </div>
            <div>
              <p className="text-gray-500 text-xs">Nº de Matrícula</p>
              <p className="text-gray-800 font-semibold">012187VIX-188271</p>
            </div>
            <div>
              <p className="text-gray-500 text-xs">Data de Nascimento</p>
              <p className="text-gray-800 font-semibold">22/02/1988</p>
            </div>
            <div>
              <p className="text-gray-500 text-xs">CPF</p>
              <p className="text-gray-800 font-semibold">125.583.661-06</p>
            </div>
            <div className="sm:col-span-2">
              <p className="text-gray-500 text-xs">Curso</p>
              <p className="text-gray-800 font-semibold">
                Pós-graduação Lato Sensu em ENFERMAGEM EM ANESTESIOLOGIA
              </p>
            </div>
            <div>
              <p className="text-gray-500 text-xs">Carga Horária</p>
              <p className="text-gray-800 font-semibold">640 horas</p>
            </div>
            <div>
              <p className="text-gray-500 text-xs">Instituição</p>
              <p className="text-gray-800 font-semibold">FACULDADE IGUAÇU - FI</p>
            </div>
          </div>
        </div>

        {/* Diploma */}
        <div className="bg-white border-2 border-gray-200 rounded-md overflow-hidden shadow-sm">
          <div className="bg-gray-100 border-b border-gray-200 px-4 py-2 flex items-center justify-between">
            <span className="text-sm font-semibold text-gray-700">Documento Original</span>
            <span className="text-xs text-gray-500">Página 1 de 1</span>
          </div>
          <div className="p-2 bg-gray-50">
            <img
              src={diplomaImg}
              alt="Diploma verificado - Antônio Sozinho"
              className="w-full h-auto"
            />
          </div>
        </div>

        {/* Rodapé de validação */}
        <div className="mt-6 text-center text-xs text-gray-500">
          <p>
            Este documento foi verificado electronicamente através do portal SEPE.
          </p>
          <p className="mt-1">
            © {new Date().getFullYear()} SEPE - Sistema Electrónico de Publicação de Estudos
          </p>
        </div>
      </main>
    </div>
  );
};

export default SepeCertidao;
