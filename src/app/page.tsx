import React from 'react'
import Unscode from './components/icons/Unscode'
import { HeaderRotatingPhrase } from './components/HeaderRotatingPhrase'
import { NAV_LINKS } from './components/navLinks'
import { ScrollReveal } from './components/ScrollReveal'
import { SiteHeader } from './components/SiteHeader'

const CONTACT_EMAIL = 'contato@unscode.com'

function CheckIcon() {
  return (
    <svg viewBox='0 0 24 24' aria-hidden>
      <path d='M20 6 9 17l-5-5' />
    </svg>
  )
}

function CrossIcon() {
  return (
    <svg viewBox='0 0 24 24' aria-hidden>
      <path d='M18 6 6 18M6 6l12 12' />
    </svg>
  )
}

function ArrowIcon() {
  return (
    <svg viewBox='0 0 24 24' aria-hidden>
      <path d='M5 12h14M13 6l6 6-6 6' />
    </svg>
  )
}

function Checklist({ items }: { items: readonly string[] }) {
  return (
    <ul className='checklist'>
      {items.map((item) => (
        <li key={item}>
          <CheckIcon />
          {item}
        </li>
      ))}
    </ul>
  )
}

const SERVICES = [
  {
    title: 'Aplicações web',
    text: 'Frontends responsivos e rápidos, com acessibilidade e SEO cuidados desde o primeiro componente.',
    icon: (
      <>
        <rect x='3' y='4' width='18' height='12' rx='2' />
        <path d='M8 20h8M12 16v4' />
      </>
    ),
  },
  {
    title: 'APIs e integrações',
    text: 'Serviços backend e integrações com sistemas legados ou de terceiros, preparados para falhas, filas e reenvios.',
    icon: (
      <>
        <path d='M7 7h10M7 7l3-3M7 7l3 3' />
        <path d='M17 17H7M17 17l-3-3M17 17l-3 3' />
      </>
    ),
  },
  {
    title: 'UX / UI',
    text: 'Fluxos claros, protótipos e sistemas de design que mantêm a marca consistente enquanto o produto cresce.',
    icon: (
      <>
        <path d='M12 19l7-7 3 3-7 7z' />
        <path d='M18 13l-1.5-7.5L2 2l3.5 14.5L13 18z' />
        <path d='M2 2l7.6 7.6' />
        <circle cx='11' cy='11' r='2' />
      </>
    ),
  },
  {
    title: 'Dados e automação',
    text: 'ETL, APIs de dados e automações que ligam equipes e reduzem trabalho manual repetitivo.',
    icon: (
      <>
        <ellipse cx='12' cy='5' rx='8' ry='3' />
        <path d='M4 5v6c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 11v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6' />
      </>
    ),
  },
  {
    title: 'Cloud e DevOps',
    text: 'Containers, ambientes por estágio, backups e alertas — para dormir tranquilo quando o tráfego dispara.',
    icon: <path d='M7 18a4.5 4.5 0 0 1-.6-9 6 6 0 0 1 11.5 1.5A3.75 3.75 0 0 1 17.5 18z' />,
  },
  {
    title: 'Evolução de sistemas',
    text: 'Modernizamos sistemas existentes aos poucos, sem parar a operação: testes primeiro, refatoração depois.',
    icon: (
      <>
        <path d='M21 12a9 9 0 0 1-15.5 6.2M3 12a9 9 0 0 1 15.5-6.2' />
        <path d='M21 4v5h-5M3 20v-5h5' />
      </>
    ),
  },
] as const

const EXTRAS = [
  'Testes automatizados',
  'Code review',
  'CI/CD',
  'Documentação',
  'Monitoramento',
  'Backups',
  'Acessibilidade',
  'Design systems',
] as const

const STEPS = [
  {
    title: 'Discovery',
    text: 'Entendemos o negócio, priorizamos e montamos um roadmap transparente com métricas acordadas.',
  },
  {
    title: 'Protótipo',
    text: 'Validamos fluxos e interface com protótipos antes de escrever a primeira linha de produção.',
  },
  {
    title: 'Desenvolvimento',
    text: 'Entregas iterativas, com demos frequentes e feedback contínuo da sua equipe.',
  },
  {
    title: 'Go-live e evolução',
    text: 'Lançamento com monitoramento, documentação e handoff — ou seguimos juntos evoluindo o produto.',
  },
] as const

