'use strict';
document.documentElement.classList.add('js-ready');
const byId = (id) => document.getElementById(id);
const menuToggle = byId('menu-toggle');
const nav = byId('primary-nav');
menuToggle.hidden = false;
function closeMenu() { nav.classList.remove('is-open'); menuToggle.setAttribute('aria-expanded', 'false'); }
menuToggle.addEventListener('click', () => { const opened = nav.classList.toggle('is-open'); menuToggle.setAttribute('aria-expanded', String(opened)); });
nav.addEventListener('click', (event) => { if (event.target.closest('a')) closeMenu(); });
document.addEventListener('keydown', (event) => { if (event.key === 'Escape' && nav.classList.contains('is-open')) { closeMenu(); menuToggle.focus(); } });
// Every architecture panel is an illustrative, local-only workflow.
const architectureTabs = byId('architecture-tabs');
architectureTabs.hidden = false;
const architectures = {
  discord: { file: 'workflow.discord', nodes: [['Discord gateway','Slash command'],['Bot runtime','Permissions & state'],['Data / services','Queues & workflows']], core:['BOT','WORKFLOW'], lines: [['event','validate permissions'],['handler','resolve command'],['response','update member interface']] },
  web: { file: 'workflow.web', nodes: [['Web interface','User interaction'],['Application API','Validate & route'],['Data layer','Read or update state']], core:['WEB','WORKFLOW'], lines: [['request','validate user input'],['api','apply application logic'],['interface','render result']] },
  ai: { file: 'workflow.ai', nodes: [['Prompt UI','User request'],['AI adapter','Provider selection'],['Model & context','Hosted or local options']], core:['AI','WORKFLOW'], lines: [['prompt','apply context and limits'],['provider','route approved request'],['response','display result']] }
};
function selectArchitecture(key) {
  const data = architectures[key];
  if (!data) return;
  architectureTabs.querySelectorAll('button').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.architecture === key)));
  data.nodes.forEach((node,i) => {
    byId('architecture-node-' + (i+1)).textContent = node[0];
    byId('architecture-sub-' + (i+1)).textContent = node[1];
  });
  const title = byId('architecture-core-title');
  title.replaceChildren(document.createTextNode(data.core[0]), document.createElement('br'), document.createTextNode(data.core[1]));
  byId('architecture-file').textContent = data.file;
  const output = byId('architecture-output');
  output.replaceChildren(...data.lines.map(([token,detail],i) => {
    const line = document.createElement('div'), number = document.createElement('span'), words = document.createElement('span'), label = document.createElement('span');
    number.className = 'code-num'; number.textContent = '0'+(i+1); label.className = 'code-token'; label.textContent = token;
    words.append(label, document.createTextNode(' → '+detail)); line.append(number,words); return line;
  }));
}
architectureTabs.querySelectorAll('button').forEach(button => button.addEventListener('click', () => selectArchitecture(button.dataset.architecture)));
const filters = byId('project-filters');
const cards = Array.from(document.querySelectorAll('.project-card'));
const chips = Array.from(filters.querySelectorAll('button'));
const filterCount = byId('filter-count');
filters.hidden = false;
function filterProjects(filter) {
  let count = 0;
  for (const card of cards) { const visible = filter === 'all' || card.dataset.category.split(' ').includes(filter); card.hidden = !visible; if (visible) count++; }
  for (const chip of chips) chip.setAttribute('aria-pressed', String(chip.dataset.filter === filter));
  filterCount.textContent = `${count} project${count === 1 ? '' : 's'} shown`;
}
for (const chip of chips) chip.addEventListener('click', () => filterProjects(chip.dataset.filter));
filterProjects('all');
const demoControls = byId('demo-controls');
demoControls.hidden = false;
const chatLog = byId('chat-log');
const initialChat = chatLog.firstElementChild.cloneNode(true);
const commandInput = byId('command');
const responses = new Map([
  ['/help', 'Demo commands: /help, /ticket, /queue, and /ping. These show local examples only.'],
  ['/ticket', 'Example: a private support ticket would be created for the member and authorized support staff. No actual channel was created.'],
  ['/queue', 'Example queue: 1. Your authorized audio file · 2. Your original audio project. No audio is loaded or played in this demo.'],
  ['/ping', 'Demo response: the local interface is responsive. No Discord gateway or API was contacted.'],
]);
function addChat(who, message, user = false) {
  const item = document.createElement('p'); item.className = 'chat-line';
  const avatar = document.createElement('span'); avatar.className = 'bot-avatar' + (user ? ' user-avatar' : ''); avatar.textContent = user ? 'Y' : 'C'; avatar.setAttribute('aria-hidden','true');
  const body = document.createElement('span'); const heading = document.createElement('strong'); heading.textContent = who;
  body.append(heading, document.createElement('br'), document.createTextNode(message)); item.append(avatar, body); chatLog.append(item);
  while (chatLog.children.length > 25) chatLog.firstElementChild.remove();
  chatLog.scrollTop = chatLog.scrollHeight;
}
function runCommand(command) {
  const value = command.trim().toLowerCase();
  if (!value) return;
  addChat('You', command.trim().slice(0, 80), true);
  addChat('Demo bot', responses.get(value) || 'This command is not part of the local demo. Try /help.');
}
demoControls.querySelectorAll('[data-command]').forEach(button => button.addEventListener('click', () => runCommand(button.dataset.command)));
byId('command-form').addEventListener('submit', event => { event.preventDefault(); runCommand(commandInput.value); commandInput.value = ''; commandInput.focus(); });
byId('reset-demo').addEventListener('click', () => { chatLog.replaceChildren(initialChat.cloneNode(true)); commandInput.value = ''; commandInput.focus(); });
const projectType = byId('project-type');
document.querySelectorAll('[data-service]').forEach(link => link.addEventListener('click', () => { projectType.value = link.dataset.service; projectType.dispatchEvent(new Event('input', {bubbles:true})); }));
const inquiryForm = byId('inquiry-form');
inquiryForm.hidden = false;
const draftPanel = byId('draft-panel');
const draft = byId('draft');
const formStatus = byId('form-status');
const openEmail = byId('open-email');
const description = byId('description');
const descriptionCount = byId('description-count');
function updateDescriptionCount() { descriptionCount.textContent = description.value.length + ' / 700 characters'; }
description.addEventListener('input', updateDescriptionCount);
updateDescriptionCount();
const nameInput = byId('name');
const projectURL = byId('project-url');
function clearDraft() {
  draftPanel.hidden = true; draft.value = ''; openEmail.href = 'mailto:lowtidecoder@proton.me'; formStatus.textContent = '';
}
inquiryForm.addEventListener('input', () => {
  nameInput.setCustomValidity(''); description.setCustomValidity(''); projectURL.setCustomValidity('');
  if (!draftPanel.hidden) { clearDraft(); formStatus.textContent = 'Details changed. Prepare a new draft when ready.'; }
});
inquiryForm.addEventListener('submit', (event) => {
  event.preventDefault();
  nameInput.setCustomValidity(nameInput.value.trim() ? '' : 'Please enter your name.');
  description.setCustomValidity(description.value.trim().length >= 15 ? '' : 'Please describe the project using at least 15 characters.');
  let validURL = true;
  if (projectURL.value.trim()) {
    try { validURL = ['http:', 'https:'].includes(new URL(projectURL.value.trim()).protocol); } catch { validURL = false; }
  }
  projectURL.setCustomValidity(validURL ? '' : 'Please enter an HTTP or HTTPS project link.');
  if (!inquiryForm.reportValidity()) return;
  const details = [
    'Hi LowTideCoder,', '', 'I would like to discuss a software project.', '',
    `Name: ${nameInput.value.trim()}`,
    `Contact email: ${byId('email').value.trim()}`,
    `Project type: ${projectType.value}`,
    `Budget: ${byId('budget').value}`,
    `Desired timeline: ${byId('timeline').value.trim() || 'Not decided'}`,
    `Existing link: ${projectURL.value.trim() || 'None supplied'}`,
    '', 'Project details:', description.value.trim(), '', 'Thanks!'
  ];
  const body = details.join('\n');
  draft.value = body;
  openEmail.href = 'mailto:lowtidecoder@proton.me?subject=' + encodeURIComponent('Project inquiry: ' + projectType.value) + '&body=' + encodeURIComponent(body);
  draftPanel.hidden = false;
  formStatus.textContent = 'Draft ready for review. Nothing has been sent.';
  draft.focus();
});
byId('copy-draft').addEventListener('click', async () => {
  try {
    if (!navigator.clipboard || !window.isSecureContext) throw new Error('Clipboard API unavailable');
    await navigator.clipboard.writeText(draft.value);
    formStatus.textContent = 'Draft copied. Nothing has been sent.';
  } catch {
    draft.focus(); draft.select(); formStatus.textContent = 'Select Copy on your device to copy the highlighted draft.';
  }
});
