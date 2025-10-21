import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
export default function App() {
  const topics = [
    { id: "coral", title: "Branqueamento dos Corais", excerpt: "O branqueamento ocorre quando corais expulsam suas microalgas simbióticas devido ao estresse — principalmente temperatura elevada.", details: "Causas: aquecimento global, poluição e acidificação. Impactos: perda de habitat, queda na pesca e diminuição do turismo. Soluções: redução de emissões, restauração de recifes e bancos de corais resilientes." },
    { id: "magnificacao", title: "Magnificação Trófica", excerpt: "Processo em que poluentes se acumulam e tornam-se mais concentrados em níveis tróficos superiores — afetando peixes e humanos.", details: "Consequências: contaminação de peixes, problemas de saúde em comunidades ribeirinhas e desequilíbrios ecológicos. Estratégias: monitoramento, controle de fontes e políticas de pesca." },
    { id: "acidificacao", title: "Acidificação dos Oceanos", excerpt: "A absorção de CO2 pelos oceanos altera o pH, prejudicando organismos calcificadores e alterando redes alimentares.", details: "Impactos: conchas mais frágeis, alterações comportamentais em peixes, efeitos sobre pesca. Mitigação: reduzir emissões de CO2 e proteger habitats costeiros." },
    { id: "eutrofizacao", title: "Eutrofização", excerpt: "Excesso de nutrientes (nitrogênio e fósforo) causa florescimentos de algas que, ao morrer, geram zonas hipóxicas.", details: "Resultados: ilhas mortas marinhas, perda de biodiversidade. Soluções: manejo de esgotos e práticas agrícolas de baixo impacto." },
    { id: "algas", title: "Importância das Algas", excerpt: "Algas produzem grande parte do oxigênio global, sustentam cadeias alimentares e formam habitats como pradarias marinhas.", details: "Benefícios: sequestro de carbono, filtragem de nutrientes, alimento e matéria-prima para biotecnologia." },
    { id: "plasticos", title: "Plástico nos Oceanos & Degradação", excerpt: "Plásticos causam morte de animais marinhos e fragmentam-se em microplásticos; pesquisas exploram bactérias degradadoras.", details: "Ações: reduzir plástico descartável, incentivar reciclagem, apoiar pesquisa em biodegradação e programas de limpeza costeira." },
    { id: "sobrepesca", title: "Sobrepesca", excerpt: "Exploração excessiva de populações de peixes reduz estoques, altera ecossistemas e afeta a segurança alimentar.", details: "Medidas: cotas baseadas em ciência, áreas marinhas protegidas e pesca seletiva." },
    { id: "ameacadas", title: "Espécies Aquáticas Ameaçadas", excerpt: "Várias espécies marinhas estão em risco devido à perda de habitat, poluição e pesca ilegal.", details: "Conservação: monitoramento, fiscalização, programas de reprodução e educação ambiental." },
    { id: "tratamento", title: "Novas Ideias para Tratamento de Água no Brasil", excerpt: "Soluções locais incluem estações compactas de tratamento, uso de zonas húmidas construídas e tecnologia de baixo custo.", details: "Tecnologias: filtros de carvão ativado de baixo custo, reuso planejado de água e dessalinização por energia renovável." }
  ];
  const importantDates = [
    { date: "04/10/2025", label: "Mutirão de Limpeza - Ilha do Mel (quase 11 t coletadas)" },
    { date: "05/06/2025", label: "Dia Mundial do Meio Ambiente" },
    { date: "22/04/2025", label: "Dia da Terra" }
  ];
  const ecoTips = [
    "Transforme roupas velhas em sacolas ecológicas.",
    "Prefira produtos com pouca embalagem e leve sua garrafa reutilizável.",
    "Composte restos orgânicos domésticos para reduzir envio de resíduos."
  ];
  const [openTopic, setOpenTopic] = useState(null);
  return (
    <div className="min-h-screen bg-gradient-to-b from-cyan-50 to-sky-50 font-sans">
      <header className="max-w-6xl mx-auto p-6 text-center">
        <h1 className="text-4xl font-extrabold text-sky-800">EcoMar 🌊</h1>
        <p className="mt-2 text-lg text-sky-700">Conectando jovens à ciência, às ações e ao cuidado com os mares</p>
      </header>
      <main className="max-w-6xl mx-auto p-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
        <section className="col-span-2 bg-white p-6 rounded-2xl shadow-md">
          <h2 className="text-2xl font-bold mb-4">Tópicos de Biologia</h2>
          <div className="space-y-4">
            {topics.map((t) => (
              <motion.article key={t.id} layout className="border rounded-xl p-4 hover:shadow-lg transition-shadow">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-xl font-semibold">{t.title}</h3>
                    <p className="text-sm text-gray-600">{t.excerpt}</p>
                  </div>
                  <button onClick={() => setOpenTopic(openTopic === t.id ? null : t.id)} className="ml-4 bg-sky-600 text-white px-3 py-1 rounded-full hover:bg-sky-700">
                    {openTopic === t.id ? "Fechar" : "Abrir"}
                  </button>
                </div>
                <AnimatePresence>
                  {openTopic === t.id && (
                    <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="mt-3 overflow-hidden">
                      <p className="text-gray-700">{t.details}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.article>
            ))}
          </div>
          <div className="mt-6">
            <h3 className="text-xl font-bold">Notícias Recentes</h3>
            <ul className="mt-3 space-y-3">
              <li className="p-3 rounded-lg bg-gradient-to-r from-white to-slate-50 shadow-sm">
                <strong>Mutirão de Limpeza — Ilha do Mel</strong>
                <p className="text-sm text-gray-600">Comunidade e voluntários recolheram quase 11 toneladas de resíduos (outubro de 2025).</p>
              </li>
              <li className="p-3 rounded-lg bg-gradient-to-r from-white to-slate-50 shadow-sm">
                <strong>Pesquisas sobre branqueamento de corais</strong>
                <p className="text-sm text-gray-600">Estudos recentes apontam aumento em eventos de branqueamento em 2025, exigindo ações urgentes.</p>
              </li>
            </ul>
          </div>
        </section>
        <aside className="bg-white p-6 rounded-2xl shadow-md">
          <h3 className="text-xl font-bold">Datas Importantes</h3>
          <ul className="mt-3 space-y-2 text-gray-700">
            {importantDates.map((d) => (<li key={d.date} className="flex justify-between"><span>{d.label}</span><span className="font-mono">{d.date}</span></li>))}
          </ul>
          <h3 className="text-xl font-bold mt-6">Dicas Ecológicas</h3>
          <ul className="mt-3 list-disc list-inside text-gray-700">{ecoTips.map((tip,i)=>(<li key={i}>{tip}</li>))}</ul>
        </aside>
      </main>
      <section className="max-w-6xl mx-auto p-6 mt-6 bg-white rounded-2xl shadow-md">
        <h3 className="text-2xl font-bold">Curiosidades Rápidas</h3>
        <ul className="mt-3 list-disc list-inside text-gray-700">
          <li>As algas produzem mais da metade do oxigênio da Terra.</li>
          <li>Um único plástico pode demorar até 400 anos para se decompor.</li>
          <li>Os recifes de corais abrigam cerca de 25% da vida marinha.</li>
        </ul>
      </section>
      <footer className="max-w-6xl mx-auto p-6 text-center text-sm text-gray-500">
        <p>Projeto educativo — conteúdos baseados em pesquisas científicas e reportagens recentes.</p>
      </footer>
    </div>
  );
}
