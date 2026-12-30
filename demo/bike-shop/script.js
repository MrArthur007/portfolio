// รายการซ่อม: แก้ชื่อ ราคา (บาท) และเวลา (นาที) ได้ที่นี่
const SERVICES = [
  { id: 'brake', name: 'ตั้งเบรก', price: 150, minutes: 30 },
  { id: 'gear', name: 'ตั้งเกียร์', price: 150, minutes: 30 },
  { id: 'chain', name: 'ล้างและหยอดโซ่', price: 120, minutes: 20 },
  { id: 'wheel', name: 'ตั้งล้อให้ตรง', price: 200, minutes: 40 },
  { id: 'tire', name: 'ปะยาง', price: 100, minutes: 20 },
  { id: 'seat', name: 'ปรับเบาะ', price: 50, minutes: 10 }
];

const selected = new Set();
const list = document.getElementById('service-list');
const spots = document.querySelectorAll('.spot');
const copyButton = document.getElementById('copy');
const copyStatus = document.getElementById('copy-status');
const copyText = document.getElementById('copy-text');

SERVICES.forEach((service) => {
  const item = document.createElement('li');
  item.innerHTML = `<label><input type="checkbox" value="${service.id}"><span>${service.name}</span><span>${service.price} บาท</span></label>`;
  item.querySelector('input').addEventListener('change', () => toggle(service.id));
  list.append(item);
});

spots.forEach((spot) => spot.addEventListener('click', () => toggle(spot.dataset.id)));

function toggle(id) {
  if (selected.has(id)) selected.delete(id);
  else selected.add(id);
  copyStatus.textContent = '';
  copyText.hidden = true;
  render();
}

function summary() {
  const items = SERVICES.filter((service) => selected.has(service.id));
  return {
    items,
    price: items.reduce((sum, service) => sum + service.price, 0),
    minutes: items.reduce((sum, service) => sum + service.minutes, 0)
  };
}

function formatTime(minutes) {
  if (!minutes) return 'ยังไม่ได้เลือก';
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  return [hours && `${hours} ชั่วโมง`, rest && `${rest} นาที`].filter(Boolean).join(' ');
}

// ปุ่มบนรูปจักรยานและช่องในใบรายการใช้ข้อมูลชุดเดียวกัน
function render() {
  const { items, price, minutes } = summary();
  spots.forEach((spot) => spot.setAttribute('aria-pressed', selected.has(spot.dataset.id)));
  list.querySelectorAll('input').forEach((input) => { input.checked = selected.has(input.value); });
  document.getElementById('total-price').textContent = `${price.toLocaleString('th-TH')} บาท`;
  document.getElementById('total-time').textContent = formatTime(minutes);
  copyButton.disabled = items.length === 0;
}

document.getElementById('ticket').addEventListener('submit', async (event) => {
  event.preventDefault();
  const { items, price, minutes } = summary();
  const text = [
    'รายการซ่อมจักรยาน',
    ...items.map((service) => `- ${service.name} ${service.price} บาท`),
    `รวมโดยประมาณ ${price} บาท ใช้เวลา ${formatTime(minutes)}`
  ].join('\n');
  copyText.hidden = true;
  try {
    await navigator.clipboard.writeText(text);
    copyStatus.textContent = 'คัดลอกแล้ว นำไปวางในแชตได้เลย';
  } catch {
    // บางเบราว์เซอร์ไม่ให้เว็บคัดลอกเอง จึงแสดงข้อความให้ลูกค้าคัดลอก
    copyText.value = text;
    copyText.hidden = false;
    copyText.focus();
    copyText.select();
    copyStatus.textContent = 'เบราว์เซอร์นี้คัดลอกให้ไม่ได้ คัดลอกจากช่องด้านล่างแทน';
  }
});

render();
