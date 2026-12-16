// O que muda de academia para academia, num lugar só.
export const CONFIG = {
  // WhatsApp que recebe o pedido: só números, com 55 e o DDD.
  // Academia Corpo Livre Fitness: (83) 98634-2600.
  whatsapp: '5583986342600',

  // Os horários de cada dia: hora, o quê, turno, duração.
  // De segunda a sábado, os mesmos dois turnos (fecha no almoço). Domingo fechado: a aba de domingo nem existe.
  grade: {
    seg: [
      ['05:00', 'Musculação', 'Turno da manhã · até 11h', '6 h'],
      ['13:00', 'Musculação', 'Turno da tarde e noite · até 22h', '9 h'],
    ],
    ter: [
      ['05:00', 'Musculação', 'Turno da manhã · até 11h', '6 h'],
      ['13:00', 'Musculação', 'Turno da tarde e noite · até 22h', '9 h'],
    ],
    qua: [
      ['05:00', 'Musculação', 'Turno da manhã · até 11h', '6 h'],
      ['13:00', 'Musculação', 'Turno da tarde e noite · até 22h', '9 h'],
    ],
    qui: [
      ['05:00', 'Musculação', 'Turno da manhã · até 11h', '6 h'],
      ['13:00', 'Musculação', 'Turno da tarde e noite · até 22h', '9 h'],
    ],
    sex: [
      ['05:00', 'Musculação', 'Turno da manhã · até 11h', '6 h'],
      ['13:00', 'Musculação', 'Turno da tarde e noite · até 22h', '9 h'],
    ],
    sab: [
      ['05:00', 'Musculação', 'Turno da manhã · até 11h', '6 h'],
      ['13:00', 'Musculação', 'Turno da tarde e noite · até 22h', '9 h'],
    ],
  },
};