const STACK = [
  { name: 'Next.js', initials: 'NX', area: 'Frontend' },
  { name: 'React', initials: 'RE', area: 'Frontend' },
  { name: 'TypeScript', initials: 'TS', area: 'Linguagem' },
  { name: 'Laravel', initials: 'LV', area: 'Backend' },
  { name: 'Go', initials: 'GO', area: 'Backend' },
  { name: 'Swift', initials: 'SW', area: 'Mobile' },
  { name: 'MySQL', initials: 'DB', area: 'Dados' },
  { name: 'Docker', initials: 'DK', area: 'Infra' },
] as const

const FAQS = [
  {
    question: 'Que tipo de projeto vocês fazem?',
    answer:
      'Aplicações web, APIs e integrações, automações de dados e infraestrutura em nuvem — de MVPs a sistemas que já estão em produção e precisam evoluir.',
  },
  {
    question: 'Vocês trabalham junto com equipes internas?',
    answer:
      'Sim. Podemos assumir o projeto de ponta a ponta ou trabalhar lado a lado com a sua equipe, com code review, documentação e handoff no final.',
  },
  {
    question: 'Como acompanho o andamento do projeto?',
    answer:
      'Com um roadmap transparente e métricas acordadas no início, demos frequentes e acesso ao ambiente de homologação para testar cada entrega.',
  },
  {
    question: 'Podem assumir um sistema que já existe?',
    answer:
      'Sim. Começamos entendendo o código e cobrindo o essencial com testes; depois evoluímos aos poucos, sem parar a operação.',
  },
  {
    question: 'O que acontece depois do go-live?',
    answer:
      'O sistema vai para produção com monitoramento, alertas e documentação. A partir daí podemos seguir com a evolução e a manutenção, ou passar tudo para a sua equipe.',
  },
  {
    question: 'Como começamos?',
    answer:
      'Com uma conversa: você conta o problema, nós fazemos perguntas e propomos um primeiro passo — normalmente um discovery curto para definir escopo e prioridades.',
  },
] as const

