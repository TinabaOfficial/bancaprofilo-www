import { originalLegalSection, regulationLabel } from './footer-legal-sections';

/** Approved second-person wording; amounts, deadlines, conditions and contacts stay unchanged. */
export const complaintsCopyChanges = [
  ['Il cliente può presentare un reclamo formale', 'Puoi presentare un reclamo formale'],
  ['Per sapere come rivolgersi all’Arbitro si può consultare il sito internet', 'Per sapere come rivolgerti all’Arbitro puoi consultare il sito internet'],
  ['conciliazionePer sapere come rivolgersi al Conciliatore consultare il sito internet', 'conciliazione. Per sapere come rivolgerti al Conciliatore, consulta il sito internet'],
  ['Il diritto di ricorrere all’ACF', 'Il tuo diritto di ricorrere all’ACF'],
  ['stragiudizialeUtilizzare la modulistica disponibile su', 'stragiudiziale. Utilizza la modulistica disponibile su'],
  ['finanziariaIl Regolamento del Conciliatore Bancario Finanziario può essere consultato sul sito', 'finanziaria. Puoi consultare il Regolamento del Conciliatore Bancario Finanziario sul sito'],
  ['Operazione effettuata tramite carta Nexi o American Express?', 'Hai effettuato un’operazione tramite carta Nexi o American Express?'],
] as const;

export function presentComplaints(source: string): string {
  for (const [before, after] of complaintsCopyChanges) source = source.replaceAll(before, after);
  const blocks = [...source.matchAll(/<section class="ft-source-block">[\s\S]*?<\/section>/g)].map(match => match[0]);
  const index = (id: number) => {
    const position = blocks.findIndex(block => block.includes(`id="sezione-${id}"`));
    if (position < 0) throw new Error(`Sezione Reclami mancante: ${id}`);
    return position;
  };
  const inner = (block: string) => block.replace(/^<section class="ft-source-block">/, '').replace(/<\/section>$/, '');
  const step = (id: number) => `<section class="ft-complaints-step">${inner(blocks[index(id)]).replaceAll('<h2 ', '<h3 ').replaceAll('</h2>', '</h3>')}</section>`;
  const resolution = `<section class="ft-complaints-resolution">${inner(blocks[index(10)]).replaceAll('<h2 ', '<h3 ').replaceAll('</h2>', '</h3>')}${inner(blocks[index(10) + 1]).replaceAll('<h2 ', '<h4 ').replaceAll('</h2>', '</h4>')}</section>`;
  const cards = `<section class="ft-complaints-card">${inner(blocks[index(7)]).replaceAll('<h2 ', '<h3 ').replaceAll('</h2>', '</h3>')}${inner(blocks[index(7) + 1])}${inner(blocks[index(8)]).replaceAll('<h2 ', '<h4 ').replaceAll('</h2>', '</h4>')}</section>`;
  const topic = (id: number, contents: string) => `<section class="ft-source-block ft-complaints-topic">${inner(blocks[index(id)])}${inner(blocks[index(id) + 1])}${contents}</section>`;
  return blocks[0]
    + topic(1, step(2) + step(3) + resolution)
    + topic(4, step(5) + step(6) + cards)
    + `<section class="ft-source-block ft-complaints-topic">${inner(blocks[index(14)])}</section>`;
}

type FooterPresentationPage = { kind: string; slug: string; html: string; anchors: string[][] };
type FooterPresentation = { html: string; anchors: string[][]; buttons: boolean };
const sourceBlocks = (source: string) => [...source.matchAll(/<section class="ft-source-block">[\s\S]*?<\/section>/g)].map(match => match[0]);
const unwrapBlock = (block: string) => block.replace(/^<section class="ft-source-block">/, '').replace(/<\/section>$/, '');
const subordinate = (source: string) => source.replaceAll('<h2 ', '<h3 ').replaceAll('</h2>', '</h3>');
const topicSection = (body: string) => `<section class="ft-topic-section">${body}</section>`;
const uiHeading = (id: string, label: string) => `<h2 id="${id}" data-footer-ui-heading>${label}</h2>`;
function headingParts(source: string) {
  const headings = [...source.matchAll(/<h2\b[^>]*>[\s\S]*?<\/h2>/g)];
  return headings.map((heading, index) => source.slice(heading.index!, headings[index + 1]?.index ?? source.length));
}

