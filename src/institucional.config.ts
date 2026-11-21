import { defineInstitucionalConfig } from '@vieira/institucional'

// Revise antes de publicar: o texto de /privacidade e /termos sai daqui.
// Quando o app ganhar conta, troque hasAccount para true e liste os dados da conta no inventário.
export const institucionalConfig = defineInstitucionalConfig({
  appName: 'Kratos BJJ',
  appSlug: 'kratos-bjj',
  publicUrl: import.meta.env.VITE_PUBLIC_URL ?? '',
  hasAccount: false,
  legalPages: true,
  legalVersion: '2026-11-01',
  description:
    'site da academia Kratos BJJ em Votorantim, com horários e contato via WhatsApp',
  dataInventory: [
    {
      group: 'Uso do site',
      items: ['páginas visitadas, sem identificar você'],
      purpose: 'saber quais telas são usadas para melhorar o app',
      basis: 'legitimo_interesse'
    },
    {
      group: 'Painel admin',
      items: ['e-mail e sessão de login do administrador'],
      purpose: 'proteger a edição de textos e horários do site',
      basis: 'contrato'
    }
  ],
  processors: [
    { name: 'Vercel', purpose: 'hospedagem do site' },
    { name: 'Supabase', purpose: 'banco de conteúdo e autenticação do painel' },
    { name: 'Vieira Analytics', purpose: 'contagem anônima de visitas' },
    {
      name: 'Sentry',
      purpose:
        'registro de erros técnicos do app, sem e-mail, IP ou conteúdo seu',
      location: 'EUA'
    }
  ]
})
