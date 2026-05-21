export const navLinks = [
  { href: '#inici', label: 'Inici' },
  { href: '#historia', label: 'Història' },
  { href: '#serveis', label: 'Què Fem' },
  { href: '#repertori', label: 'Repertori' },
  { href: '#galeria', label: 'Galeria' },
];

export const timelineItems = [
  {
    year: 'Els Inicis',
    text: 'Ens vam ajuntar amb quatre instruments, moltes ganes i la idea de fer gaudir al públic. Els primers assajos, les primeres notes i els primers "bolos" pel barri.',
  },
  {
    year: 'Creixem',
    text: 'A poc a poc la família va anar creixent. Vam incorporar nous músics, nous instruments i vam començar a voltar per tota la província animant festes majors.',
  },
  {
    year: '+10 Anys',
    text: "Avui dia, portem més de 10 anys d'història. Hem millorat el show, hem ampliat el repertori, però mantenim la mateixa essència del primer dia: liar-la on anem.",
  },
];

export const services = [
  {
    title: 'Cercaviles i Passacarrers',
    description: "L'especialitat de la casa. Correbars, festes majors, rues de Carnaval... Anem amunt i avall fent moure a tothom pel carrer sense parar.",
    icon: 'spark',
  },
  {
    title: 'Actuacions en Estàtic',
    description: "Un show tancat d'entre 1 i 1 hora i mitja. Pugem a un escenari o a la plaça del poble amb coreografies i molta interacció amb el públic.",
    icon: 'plus',
  },
  {
    title: 'Bodes i Actes Privats',
    description: "Vols donar una sorpresa als nuvis? Un comiat de solter diferent? Festes d'aniversari? Ens dius on i quan, i allà estem fent sarau.",
    icon: 'heart',
  },
];

export const repertoireItems = [
  { title: 'Popurris de Festa Major', description: 'Els clàssics que no poden faltar' },
  { title: 'Temacles Comercials', description: 'Lo més nou de la ràdio a ritme de vent' },
  { title: 'Rock i Ska', description: 'Per quan toca saltar una mica més fort' },
  { title: 'Música Infantil', description: 'Popurris especials per a la canalla' },
];

const makePlaceholder = (label: string, size: 'thumb' | 'large', color: string, textColor = '555555') => {
  const width = size === 'thumb' ? 400 : 800;
  const height = size === 'thumb' ? 400 : 600;
  const fontSize = size === 'thumb' ? 20 : 30;

  return `data:image/svg+xml;charset=UTF-8,%3Csvg%20width%3D%22${width}%22%20height%3D%22${height}%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Crect%20width%3D%22100%25%22%20height%3D%22100%25%22%20fill%3D%22%23${color}%22%2F%3E%3Ctext%20x%3D%2250%25%22%20y%3D%2250%25%22%20font-size%3D%22${fontSize}%22%20text-anchor%3D%22middle%22%20fill%3D%22%23${textColor}%22%3E${encodeURIComponent(label)}%3C%2Ftext%3E%3C%2Fsvg%3E`;
};

export const galleryItems = [
  { label: 'Foto Guirigalls 1', alt: 'Actuació Guirigalls', color: 'dddddd', textColor: '555555' },
  { label: 'Foto Guirigalls 2', alt: 'Festa i Instruments', color: 'cccccc', textColor: '555555' },
  { label: 'Foto Guirigalls 3', alt: 'Músics en directe', color: 'bbbbbb', textColor: '333333' },
  { label: 'Foto Guirigalls 4', alt: 'El públic gaudint', color: 'aaaaaa', textColor: '333333' },
].map((item) => ({
  ...item,
  thumb: makePlaceholder(item.label, 'thumb', item.color, item.textColor),
  large: makePlaceholder(item.label, 'large', item.color, item.textColor),
}));

export const contact = {
  email: 'xaranga.guirigalls@gmail.com',
  area: 'Tarragona i província (principalment)',
  instagramUrl: 'https://www.instagram.com/xaranga_guirigalls',
  instagramLabel: '@xaranga_guirigalls',
};
