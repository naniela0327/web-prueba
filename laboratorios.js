const laboratoriosAdicionales = {
  reclusion: {
    name: 'Entornos educativos de reclusión', icon: '🧸', class: 'purple',
    desc: 'Experiencias de juego, vínculo y exploración para niñas y niños que viven con sus madres en un establecimiento de reclusión.',
    context: 'Laboratorio 3 · Reclusión de Mujeres El Pedregal, Medellín · Servicio DIER.',
    focus: 'Las madres acompañan como primeras mediadoras del desarrollo. El ingreso de materiales y el uso de los espacios requieren autorización del establecimiento.',
    norm: 'Derechos de la primera infancia · Servicio Desarrollo Infantil en Establecimientos de Reclusión (DIER) · Derecho al juego y a la vida cultural.'
  },
  ludoteca: {
    name: 'Ludoteca, centros culturales y recreativos', icon: '🧩', class: 'green',
    desc: 'Juego, lectura, creación y experiencias culturales compartidas en espacios lúdicos y comunitarios.',
    context: 'Laboratorio 4 · Ludoteca del Parque Arví y espacios culturales y recreativos de Medellín.',
    focus: 'El mediador observa, propone y acompaña el juego respetando la iniciativa de cada niña y niño.',
    norm: 'Convención sobre los Derechos del Niño, artículo 31 · Derecho al juego.',
    note: 'Las fichas 01 y 02 se presentan en los laboratorios 4 y 5; la ficha 03 recoge la Fiesta de la Diversidad Cultural.',
    videos: [
      {id: 'vV3jns3KI1o', title: 'Ludoteca del Parque Arví · video 1'},
      {id: 'KRGMQhv71iA', title: 'Ludoteca del Parque Arví · video 2'}
    ]
  },
  cultura: {
    name: 'Centros culturales y recreativos', icon: '🎭', class: 'purple',
    desc: 'Espacios para jugar, crear y reconocer la diversidad cultural junto a las familias y la comunidad.',
    context: 'Laboratorio 5 · Actividades culturales y recreativas en Medellín.',
    focus: 'La propuesta incluye experiencias de lectura y juego dramático en bibliotecas, ludotecas y casas de la cultura.',
    norm: 'Convención sobre los Derechos del Niño, artículo 31 · Derecho al juego y a la vida cultural.',
    note: 'El documento presenta conjuntamente los laboratorios 4 y 5 y sus dos fichas; ambas están disponibles en los dos espacios.'
  },
  comunidad: {
    name: 'Sector religioso y comunitario', icon: '🤝', class: 'green',
    desc: 'Acogida, gratitud y cuidado de la vida mediante experiencias formativas y recreativas en comunidades de fe.',
    context: 'Laboratorio 6 · Parroquias, iglesias, templos y otros espacios comunitarios.',
    focus: 'Las actividades respetan las creencias de cada familia y no condicionan la participación a una creencia determinada.',
    norm: 'Constitución Política, artículo 19 · Ley 133 de 1994 · Convención sobre los Derechos del Niño · Política de primera infancia.'
  },
  rural: {
    name: 'Entornos educativos rurales', icon: '🌱', class: 'purple',
    desc: 'Experiencias de tejido, lengua y cuidado de la chagra aprendiendo con las familias y los mayores del pueblo inga.',
    context: 'Laboratorio 7 · Institución Etnoeducativa Rural Bilingüe Inga Iachai Wasi Carlos Tamabioy, Santiago, Putumayo.',
    focus: 'Las tejedoras, los mayores y docentes bilingües deciden qué saberes compartir. No se divulgan conocimientos tradicionales ni registros sin autorización.',
    norm: 'Ley 115 de 1994 · Decreto 804 de 1995 · Educación intercultural y participación comunitaria.',
    videos: [
      {id: 'kYJFShalzjU', title: 'Celebración del Día de Muertos del pueblo inga · video 1'},
      {id: 'q3rCghUMjoI', title: 'Celebración del Día de Muertos del pueblo inga · video 2'}
    ]
  },
  raices: {
    name: 'Fundación Raíces de colores', icon: '🌈', class: 'green',
    desc: 'Fundación para la primera infancia «Raíces de colores».',
    context: 'Laboratorio 8 · Fundación para la primera infancia.',
    focus: 'El documento proporciona un enlace al sitio de la fundación, sin describir fichas específicas.',
    norm: 'Primera infancia y acompañamiento pedagógico.',
    link: {url: 'https://sites.google.com/d/1WUr1aWkOqr1ernGVPhGRRNsh9_NSIuu6/p/1lfMuNZwE08Htx_xFwdc6hWjD-wK82ZnH/edit', label: 'Abrir sitio de Raíces de colores (enlace de edición; puede requerir autorización)'},
    note: 'El documento no incluye fichas para este laboratorio.'
  },
  piar: {
    name: 'Plan Individual de Ajustes Razonables', icon: '📝', class: 'purple',
    desc: 'Una orientación general para planear apoyos y ajustes que favorezcan la participación y el aprendizaje.',
    context: 'Laboratorio 9 · PIAR para educación preescolar.',
    focus: 'El plan se construye con la familia y el equipo educativo. Recoge fortalezas e intereses, metas, apoyos y ajustes; también contempla articulación con otros servicios y seguimiento periódico.',
    norm: 'Decreto 1421 de 2017 · Educación inclusiva y ajustes razonables.',
    note: 'Por confidencialidad no se publican datos personales ni información de salud del caso incluido en el documento.'
  },
  virtualidad: {
    name: 'Virtualidad', icon: '💻', class: 'green',
    desc: 'Una clase virtual activa para explorar el movimiento y los hábitos de vida saludable en familia.',
    context: 'Laboratorio 10 · Clase virtual para niñas y niños de 4 a 6 años.',
    focus: 'La pantalla guía una sesión breve de juego y movimiento con acompañamiento adulto. Se propone explorar la coordinación y el equilibrio usando materiales cotidianos como cojines, cuerdas, pelotas de tela o cajas.',
    norm: 'Código de la Infancia y la Adolescencia, artículo 30 · Bases curriculares para la educación inicial y preescolar.',
    note: 'El documento presenta la clase y sus propósitos, pero no incluye fichas ni un enlace de video para este laboratorio.'
  }
};