export function presentFooter(page: FooterPresentationPage): FooterPresentation {
  let html = page.html;
  let anchors = page.anchors;
  let buttons = true;
  if (page.kind === 'complaints') {
    html = presentComplaints(html);
    anchors = [...anchors.filter(([id]) => ['sezione-1', 'sezione-4'].includes(id)), ['sezione-14', 'Link Utili']];
  } else if (page.kind === 'security') {
    const blocks = sourceBlocks(html);
    html = blocks[0]
      + topicSection(unwrapBlock(blocks[1]) + blocks.slice(2, 4).map(unwrapBlock).join('') + blocks.slice(4, 7).map(block => subordinate(unwrapBlock(block))).join(''))
      + topicSection(unwrapBlock(blocks[7]) + subordinate(unwrapBlock(blocks[8])))
      + topicSection(unwrapBlock(blocks[9]) + unwrapBlock(blocks[10]));
    anchors = [['sezione-1', 'Riconoscere le frodi'], ['sezione-5', 'Proteggerti'], ['sezione-10', 'In caso di attacco'], ['account-app', 'Account e App']];
  } else if (page.kind === 'manual') {
    const blocks = sourceBlocks(html);
    html = blocks[0] + headingParts(unwrapBlock(blocks[1])).map(topicSection).join('');
  } else if (page.kind === 'guide') {
    const blocks = sourceBlocks(html);
    if (page.slug.endsWith('/pos')) {
      const phase = (start: number, end: number) => topicSection(blocks.slice(start, end).map((block, index) => index ? subordinate(block) : block).join(''));
      html = blocks[0] + phase(1, 3) + phase(3, 7) + phase(7, 9);
      anchors = [['sezione-1', 'Accesso e punto cassa'], ['sezione-3', 'Richiedere un pagamento'], ['sezione-7', 'Verificare gli incassi']];
    } else html = blocks[0] + blocks.slice(1).map(block => topicSection(block)).join('');
  } else if (page.kind === 'cookies') {
    const parts = headingParts(unwrapBlock(sourceBlocks(html)[0]));
    html = topicSection(parts[0]).replace('<section class="ft-topic-section">', '<section class="ft-topic-section" id="preferenze">')
      + topicSection(uiHeading('tipologie', 'Tipologie di cookie') + subordinate(parts.slice(1, 4).join('')))
      + topicSection(uiHeading('provenienza', 'Provenienza dei cookie') + subordinate(parts.slice(4, 6).join('')));
    anchors = [['sezione-1', 'Che cosa sono i cookie'], ['tipologie', 'Tipologie di cookie'], ['provenienza', 'Provenienza dei cookie']];
  } else if (page.kind === 'regulations') {
    const blocks = sourceBlocks(html);
    html = blocks[0]
      + topicSection(uiHeading('per-argomento', 'Regolamenti per argomento') + subordinate(unwrapBlock(blocks[1])))
      + topicSection(unwrapBlock(blocks[2]) + subordinate(unwrapBlock(blocks[3])));
    anchors = [['per-argomento', 'Regolamenti per argomento'], ['sezione-12', 'Promozioni concluse']];
  } else if (page.kind === 'transparency') {
    const paragraphs = [...html.matchAll(/<p\b[^>]*>[\s\S]*?<\/p>/g)].map(match => match[0]);
    const groups: Record<string, string[]> = { servizi: [], guide: [], deposito: [], amex: [] };
    let group = 'servizi';
    let amex = false;
    for (const paragraph of paragraphs.slice(1)) {
      const text = paragraph.replace(/<[^>]*>/g, '');
      if (text.startsWith('Di seguito i documenti informativi') && text.includes('American Express')) { amex = true; group = 'amex'; }
      if (paragraph.startsWith('<p class="ft-download">')) {
        group = amex ? 'amex' : text.startsWith('Conto Deposito') ? 'deposito'
          : /Guida|parole semplici|diritti dei consumatori/.test(text) ? 'guide' : 'servizi';
      }
      groups[group].push(paragraph);
    }
    const topics = [['servizi', 'Prodotti e servizi'], ['guide', 'Guide e diritti'], ['deposito', 'Conto Deposito'], ['amex', 'American Express']];
    html = `<div id="voce1">${paragraphs[0]}</div>` + topics.map(([id, label]) => topicSection(uiHeading(id, label) + groups[id].join(''))).join('');
    anchors = topics;
  } else if (page.kind === 'regulation') {
    anchors = anchors.map(([id, label]) => [id, regulationLabel(label)]);
    html = html.replace(/(<summary><h2>)([\s\S]*?)(<\/h2><\/summary>)/g, (_, before, label, after) => before + regulationLabel(label) + after);
    // Each item is a complete regulation; large annual archives retain a compact directory.
    buttons = anchors.length <= 8;
  } else if (page.kind === 'legal') {
    html = html.replace(originalLegalSection('voce3'), '').replace(originalLegalSection('voce4'), '');
    anchors = anchors.filter(([id]) => !['voce3', 'voce4'].includes(id));
  }
  if (['legal', 'regulation'].includes(page.kind)) {
    html = html.replace(/<details\b/g, '<details class="ft-topic-section"');
  }
  return { html, anchors, buttons };
}
