function slug(texto: string) {
  return texto
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/\s+/g, '-');
}

export function classeBadgeStatus(status: string) {
  return `badge badge-status-${slug(status)}`;
}

export function classeBadgePrioridade(prioridade: string) {
  return `badge badge-prioridade-${slug(prioridade)}`;
}