const experienciasAdicionales = [
  {
    id:'arrullo-reclusion', lab:'reclusion', n:'01', title:'La voz de mamá es mi arrullo', dim:'Socioafectiva', age:'0 a 12 meses y gestantes',
    place:'Espacio de primera infancia del servicio DIER, con tapete y luz autorizada.',
    situation:'El ruido, las rutinas rígidas y la poca privacidad pueden afectar la calma y la disponibilidad emocional de la madre y el bebé.',
    question:'¿Cómo puede el arrullo convertir un espacio institucional en un lugar seguro y conocido para el bebé y su madre?',
    purpose:'Fortalecer el vínculo y la regulación emocional y sensorial mediante voz, contacto y texturas, valorando los arrullos familiares.',
    rectoras:'Juego, literatura oral y exploración sensorial.', materials:'Tapete lavable, telas seguras, sonajero suave, libro de tela y manta.',
    start:'Las madres se reúnen con sus bebés; la practicante saluda en voz baja y observa su estado de alerta.',
    explore:'Cada madre canta o tararea y ofrece texturas cerca de la mano del bebé respetando su respuesta.',
    create:'El grupo construye un repertorio de arrullos y cada madre elige una canción para su bebé.',
    close:'Abrazo o contacto piel con piel y despedida con la misma melodía.',
    family:'Las madres protagonizan la experiencia y la practicante reconoce sus saberes de crianza.',
    duration:'15 a 20 minutos, con pausas.', evidence:'Registro de mirada, tono, vocalizaciones, calma y participación; fotografías y grabaciones solo con autorización.',
    adapt:'Versión individual para bebés enfermos o sensibles al ruido; reducción de estímulos y canto al vientre para gestantes.',
    care:'Materiales lavables, individuales y sin piezas pequeñas ni cordones; autorización previa y desinfección.',
    articulation:'Servicio DIER: proceso pedagógico, familia, comunidad y redes.'
  },
  {
    id:'tesoros-reclusion', lab:'reclusion', n:'02', title:'Tesoros y caminos para descubrir', dim:'Cognitiva', age:'12 a 24 meses',
    place:'Espacio DIER con piso despejado y patio autorizado cuando sea posible.',
    situation:'Los espacios limitados y las pocas oportunidades de contacto con objetos diversos pueden restringir la exploración y el movimiento.',
    question:'¿Cómo ampliar el mundo del niño en un espacio acotado para explorar con autonomía y seguridad?',
    purpose:'Favorecer la exploración autónoma, la coordinación y el descubrimiento de los objetos con la presencia atenta de la madre.',
    rectoras:'Juego y exploración del medio.', materials:'Cesto con objetos cotidianos seguros, túnel, colchonetas, pelotas blandas y cajas.',
    start:'Se presenta el cesto; las madres permanecen cerca como base segura.',
    explore:'Los niños eligen y manipulan objetos, y recorren un circuito con túnel, colchonetas y cajas.',
    create:'Cada niño construye torres, caminos o escondites mientras su madre acompaña sin corregir.',
    close:'Se guardan juntos los objetos con una canción y se despiden con un abrazo.',
    family:'Las madres observan y registran en una tarjeta lo que descubrió su hijo.',
    duration:'20 a 30 minutos.', evidence:'Registro de objetos elegidos, acciones, desplazamientos y tarjeta de la madre.',
    adapt:'Cesto en el suelo, circuito reducido y objetos de agarre amplio según las capacidades.',
    care:'Supervisión permanente, objetos sin piezas pequeñas o bordes peligrosos, limpieza e ingreso autorizado.',
    articulation:'Servicio DIER: proceso pedagógico y ambientes educativos y protectores.'
  },
  {
    id:'palabras-reclusion', lab:'reclusion', n:'03', title:'Palabras, colores y un camino que recorrer', dim:'Comunicativa', age:'24 a 36 meses',
    place:'Espacio DIER con mesa baja y rincón de lectura.',
    situation:'La salida del establecimiento a los tres años es una transición afectiva que requiere acompañamiento y palabras para comprenderla.',
    question:'¿Cómo poner en palabras e imágenes lo vivido para acompañar una nueva etapa?',
    purpose:'Promover el lenguaje, la expresión gráfica y la narrativa personal mediante un libro artesanal sobre la historia del niño.',
    rectoras:'Literatura, arte y juego.', materials:'Hojas encuadernadas, crayones, pegamento, retazos, imágenes y cuento breve.',
    start:'Se lee un cuento sobre un personaje que crece y conoce lugares nuevos.',
    explore:'Los niños eligen y nombran imágenes y colores con apoyo de su madre.',
    create:'Cada niño y su madre elaboran una página con dibujo, collage o huella y palabras dictadas.',
    close:'Se lee la página y se acuerda dónde guardar el libro, que acompañará al niño en la salida.',
    family:'Las madres escriben, dictan y deciden qué quieren incluir junto al niño.',
    duration:'20 a 25 minutos por sesión.', evidence:'Registro de vocabulario, elecciones y participación; el libro pertenece al niño y su familia.',
    adapt:'Pictogramas, señalamiento, crayones adaptados, huellas y sellos.',
    care:'Materiales atóxicos y sin piezas pequeñas; recortes preparados por adultos y transición coordinada con el equipo psicosocial.',
    articulation:'Servicio DIER, equipo psicosocial e ICBF para la transición.'
  },
  {
    id:'jardin-reclusion', lab:'reclusion', n:'04', title:'El jardín de la cerca alta', dim:'Socioafectiva y comunicativa', age:'0 a 3 años',
    place:'Espacio de primera infancia del servicio DIER.', situation:'Una obra de títeres acompaña a las madres y a sus hijos a imaginar, aprender y construir fortaleza en el contexto de reclusión.',
    question:'¿Cómo pueden los relatos y los animales acompañar la imaginación y la esperanza?',
    purpose:'Compartir una obra de teatro sobre la paciencia, el amor, el conocimiento y los sueños.',
    rectoras:'Literatura oral, juego y arte.', materials:'Títeres de guante o tela, telas para representar el jardín y el cielo, y luz cálida autorizada.',
    start:'Se presenta el jardín y sus personajes ante las madres y los niños.',
    explore:'Los animalitos dialogan y descubren que pueden imaginar y aprender más allá de la cerca.',
    create:'Las familias participan mediante gestos, sonidos y movimientos durante la obra.',
    close:'Los personajes y el público comparten la canción de cierre; las madres pueden mecer a sus hijos.',
    family:'Las madres acompañan y participan con los niños durante la función.',
    duration:'12 a 15 minutos, con pausas.', evidence:'Participación de las familias durante la obra.',
    adapt:'Pausas y participación respetando el ritmo de niñas y niños de diferentes edades.',
    care:'Ingreso de materiales previamente autorizado y acompañamiento de las madres.',
    articulation:'Servicio DIER y establecimiento de reclusión.'
  },
  {
    id:'selva-ludoteca', lab:'ludoteca', n:'01', title:'Selva de susurros: expedición sensorial entre estantes y cuentos', dim:'Comunicativa y socioafectiva', age:'0 a 6 años',
    place:'Sala infantil de biblioteca o ludoteca con tapete y telas, de uso acordado con la institución.',
    situation:'El acceso limitado a libros y la idea de que la biblioteca es solo para quienes saben leer reducen los encuentros tempranos con la lectura.',
    question:'¿Cómo convertir la biblioteca en un lugar acogedor para jugar con libros, voces, texturas y sonidos?',
    purpose:'Acercar a niños y familias a los libros y la tradición oral mediante lectura sensorial y compartida.',
    rectoras:'Literatura y exploración del medio, con juego y arte.', materials:'Telas, libros de cartón y tela, títere de animal, instrumentos suaves, cestos y morrales.',
    start:'Las familias entran por un portal de telas; el títere saluda a cada niño.',
    explore:'Los niños recorren senderos y eligen libros; sus cuidadores leen, señalan y comparten rimas.',
    create:'Cada participante prepara un bolsillo de selva y el grupo compone una retahíla con sonidos.',
    close:'Se guardan los libros, se comparte una despedida suave y se invita a usar la biblioteca.',
    family:'Las familias leen y cantan siguiendo el ritmo del niño y aportan rimas de su cultura.',
    duration:'25 a 35 minutos con pausas.', evidence:'Registro de elecciones, atención, vocalizaciones, señalamiento e interacción; registros visuales con consentimiento.',
    adapt:'Libros táctiles o de alto contraste, apoyos visuales, rincón tranquilo y rimas en lengua materna.',
    care:'Material lavable y sin piezas pequeñas, telas seguras, piso despejado y un adulto por niño.',
    articulation:'Promoción de lectura y programación cultural de la biblioteca.'
  },
  {
    id:'sombras-ludoteca', lab:'ludoteca', n:'02', title:'Linterna mágica: titiriteros de sombras en la ludoteca', dim:'Estética y corporal', age:'3 a 6 años',
    place:'Ludoteca o casa de la cultura con penumbra parcial, pantalla y espacio de movimiento.',
    situation:'Las niñas y los niños necesitan oportunidades para crear sus propias historias y experimentar con el cuerpo, la luz y las sombras.',
    question:'¿Cómo transformar la ludoteca en un teatro donde cada niño cree personajes e historias?',
    purpose:'Promover imaginación, juego dramático, expresión y cooperación mediante una obra colectiva de sombras.',
    rectoras:'Arte y juego, con literatura y exploración del medio.', materials:'Luces LED frías, sábana, siluetas de cartulina, formas precortadas, celofán y telas.',
    start:'En penumbra, los niños descubren la sombra de una mano y exploran sus propias sombras.',
    explore:'Por parejas cambian el tamaño de las sombras y prueban objetos y papeles de colores.',
    create:'Eligen personajes, construyen siluetas e inventan y ensayan una historia en pequeños grupos.',
    close:'Presentan la obra, comparten cómo se sintieron y guardan sus siluetas.',
    family:'Las familias pueden asistir a la función, aportar sonidos y apoyar el montaje.',
    duration:'45 a 60 minutos, con pausa activa.', evidence:'Observación de expresión, narración y cooperación; historias y siluetas; fotografías con consentimiento.',
    adapt:'Luz tenue, acompañamiento adulto, siluetas grandes o con relieve y participación desde silla.',
    care:'Luces LED frías, cables fijados, salidas despejadas, materiales atóxicos y supervisión.',
    articulation:'Programación cultural y recreativa de ludoteca o casa de la cultura.'
  },
  {
    id:'manos-comunidad', lab:'comunidad', n:'01', title:'Rincón de las manos amorosas: saludo, canciones y gestos de bienvenida', dim:'Socioafectiva y corporal', age:'0 a 36 meses y gestantes',
    place:'Sala de cuidado infantil de una comunidad de fe, con luz suave y ventilación.',
    situation:'Durante encuentros comunitarios los niños pequeños pueden permanecer largo tiempo sentados sin propuestas adecuadas a su edad.',
    question:'¿Cómo ofrecer a bebés y cuidadores un espacio de acogida y pertenencia mediante cuerpo, voz y contacto?',
    purpose:'Fortalecer el vínculo y la pertenencia con canciones, arrullos y saludos respetando las creencias de cada familia.',
    rectoras:'Juego, literatura oral, arte y exploración sensorial.', materials:'Tapete lavable, telas, pañuelos, espejos, sonajeros y tarjetas de gestos.',
    start:'Cada familia elige un gesto de bienvenida y participa en una canción de saludo.',
    explore:'Los cuidadores ofrecen caricias y arrullos respetando la respuesta del bebé; exploran pañuelos y espejo.',
    create:'Cada participante inventa un gesto y las familias aportan canciones y palabras de afecto.',
    close:'Se repite el saludo en una despedida y se comparte un momento de calma.',
    family:'Las familias deciden qué compartir y pueden elegir solo observar.',
    duration:'20 a 30 minutos, con flexibilidad.', evidence:'Registro de calma, mirada, vocalizaciones y gestos; imágenes o grabaciones solo con consentimiento.',
    adapt:'Voz y mirada a distancia, reducción de estímulos, espacio de lactancia y respeto de las costumbres familiares.',
    care:'Materiales lavables sin piezas pequeñas ni cordones; sin velas, aceites ni inciensos; dos adultos y cuidador presentes.',
    articulation:'Grupo de niñez y familias de la comunidad, con autorización de sus responsables.'
  },
  {
    id:'semilleros-comunidad', lab:'comunidad', n:'02', title:'Semilleros de gratitud: el amor que nos cuida y cuidamos', dim:'Socioafectiva y cognitiva', age:'4 a 6 años',
    place:'Patio, jardín o terraza comunitaria con sombra, agua y espacio para semilleros.',
    situation:'Los valores de gratitud y cuidado pueden quedar abstractos si no se viven mediante el juego y la exploración.',
    question:'¿Cómo vivir la gratitud y el cuidado mediante la exploración respetando la diversidad de creencias?',
    purpose:'Desarrollar gratitud, cuidado de la vida y cooperación mediante un semillero colectivo.',
    rectoras:'Exploración del medio, juego y arte.', materials:'Semillas sin agroquímicos, materas, tierra, agua, palas plásticas, pinturas y bitácora.',
    start:'Se observa una semilla y el grupo conversa sobre lo que necesita para crecer.',
    explore:'Los niños comparan semillas, tierra y elementos del jardín y practican el riego.',
    create:'Cada niño siembra y decora su matera; el grupo organiza un calendario de cuidado.',
    close:'Quien lo desee comparte algo que agradece; se lavan las manos y se despiden.',
    family:'Las familias aportan materiales, colaboran en el cuidado y comparten sus maneras de agradecer.',
    duration:'40 a 50 minutos; seguimiento semanal de 10 minutos.', evidence:'Bitácora, dibujos y observación de cooperación y cuidado; fotografías solo con consentimiento.',
    adapt:'Jardineras accesibles, herramientas amplias y alternativas de siembra o dibujo según sensibilidad y alergias.',
    care:'Dos adultos, semillas sin tratar, herramientas seguras, revisión del jardín, sombra y lavado de manos.',
    articulation:'Grupo infantil de la comunidad y familias, sin exigir adhesión doctrinal.'
  },
  {
    id:'hilos-rural', lab:'rural', n:'01', title:'Hilos que cuentan: el chumbe grande de nuestra escuela', dim:'Estética y comunicativa', age:'3 a 4 años',
    place:'Salón o corredor de la institución con esteras y un telar comunitario.',
    situation:'El tejido y la lengua inga son saberes vivos que pueden acercarse a los niños mediante la participación de las tejedoras y docentes bilingües.',
    question:'¿Cómo acercar a los niños al tejido y a la palabra de sus mayores mediante el juego?',
    purpose:'Explorar hilos, colores y ritmos, fortalecer la oralidad bilingüe y el vínculo con las tejedoras.',
    rectoras:'Arte, juego, literatura oral y exploración del medio.', materials:'Hilos de colores, telarcitos de cartón, tiras de tela, telar grande, canastos y esteras.',
    start:'Una tejedora saluda en inga y español y muestra su tejido; el grupo pasa un ovillo de mano en mano.',
    explore:'Los niños comparan colores, trenzan telas y repiten patrones acompañados por las tejedoras.',
    create:'Cada niño teje una tira de memoria; entre todos unen las tiras en el chumbe grande.',
    close:'Se muestra la obra y la tejedora comparte una palabra o relato; despedida bilingüe.',
    family:'Las tejedoras, madres y abuelas deciden voluntariamente qué compartir y en qué lengua.',
    duration:'35 a 45 minutos, en una o dos sesiones.', evidence:'Registro de colores, patrones, vocabulario e interacción, con autorización para fotos o grabaciones.',
    adapt:'Hilos gruesos, telar más grande, telas suaves y participación en la lengua preferida.',
    care:'Hilos de hasta 50 cm, supervisión constante, sin agujas y tijeras solo para adultos.',
    articulation:'Institución etnoeducativa, docentes bilingües y autoridades del cabildo.'
  },
  {
    id:'minga-rural', lab:'rural', n:'02', title:'Minga de semillas: los pequeños guardianes de la chagra', dim:'Cognitiva y socioafectiva', age:'5 a 6 años',
    place:'Chagra autorizada de la institución o de una familia; alternativa en el patio.',
    situation:'La chagra transmite saberes comunitarios y no debe reducirse a una huerta escolar sin reconocer su sentido cultural.',
    question:'¿Cómo aprender con los mayores en la chagra y valorar la semilla, la tierra y la minga?',
    purpose:'Explorar, sembrar y cuidar colectivamente valorando los saberes inga sobre la tierra y la alimentación.',
    rectoras:'Exploración del medio, juego, literatura oral y arte.', materials:'Semillas aportadas por familias, herramientas sin filo, canastos, regaderas, lupas y cuaderno.',
    start:'Un mayor orienta un saludo bilingüe y explica cómo se cuida la chagra.',
    explore:'En grupos pequeños se observan hojas, tierra, semillas e insectos junto a un mayor.',
    create:'Los niños siembran según sus capacidades y elaboran un mapa y tarjetas de semillas.',
    close:'Si la comunidad lo decide, se comparte alimento y un relato; se acuerda el cuidado del surco.',
    family:'Mayores y familias orientan la minga y deciden voluntariamente qué saberes compartir.',
    duration:'60 a 90 minutos; seguimiento semanal de 15 minutos.', evidence:'Cuaderno de dibujos y observación; registros visuales o sonoros solo con autorización comunitaria.',
    adapt:'Ruta accesible, tareas variadas, guantes y acompañamiento en la lengua preferida.',
    care:'Revisión de la ruta, un adulto por cinco niños, herramientas seguras, agua, botiquín y autorización de acudientes.',
    articulation:'Institución etnoeducativa, docentes bilingües, cabildo y familias.'
  }
];

