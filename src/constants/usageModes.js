// Cada tipo de uso define o ícone, os textos do cartão e o rótulo da data.
export const USAGE_MODES = [
  {
    id: 'daily',
    title: 'Pílula',
    subtitle: 'Todos os dias',
    icon: 'pill',
    dateLabel: 'Data de início',
    dateHint: 'Sugerimos hoje. Se você já toma, escolha o dia em que começou.',
  },
  {
    id: 'quarterly',
    title: 'Aplicação',
    subtitle: 'A cada 3 meses',
    icon: 'needle',
    dateLabel: 'Data da aplicação',
    dateHint: 'Sugerimos hoje. Se foi em outro dia, é só mudar.',
  },
];

export const DEFAULT_USAGE_MODE = 'daily';