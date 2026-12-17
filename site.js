'use strict';

const platformGuides = {
  mac: {
    label: 'macOS · Apple Silicon',
    button: 'Download for Mac',
    install: 'When the download finishes, open the DMG and move Sakhi to Applications.',
    alternatives: { zip: 'When the download finishes, extract the ZIP and move Sakhi to Applications.' },
    open: 'Open Sakhi from Applications. Its Island appears at the top of your screen. Allow microphone or screen recording access when you use those features.',
    startup: 'To launch at sign-in, go to System Settings → General → Login Items & Extensions. Add Sakhi under Open at Login.',
  },
  windows: {
    label: 'Windows · x64',
    button: 'Download for Windows',
    install: 'When the download finishes, open the EXE and follow the installer.',
    alternatives: { msi: 'When the download finishes, open the MSI and follow the installer.' },
    open: 'Open Sakhi from the Start menu. Its Island appears at the top of your screen.',
    startup: 'To launch at sign-in, open Sakhi Settings → General and turn on Start with Windows.',
  },
  linux: {
    label: 'Linux · x64',
    button: 'Download for Linux',
    install: 'When the download finishes, move the AppImage to a folder you’ll keep. Use its file properties to allow execution.',
    alternatives: { deb: 'When the download finishes, open the DEB with your software installer and install Sakhi.' },
    open: 'Open the AppImage. The Sakhi Island appears at the top of your screen.',
    openDeb: 'Open Sakhi from the application menu. Its Island appears at the top of your screen.',
    startup: 'To launch at sign-in, add Sakhi in your desktop’s Startup Applications. For AppImage, select the saved executable file.',
  },
};

function detectDesktop() {
  const userAgent = navigator.userAgent;
  if (/Android|iPhone|iPad|Mobile/i.test(userAgent) || (/Mac/i.test(navigator.platform) && navigator.maxTouchPoints > 1)) return null;
  const platform = navigator.userAgentData?.platform || navigator.platform;
  if (/^win/i.test(platform)) return 'windows';
  if (/^mac/i.test(platform)) return 'mac';
  if (/^linux/i.test(platform) && !/CrOS/i.test(userAgent)) return 'linux';
  return null;
}

const heroDownload = document.querySelector('#hero-download');
const detected = detectDesktop();
if (detected) {
  const preferredLink = document.querySelector(`.download-action[data-download="${detected}"]`);
  heroDownload.href = preferredLink.href;
  heroDownload.dataset.download = detected;
  heroDownload.toggleAttribute('data-unsigned', preferredLink.hasAttribute('data-unsigned'));
  heroDownload.querySelector('span').textContent = platformGuides[detected].button;
  preferredLink.closest('.download-card').classList.add('is-recommended');
} else {
  document.querySelector('#other-downloads').hidden = true;
}

const guide = document.querySelector('#setup-dialog');
const platformLabel = document.querySelector('#setup-platform');
const title = document.querySelector('#step-title');
const description = document.querySelector('#step-description');
const detail = document.querySelector('#step-detail');
const symbol = document.querySelector('#step-symbol');
const download = document.querySelector('#start-download');
const filename = document.querySelector('#download-filename');
const downloadStatus = document.querySelector('#download-status');
const transfer = document.querySelector('#download-transfer');
const features = document.querySelector('#download-features');
const back = document.querySelector('#previous-step');
const next = document.querySelector('#next-step');
const progress = [...guide.querySelectorAll('.step-progress span')];
let steps = [];
let currentStep = 0;
let downloadRequested = false;
const featureSlides = [
  ['Talk and take action', 'Ask a question or open an app from the Island.', '#i-mic'],
  ['Read your screen', 'Read text locally or ask a model about an image.', '#i-scan'],
  ['Capture your ideas', 'Dictate with Wispr Flow and turn a transcript into notes.', '#i-clip'],
];
const slideButtons = [...guide.querySelectorAll('[data-feature-slide]')];

function showFeatureSlide(index) {
  const [heading, text, icon] = featureSlides[index];
  document.querySelector('#slide-title').textContent = heading;
  document.querySelector('#slide-description').textContent = text;
  document.querySelector('#slide-icon').setAttribute('href', icon);
  slideButtons.forEach((button, slide) => button.setAttribute('aria-pressed', String(slide === index)));
}

function renderStep() {
  const step = steps[currentStep];
  platformLabel.textContent = `${step.platform} · Step ${currentStep + 1} of ${steps.length}`;
  title.textContent = step.title;
  description.textContent = step.description;
  detail.textContent = step.detail ?? '';
  symbol.setAttribute('href', step.icon);
  features.hidden = currentStep !== 0;
  back.hidden = currentStep === 0;
  next.textContent = currentStep === steps.length - 1 ? 'Done' : 'Next';
  next.disabled = currentStep === 0 && !downloadRequested;
  progress.forEach((segment, index) => segment.classList.toggle('is-current', index <= currentStep));
  title.focus();
}

function openGuide(link) {
  const platform = platformGuides[link.dataset.download];
  const format = link.dataset.format;
  download.href = link.href;
  filename.textContent = decodeURIComponent(new URL(link.href).pathname.split('/').at(-1));
  downloadRequested = false;
  download.textContent = 'Start download';
  downloadStatus.textContent = 'Ready to download';
  transfer.hidden = true;
  steps = [
    {
      platform: platform.label,
      title: 'Download Sakhi',
      description: platform.alternatives[format] ?? platform.install,
      detail: link.hasAttribute('data-unsigned') ? 'This package is unsigned. Microsoft Defender SmartScreen may warn or block it.' : '',
      icon: '#i-down',
    },
    {
      platform: platform.label,
      title: 'Open Sakhi and set up startup',
      description: format === 'deb' ? platform.openDeb : platform.open,
      detail: platform.startup,
      icon: '#i-power',
    },
    {
      platform: platform.label,
      title: 'You’re all set',
      description: 'Click the Island to see what Sakhi can do, or say “Hey Sakhi” to get started.',
      detail: 'If you enabled startup, the Island will appear when you next sign in.',
      icon: '#i-check',
    },
  ];
  currentStep = 0;
  showFeatureSlide(0);
  guide.showModal();
  renderStep();
}

if (typeof guide.showModal === 'function') {
  for (const link of document.querySelectorAll('[data-download]')) {
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.defaultPrevented) return;
      event.preventDefault();
      openGuide(link);
    });
  }
  download.addEventListener('click', () => {
    downloadRequested = true;
    download.textContent = 'Download again';
    downloadStatus.textContent = 'Download requested';
    transfer.hidden = false;
    next.disabled = false;
  });
  back.addEventListener('click', () => {
    currentStep -= 1;
    renderStep();
  });
  next.addEventListener('click', () => {
    if (currentStep === steps.length - 1) {
      guide.close();
      return;
    }
    currentStep += 1;
    renderStep();
  });
  document.querySelector('#close-setup').addEventListener('click', () => guide.close());
  for (const button of slideButtons) {
    button.addEventListener('click', () => showFeatureSlide(Number(button.dataset.featureSlide)));
  }
}