export default function Home() {
  return (
    <>
      <SiteHeader />

      <main id='main-content' tabIndex={-1}>
        <section className='hero' aria-labelledby='hero-title'>
          <div className='brand'>
            <span className='eyebrow'>
              <span className='live' aria-hidden />
              Desenvolvimento de software
            </span>

            <svg className='mark' viewBox='0 0 880 220' aria-hidden>
              <defs>
                <radialGradient id='glow' cx='50%' cy='50%' r='50%'>
                  <stop offset='0%' style={{ stopColor: 'var(--accent-soft)', stopOpacity: 0.4 }} />
                  <stop offset='100%' style={{ stopColor: 'var(--accent-soft)', stopOpacity: 0 }} />
                </radialGradient>
                <linearGradient id='tag-gradient' x1='0' y1='0' x2='1' y2='1'>
                  <stop offset='0%' stopColor='#ff9640' />
                  <stop offset='60%' stopColor='#fc4055' />
                  <stop offset='100%' stopColor='#e31587' />
                </linearGradient>
              </defs>

              <ellipse cx='440' cy='110' rx='280' ry='78' fill='url(#glow)' />

              <path className='mesh' d='M70 48 C150 28, 210 108, 290 78' />
              <path className='mesh reverse' d='M95 176 C180 205, 250 130, 335 155' />
              <path className='mesh' d='M810 42 C730 22, 690 110, 615 75' />
              <path className='mesh reverse' d='M825 170 C745 210, 680 125, 600 150' />
              <path className='mesh' d='M70 48 L95 176' />
              <path className='mesh reverse' d='M810 42 L825 170' />

              <circle className='node n1' cx='70' cy='48' r='5.5' />
              <circle className='node n2' cx='95' cy='176' r='4.5' />
              <circle className='node n3' cx='290' cy='78' r='4' />
              <circle className='node n4' cx='335' cy='155' r='4' />
              <circle className='node n5' cx='615' cy='75' r='4' />
              <circle className='node n6' cx='810' cy='42' r='5.5' />
              <circle className='node n4' cx='600' cy='150' r='4' />
              <circle className='node n5' cx='825' cy='170' r='4.5' />

              <circle className='pulse' cx='70' cy='48' r='5.5' />
              <circle className='pulse late' cx='810' cy='42' r='5.5' />

              <path className='tag left' d='M205 55 L145 110 L205 165' />
              <path className='tag right' d='M675 55 L735 110 L675 165' />
            </svg>

            <h1 className='wordmark' id='hero-title'>
              Unscode<span className='dot' aria-hidden />
            </h1>

            <p className='tagline'>
              <span className='sr-only'>
                Criamos produtos digitais, aplicações na nuvem, software sob medida e integrações robustas.
              </span>
              <span aria-hidden>
                Criamos <HeaderRotatingPhrase />
              </span>
            </p>

            <p className='lead'>
              Arquitetura clara, código legível e entregas frequentes — do protótipo à nuvem, com engenharia,
              clareza e parceria de longo prazo.
            </p>

            <div className='hero-actions'>
              <a href='#contact' className='btn btn-primary btn-lg'>
                Fale conosco
                <ArrowIcon />
              </a>
              <a href='#services' className='btn btn-ghost btn-lg'>
                Conheça os serviços
              </a>
            </div>

            <p className='hero-note'>Web · APIs · Dados · Cloud · UX</p>
          </div>
        </section>

        <section className='section demo-section' aria-labelledby='demo-title'>
          <div className='container demo-grid'>
            <div data-reveal=''>
              <span className='kicker'>Entrega contínua</span>
              <h2 className='section-title' id='demo-title'>
                Um commit entra. A produção acompanha.
              </h2>
              <p className='section-sub'>
                Cada alteração passa por testes automatizados, revisão de código e um pipeline de CI/CD antes de
                chegar aos seus usuários — sem deploys manuais nem sustos na sexta à noite.
              </p>

              <Checklist
                items={[
                  'Testes automatizados rodam em cada pull request',
                  'Nenhum merge sem code review',
                  'Ambientes separados para homologação e produção',
                  'Monitoramento e alertas desde o primeiro deploy',
                ]}
              />
            </div>

            <div className='card demo' data-reveal='' aria-label='Exemplo de uma alteração indo para produção'>
              <div className='demo-head'>
                <span className='eyebrow'>
                  <span className='live' aria-hidden />
                  Pipeline ao vivo
                </span>
                <span>Agora mesmo</span>
              </div>

              <div className='demo-product'>
                <span className='demo-thumb' aria-hidden>
                  <svg viewBox='0 0 24 24'>
                    <circle cx='6' cy='6' r='2.5' />
                    <circle cx='6' cy='18' r='2.5' />
                    <circle cx='18' cy='8' r='2.5' />
                    <path d='M6 8.5v7M18 10.5c0 4-6 3-10.2 6' />
                  </svg>
                </span>
                <div>
                  <div className='demo-name'>feat: checkout com Pix</div>
                  <div className='demo-sku'>main · 4f2a9c1</div>
                </div>
                <div className='demo-stock'>
                  <span className='demo-stock-label'>Versão</span>
                  <span className='demo-stock-value'>
                    <span className='stock-old' aria-hidden>
                      1.4
                    </span>
                    <span className='stock-new'>1.5</span>
                  </span>
                </div>
              </div>

              <ul className='demo-log'>
                <li>
                  <span className='icon' aria-hidden>
                    <svg viewBox='0 0 24 24'>
                      <path d='M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.8 3h10.4a2 2 0 0 0 1.8-3l-5-9V3' />
                    </svg>
                  </span>
                  Testes automatizados
                  <span className='meta'>128 passaram</span>
                </li>
                <li>
                  <span className='icon' aria-hidden>
                    <svg viewBox='0 0 24 24'>
                      <path d='M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z' />
                      <circle cx='12' cy='12' r='3' />
                    </svg>
                  </span>
                  Code review aprovado
                  <span className='meta'>2 revisores</span>
                </li>
                <li>
                  <span className='icon' aria-hidden>
                    <svg viewBox='0 0 24 24'>
                      <path d='M12 15V3M7 8l5-5 5 5' />
                      <path d='M4 15v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4' />
                    </svg>
                  </span>
                  Deploy concluído
                  <span className='meta'>1m 42s</span>
                </li>
              </ul>

              <div className='demo-platforms'>
                <div className='demo-platform'>
                  Homologação
                  <span className='badge badge-live'>Atualizado</span>
                </div>
                <div className='demo-platform'>
                  Produção
                  <span className='badge badge-live'>Atualizado</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className='section' aria-labelledby='problem-title'>
          <div className='container'>
            <div className='section-head center' data-reveal=''>
              <span className='kicker'>O desafio</span>
              <h2 className='section-title' id='problem-title'>
                Software que funciona hoje e continua funcionando amanhã.
              </h2>
              <p className='section-sub'>
                Prazos que escorregam, código que ninguém quer tocar e deploys que dão medo. Projetos de software
                costumam falhar pelos mesmos motivos — e quase todos são evitáveis.
              </p>
            </div>

            <div className='math' data-reveal=''>
              <strong>Pressa</strong> + <strong>código opaco</strong> = <strong>retrabalho</strong>
              <span>e a conta chega na manutenção</span>
            </div>

            <div className='compare'>
              <div className='card compare-card without' data-reveal=''>
                <h3>Sem um parceiro técnico</h3>
                <ul>
                  {[
                    'Entregas grandes e raras, sem visibilidade do progresso',
                    'Código sem testes que ninguém tem coragem de mudar',
                    'Deploys manuais e infraestrutura frágil',
                    'Conhecimento preso na cabeça de quem escreveu',
                  ].map((item) => (
                    <li key={item}>
                      <CrossIcon />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className='card compare-card with' data-reveal=''>
                <h3>Com a Unscode</h3>
                <ul>
                  {[
                    'Entregas iterativas, com demos frequentes e feedback contínuo',
                    'Código legível, testado e revisado antes de cada merge',
                    'CI/CD, ambientes por estágio, backups e alertas',
                    'Documentação e handoff para a sua equipe',
                  ].map((item) => (
                    <li key={item}>
                      <CheckIcon />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className='section' id='services' aria-labelledby='services-title'>
          <div className='container'>
            <div className='section-head center' data-reveal=''>
              <span className='kicker'>Serviços</span>
              <h2 className='section-title' id='services-title'>
                Do planejamento ao deploy, com um parceiro técnico alinhado ao seu produto.
              </h2>
            </div>

            <div className='features'>
              {SERVICES.map((service) => (
                <article key={service.title} className='card feature' data-reveal=''>
                  <span className='feature-icon' aria-hidden>
                    <svg viewBox='0 0 24 24'>{service.icon}</svg>
                  </span>
                  <h3>{service.title}</h3>
                  <p>{service.text}</p>
                </article>
              ))}
            </div>

            <ul className='extras' data-reveal='' aria-label='Em todos os projetos'>
              {EXTRAS.map((extra) => (
                <li key={extra}>{extra}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className='section' id='process' aria-labelledby='process-title'>
          <div className='container'>
            <div className='section-head' data-reveal=''>
              <span className='kicker'>Como trabalhamos</span>
              <h2 className='section-title' id='process-title'>
                Da ideia à produção em quatro etapas
              </h2>
            </div>

            <ol className='steps'>
              {STEPS.map((step) => (
                <li key={step.title} className='card step' data-reveal=''>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className='section section-tight' aria-label='Compromissos'>
          <div className='container'>
            <div className='card stats' data-reveal=''>
              <div className='stat'>
                <strong>100%</strong>
                <span>do código revisado antes do merge</span>
              </div>
              <div className='stat'>
                <strong>CI/CD</strong>
                <span>do primeiro commit ao go-live</span>
              </div>
              <div className='stat'>
                <strong>24/7</strong>
                <span>monitoramento e alertas</span>
              </div>
              <div className='stat'>
                <strong>0</strong>
                <span>deploys manuais</span>
              </div>
            </div>
          </div>
        </section>

        <section className='section' id='integrations' aria-labelledby='integrations-title'>
          <div className='container dev-grid'>
            <div data-reveal=''>
              <span className='kicker'>APIs e integrações</span>
              <h2 className='section-title' id='integrations-title'>
                Integrações que aguentam o mundo real.
              </h2>
              <p className='section-sub'>
                APIs mal documentadas, webhooks duplicados, serviços fora do ar. Desenhamos integrações que
                continuam funcionando quando o outro lado falha — para que um problema externo não vire um
                problema seu.
              </p>

              <Checklist
                items={[
                  'OAuth2 e escopos mínimos para cada sistema conectado',
                  'Webhooks idempotentes: o mesmo evento nunca é processado duas vezes',
                  'Filas e retries automáticos quando um serviço externo fica lento ou cai',
                  'Logs e alertas para saber o que aconteceu — e porquê',
                ]}
              />
            </div>

            <div className='card code' data-reveal='' aria-label='Exemplo de um webhook recebido por uma integração'>
              <div className='code-head' aria-hidden>
                <i />
                <i />
                <i />
                <span>Webhook de pedido</span>
              </div>
              <pre>
                <code>
                  <span className='verb'>POST</span> /webhooks/pedidos{'\n'}
                  <span className='dim'>Idempotency-Key: 7c1e…b42</span>
                  {'\n'}
                  <span className='dim'>Content-Type: application/json</span>
                  {'\n\n'}
                  {'{ "pedido": 1042, "status": "pago" }'}
                </code>
              </pre>
              <div className='code-result'>
                <span className='badge badge-live'>202 Accepted</span>
                Processado em segundo plano, com retry automático
              </div>
              <ul className='scopes' aria-label='Garantias'>
                <li>idempotência</li>
                <li>filas</li>
                <li>retries</li>
                <li>observabilidade</li>
              </ul>
            </div>
          </div>
        </section>

        <section className='section' id='stack' aria-labelledby='stack-title'>
          <div className='container'>
            <div className='section-head center' data-reveal=''>
              <span className='kicker'>Stack</span>
              <h2 className='section-title' id='stack-title'>
                Tecnologias escolhidas pelo problema, não pela moda.
              </h2>
              <p className='section-sub'>
                Ferramentas maduras, bem documentadas e fáceis de contratar — para que o seu produto não dependa
                de nós para evoluir.
              </p>
            </div>

            <ul className='platforms'>
              {STACK.map((tech) => (
                <li key={tech.name} className='card platform' data-reveal=''>
                  <span className='monogram' aria-hidden>
                    {tech.initials}
                  </span>
                  <span className='platform-name'>{tech.name}</span>
                  <span className='badge badge-soon'>{tech.area}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className='section' id='faq' aria-labelledby='faq-title'>
          <div className='container'>
            <div className='section-head center' data-reveal=''>
              <span className='kicker'>FAQ</span>
              <h2 className='section-title' id='faq-title'>
                Perguntas frequentes
              </h2>
            </div>

            <div className='faq'>
              {FAQS.map((faq, index) => (
                <details key={faq.question} className='card' data-reveal='' open={index === 0}>
                  <summary>
                    {faq.question}
                    <svg viewBox='0 0 24 24' aria-hidden>
                      <path d='M12 5v14M5 12h14' />
                    </svg>
                  </summary>
                  <p>{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className='section' id='contact' aria-labelledby='contact-title'>
          <div className='container'>
            <div className='card cta' data-reveal=''>
              <h2 className='section-title' id='contact-title'>
                Tem um projeto em mente?
              </h2>
              <p className='section-sub'>
                Conte o que você precisa construir. Respondemos com perguntas, ideias e um próximo passo claro.
              </p>
              <div className='hero-actions'>
                <a href={`mailto:${CONTACT_EMAIL}`} className='btn btn-primary btn-lg'>
                  Fale conosco
                  <ArrowIcon />
                </a>
                <a href='#services' className='btn btn-ghost btn-lg'>
                  Conheça os serviços
                </a>
              </div>
              <p className='cta-email'>
                ou escreva para <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className='site-footer'>
        <div className='container footer-inner'>
          <div className='flex items-center gap-3'>
            <Unscode className='w-20' aria-hidden />
            <p>&copy; {new Date().getFullYear()} Unscode. Engenharia de software · Cloud · UX</p>
          </div>
          <ul className='footer-links'>
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
        </div>
      </footer>

      <ScrollReveal />
    </>
  )
}
