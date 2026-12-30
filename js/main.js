// ใส่ช่องทางติดต่อตรงนี้ ช่องที่เว้นว่างไว้จะไม่แสดงบนเว็บ
const CONTACT = {
  line: 'lordchad1911',      // LINE ID บัญชีส่วนตัว ไม่ต้องใส่ @
  phone: '065-8573084',     // เบอร์โทร เช่น '081-234-5678'
  email: 'don.gon181@gmail.com',     // อีเมล
  github: '',    // ลิงก์เต็ม เช่น 'https://github.com/ชื่อผู้ใช้'
  facebook: ''   // ลิงก์เต็ม
};

const CHANNELS = [
  { key: 'line', label: 'LINE', href: (v) => 'https://line.me/ti/p/~' + encodeURIComponent(v), external: true },
  { key: 'phone', label: 'โทร', href: (v) => 'tel:' + v.replace(/[^\d+]/g, '') },
  { key: 'email', label: 'อีเมล', href: (v) => 'mailto:' + v },
  { key: 'github', label: 'GitHub', href: (v) => v, external: true },
  { key: 'facebook', label: 'Facebook', href: (v) => v, external: true }
];

const list = document.getElementById('contact-list');

CHANNELS.forEach((channel) => {
  const value = CONTACT[channel.key].trim();
  if (!value) return;

  const label = document.createElement('span');
  label.textContent = channel.label;

  const detail = document.createElement(channel.href ? 'a' : 'strong');
  detail.textContent = value.replace(/^https?:\/\/(www\.)?/, '');
  if (channel.href) detail.href = channel.href(value);
  if (channel.external) {
    detail.target = '_blank';
    detail.rel = 'noopener';
  }

  const item = document.createElement('li');
  item.append(label, detail);
  list.append(item);
});

document.getElementById('contact-empty').hidden = list.children.length > 0;

// คลิกภาพผลงานเพื่อดูภาพเต็ม
const modalElement = document.getElementById('shot-modal');
const modalImage = document.getElementById('shot-image');
const modalTitle = document.getElementById('shot-title');

document.querySelectorAll('.shot').forEach((button) => {
  button.addEventListener('click', () => {
    modalImage.src = button.dataset.full;
    modalImage.alt = button.querySelector('img').alt;
    modalTitle.textContent = button.dataset.title;
    bootstrap.Modal.getOrCreateInstance(modalElement).show();
  });
});