experienciasAdicionales.push(...experienciasAdicionales.filter(x => x.lab === 'ludoteca').map(x => ({
  ...x, id: x.id.replace('-ludoteca', '-cultura'), lab: 'cultura'
})));

experienciasAdicionales.push({
  id:'diversidad-ludoteca', lab:'ludoteca', section:'cultura', n:'03', title:'14.ª Fiesta de la Diversidad Cultural', dim:'Identidad y expresión cultural', age:'Niñas, niños y personas adultas',
  place:'Parque de los Deseos, Medellín.',
  situation:'El 24 y 25 de octubre de 2026 se realizó la 14.ª Fiesta de la Diversidad Cultural, un evento de la Alcaldía de Medellín con entrada libre.',
  question:'¿Cómo pueden el juego y las experiencias culturales favorecer la identidad, la expresión y el reconocimiento del entorno?',
  purpose:'Reconocer las oportunidades de expresión, juego e identidad que ofrece la participación infantil en la diversidad cultural.',
  rectoras:'Juego, arte y exploración del medio.', materials:'Los materiales dependen de cada taller o actividad.',
  start:'La fiesta se realizó durante dos días, de 10:00 a. m. a medianoche, con entrada libre.',
  explore:'La programación incluyó más de 30 actividades para niños y adultos: conciertos, talleres, juegos y una muestra de artesanías indígenas.',
  create:'El domingo 25 se anunciaron las experiencias infantiles Hilos mágicos, Quitapesares, La ciudad que soñamos y ¡Así soy yo!',
  close:'Los juegos tradicionales y talleres estuvieron disponibles para la infancia ambos días.',
  family:'La programación estuvo dirigida a niños y adultos.',
  duration:'24 y 25 de octubre de 2026, de 10:00 a. m. a medianoche.', evidence:'Imagen compartida de la Fiesta de la Diversidad Cultural.',
  adapt:'La información compartida no especifica adaptaciones para las actividades.',
  care:'Se recomienda el acompañamiento de una persona adulta y seguir las indicaciones de cada actividad.',
  articulation:'Alcaldía de Medellín y programación cultural del Parque de los Deseos.'
});
