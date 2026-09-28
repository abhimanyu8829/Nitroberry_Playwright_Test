function randomDigits(length) {
  let s = '';
  for (let i = 0; i < length; i++) s += Math.floor(Math.random() * 10);
  return s;
}

function stamp() {
  return `${Date.now()}${Math.floor(Math.random() * 1000)}`;
}

export function randomFirstName() {
  const names = ['Alex', 'Jordan', 'Taylor', 'Morgan', 'Casey', 'Riley', 'Sam', 'Jamie'];
  return names[Math.floor(Math.random() * names.length)];
}

export function randomLastName() {
  const names = ['Sharma', 'Verma', 'Patel', 'Iyer', 'Nair', 'Gupta', 'Rao', 'Singh'];
  return names[Math.floor(Math.random() * names.length)];
}

export function randomEmail(prefix = 'pw') {
  return `${prefix}${stamp()}@test-mail.com`;
}

export function randomMobile() {
  const firstDigit = String(Math.floor(Math.random() * 4) + 6);
  return firstDigit + randomDigits(9);
}

export function randomCompanyName() {
  return `Playwright Co ${stamp()}`;
}

export function randomWebsite() {
  return `https://playwright-${stamp()}.test`;
}

export function randomDealName() {
  return `Playwright Deal ${stamp()}`;
}

export function randomDealValue() {
  return String(Math.floor(Math.random() * 90000) + 10000);
}

export function randomStage() {
  const stages = ['Qualification', 'Proposal Sent', 'Negotiation', 'Final Stage'];
  return stages[Math.floor(Math.random() * stages.length)];
}
