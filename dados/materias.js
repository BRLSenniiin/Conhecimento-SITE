// SCIENTIA — dados/materias.js
// Lista de matérias (DOMAINS), ramos (SUBPAGES) e páginas existentes (PAGINAS). Carregar antes de js/nucleo.js.

      // ════════════════════════════════════════
      // DADOS
      // ════════════════════════════════════════
      const DOMAINS = [
        {
          id: 'exatas',
          name: 'Ciências Exatas',
          icon: '🔢',
          subjects: [
            { id: 'matematica', name: 'Matemática', icon: '∑', page: 'matematica' },
            { id: 'fisica', name: 'Física', icon: '⚛️', page: 'fisica' },
            { id: 'quimica', name: 'Química', icon: '🧪', page: 'quimica' },
            { id: 'computacao', name: 'Ciência da Computação', icon: '💻', page: 'computacao' },
            { id: 'estatistica', name: 'Estatística', icon: '📊', page: 'estatistica' },
            { id: 'probabilidade', name: 'Probabilidade', icon: '🎲', page: 'probabilidade' },
            { id: 'calculo', name: 'Cálculo', icon: '∫', page: 'calculo' },
            { id: 'logica', name: 'Lógica', icon: '∀', page: 'logica' },
            { id: 'robotica', name: 'Robótica', icon: '🦾', page: 'robotica' },
          ],
        },
        {
          id: 'humanas',
          name: 'Ciências Humanas',
          icon: '📜',
          subjects: [
            { id: 'filosofia', name: 'Filosofia', icon: '🦉', page: 'filosofia' },
            { id: 'historia', name: 'História', icon: '🏛️', page: 'historia' },
            { id: 'sociologia', name: 'Sociologia', icon: '👥', page: null },
            { id: 'politica', name: 'Ciência Política', icon: '⚖️', page: 'politica' },
            { id: 'psicologia', name: 'Psicologia', icon: '🧠', page: 'psicologia' },
            { id: 'antropologia', name: 'Antropologia', icon: '🗿', page: null },
            { id: 'militar', name: 'Ciência Militar', icon: '🎖️', page: 'militar' },
          ],
        },
        {
          id: 'biologicas',
          name: 'Ciências Biológicas',
          icon: '🌿',
          subjects: [
            { id: 'biologia', name: 'Biologia', icon: '🧬', page: 'biologia' },
            { id: 'medicina', name: 'Medicina', icon: '🩺', page: null },
            { id: 'ecologia', name: 'Ecologia', icon: '🌍', page: null },
            { id: 'bioquimica', name: 'Bioquímica', icon: '⚗️', page: null },
            { id: 'genetica', name: 'Genética', icon: '🧬', page: 'genetica' },
            { id: 'anatomia', name: 'Anatomia', icon: '🫀', page: 'anatomia' },
            { id: 'fisiologia', name: 'Fisiologia', icon: '🫁', page: 'fisiologia' },
            { id: 'neurociencia', name: 'Neurociência', icon: '🧠', page: 'neurociencia' },
            { id: 'botanica', name: 'Botânica', icon: '🌿', page: null },
            { id: 'zoologia', name: 'Zoologia', icon: '🦎', page: 'zoologia' },
          ],
        },
        {
          id: 'linguagens',
          name: 'Linguagens & Artes',
          icon: '✍️',
          subjects: [
            { id: 'portugues', name: 'Língua Portuguesa', icon: '🖊️', page: 'portugues' },
            { id: 'ingles', name: 'Língua Inglesa', icon: '🇬🇧', page: null },
            { id: 'literatura', name: 'Literatura', icon: '📖', page: 'literatura' },
            { id: 'linguistica', name: 'Linguística', icon: '🗣️', page: 'linguistica' },
            { id: 'musica', name: 'Música', icon: '🎼', page: null },
            { id: 'artes', name: 'Artes Visuais', icon: '🎨', page: null },
            { id: 'teatro', name: 'Teatro', icon: '🎭', page: null },
            { id: 'cinema', name: 'Cinema', icon: '🎬', page: null },
          ],
        },
        {
          id: 'aplicadas',
          name: 'Ciências Aplicadas',
          icon: '⚙️',
          subjects: [
            { id: 'engenharia', name: 'Engenharia', icon: '🔧', page: 'engenharia' },
            { id: 'economia', name: 'Economia', icon: '📈', page: 'economia' },
            { id: 'direito', name: 'Direito', icon: '⚖️', page: 'direito' },
            { id: 'administracao', name: 'Administração', icon: '📋', page: 'administracao' },
            { id: 'arquitetura', name: 'Arquitetura', icon: '🏛️', page: null },
            { id: 'contabilidade', name: 'Contabilidade', icon: '🧾', page: 'contabilidade' },
            { id: 'nutricao', name: 'Nutrição', icon: '🥗', page: null },
            { id: 'farmacia', name: 'Farmácia', icon: '💊', page: null },
          ],
        },
        {
          id: 'geograficas',
          name: 'Geografia & Terra',
          icon: '🌐',
          subjects: [
            { id: 'geografia', name: 'Geografia', icon: '🗺️', page: 'geografia' },
            { id: 'geologia', name: 'Geologia', icon: '🪨', page: null },
            { id: 'astronomia', name: 'Astronomia', icon: '🔭', page: 'astronomia' },
            { id: 'meteorologia', name: 'Meteorologia', icon: '🌤️', page: null },
            { id: 'oceanografia', name: 'Oceanografia', icon: '🌊', page: null },
            { id: 'cartografia', name: 'Cartografia', icon: '🗺️', page: null },
          ],
        },
      ];

      // Ramos (sub-páginas) — entram no "Continuar Estudando" com o próprio nome
      const SUBPAGES = {
        'aritmetica':    { name: 'Aritmética', icon: '🔢', parent: 'matematica' },
        'algebra':       { name: 'Álgebra', icon: '𝑥', parent: 'matematica' },
        'geometria':     { name: 'Geometria', icon: '△', parent: 'matematica' },
        'eng-eletrica':  { name: 'Engenharia Elétrica e Eletrônica', icon: '⚡', parent: 'engenharia' },
        'metalurgia':    { name: 'Metalurgia', icon: '🧱', parent: 'engenharia' },
        'eng-software':  { name: 'Engenharia de Software', icon: '🧩', parent: 'computacao' },
        'dev-web':       { name: 'Desenvolvimento Web', icon: '🌐', parent: 'eng-software' },
        'hist-medieval': { name: 'História Medieval', icon: '⚔️', parent: 'historia' },
        'hist-politica': { name: 'História Política', icon: '📜', parent: 'historia' },
        'hist-paises':   { name: 'A Política dos Países', icon: '🌐', parent: 'hist-politica' },
        'hist-brasil':   { name: 'Política do Brasil', icon: '🇧🇷', parent: 'hist-paises' },
        'hist-justica':  { name: 'Justiça, Suplícios e Instrumentos de Punição', icon: '⛓️', parent: 'hist-medieval' },
        'pol-ideologias': { name: 'Ideologias Políticas', icon: '💡', parent: 'politica' },
        'pol-comunismo':   { name: 'Comunismo', icon: '☭', parent: 'pol-ideologias' },
        'pol-conservadorismo': { name: 'Conservadorismo', icon: '🏛️', parent: 'pol-ideologias' },
      };

      // ════════════════════════════════════════
      // PÁGINAS DO SITE
      // Cada matéria/ramo é um arquivo <id>.html na mesma pasta do index.html.
      // Ao criar uma página nova, acrescente aqui o id (o mesmo de view-<id>).
      // ════════════════════════════════════════
      const PAGINAS = [
        'matematica', 'historia', 'computacao', 'psicologia',
        'literatura', 'politica', 'economia', 'geografia',
        'astronomia', 'engenharia', 'eng-eletrica', 'metalurgia',
        'eng-software', 'dev-web', 'probabilidade', 'zoologia',
        'logica', 'filosofia', 'robotica', 'quimica',
        'administracao', 'estatistica', 'calculo', 'contabilidade',
        'direito', 'biologia', 'genetica', 'neurociencia',
        'anatomia', 'portugues', 'linguistica', 'fisica',
        'fisiologia', 'hist-medieval', 'hist-politica', 'hist-paises',
        'hist-brasil', 'militar', 'pol-conservadorismo', 'pol-comunismo',
        'pol-ideologias', 'hist-justica', 'aritmetica', 'algebra',
        'geometria',
      ];
