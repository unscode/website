import React from 'react'
import Unscode from './components/icons/Unscode'
import { HeaderRotatingPhrase } from './components/HeaderRotatingPhrase'
import { NAV_LINKS } from './components/navLinks'
import { HeroUntangle } from './components/HeroUntangle'
import { ScrollReveal } from './components/ScrollReveal'
import { SiteHeader } from './components/SiteHeader'
import { SITE } from './site'

const CONTACT_EMAIL = SITE.email

function ArrowIcon() {
  return (
    <svg viewBox='0 0 24 24' aria-hidden>
      <path d='M5 12h14M13 6l6 6-6 6' />
    </svg>
  )
}

function Ticks({ items }: { items: readonly string[] }) {
  return (
    <ul className='ticks'>
      {items.map((item) => (
        <li key={item}>{item}</li>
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


const WITHOUT = [
  'Entregas grandes e raras, sem visibilidade do progresso',
  'Código sem testes que ninguém tem coragem de mudar',
  'Deploys manuais e infraestrutura frágil',
  'Conhecimento preso na cabeça de quem escreveu',
] as const

const WITH = [
  'Entregas iterativas, com demos frequentes e feedback contínuo',
  'Código legível, testado e revisado antes de cada merge',
  'CI/CD, ambientes por estágio, backups e alertas',
  'Documentação e handoff para a sua equipe',
] as const

function StructuredData() {
  const organizationId = `${SITE.url}/#organization`
  const data = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ProfessionalService',
        '@id': organizationId,
        name: SITE.name,
        url: SITE.url,
        logo: `${SITE.url}/icon-512.png`,
        image: `${SITE.url}/opengraph-image.png`,
        email: SITE.email,
        description: SITE.description,
        areaServed: 'BR',
        knowsLanguage: 'pt-BR',
        knowsAbout: SITE.keywords,
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'Serviços',
          itemListElement: SERVICES.map((service) => ({
            '@type': 'Offer',
            itemOffered: { '@type': 'Service', name: service.title, description: service.text },
          })),
        },
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE.url}/#website`,
        url: SITE.url,
        name: SITE.name,
        inLanguage: 'pt-BR',
        publisher: { '@id': organizationId },
      },
      {
        '@type': 'FAQPage',
        '@id': `${SITE.url}/#faq`,
        inLanguage: 'pt-BR',
        mainEntity: FAQS.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: { '@type': 'Answer', text: faq.answer },
        })),
      },
    ],
  }

  return (
    <script
      type='application/ld+json'
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
    />
  )
}

export default function Home() {
  return (
    <>
      <StructuredData />
      <SiteHeader />

      <main id='main-content' tabIndex={-1}>
        {/* ===================== Hero ===================== */}
        <section className='hero' aria-labelledby='hero-title'>
          <div className='hero-bg' aria-hidden />

          <div className='wrap'>
            <div className='hero-copy'>
              <span className='pill enter' style={{ '--d': '0.03s' } as React.CSSProperties}>
                <i aria-hidden />
                Desenvolvimento de software
              </span>

              <h1 id='hero-title' className='enter' style={{ '--d': '0.08s' } as React.CSSProperties}>
                <span className='sr-only'>
                  Unscode — criamos produtos digitais, aplicações na nuvem, software sob medida e integrações
                  robustas.
                </span>
                <span aria-hidden>Criamos</span>
                <span aria-hidden>
                  <HeaderRotatingPhrase />
                </span>
              </h1>

              <p className='hero-lead enter' style={{ '--d': '0.17s' } as React.CSSProperties}>
                Arquitetura clara, código legível e entregas frequentes — do protótipo à nuvem, com engenharia,
                clareza e parceria de longo prazo.
              </p>

              <div className='hero-actions enter' style={{ '--d': '0.25s' } as React.CSSProperties}>
                <a href='#contact' className='btn btn-primary'>
                  Fale conosco ↗
                </a>
                <a href='#services' className='btn btn-ghost'>
                  Conheça os serviços ↓
                </a>
              </div>
            </div>
          </div>

          <div className='hero-flow enter' style={{ '--d': '0.35s' } as React.CSSProperties}>
            <HeroUntangle />
          </div>

          <div className='wrap'>
            <div className='avail enter' style={{ '--d': '0.5s' } as React.CSSProperties}>
              <div className='avail-group'>
                <span className='avail-label is-live'>Em todo projeto</span>
                <span className='avail-value'>Testes · Code review · CI/CD · Monitoramento</span>
              </div>
              <div className='avail-group'>
                <span className='avail-label'>Stack</span>
                <span className='avail-value'>Next.js · Laravel · Go · Swift</span>
              </div>
            </div>
          </div>
        </section>

        {/* ===================== O desafio ===================== */}
        <section className='section section-light' aria-labelledby='problem-title'>
          <div className='wrap'>
            <div className='stock-overview'>
              <div className='sec-head' data-reveal=''>
                <span className='kicker'>O desafio</span>
                <h2 className='sec-title' id='problem-title'>
                  Software que funciona hoje e continua funcionando amanhã.
                </h2>
                <p className='sec-lead'>
                  Prazos que escorregam, código que ninguém quer tocar e deploys que dão medo. Projetos de
                  software costumam falhar pelos mesmos motivos — e quase todos são evitáveis.
                </p>
              </div>

              <div className='problem' data-reveal=''>
                <span className='tag'>O problema</span>
                <div className='math'>
                  <span>Pressa</span>
                  <span className='op'>+</span>
                  <span>código opaco</span>
                  <span className='op'>=</span>
                  <span>retrabalho</span>
                </div>
                <p>e a conta chega na manutenção.</p>
              </div>
            </div>

            <div className='stock-compare'>
              <div className='cmp' data-reveal=''>
                <h3>Sem um parceiro técnico</h3>
                <ul>
                  {WITHOUT.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div className='cmp with' data-reveal=''>
                <h3>Com a Unscode</h3>
                <ul>
                  {WITH.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ===================== Serviços ===================== */}
        <section className='section section-mint' id='services' aria-labelledby='services-title'>
          <div className='wrap'>
            <div className='sec-head center' data-reveal=''>
              <span className='kicker'>Serviços</span>
              <h2 className='sec-title' id='services-title'>
                Do planejamento ao deploy, com um parceiro técnico alinhado ao seu produto.
              </h2>
            </div>

            <div className='features'>
              {SERVICES.map((service) => (
                <article key={service.title} className='feature' data-reveal=''>
                  <span className='glyph' aria-hidden>
                    <svg viewBox='0 0 24 24'>{service.icon}</svg>
                  </span>
                  <h3>{service.title}</h3>
                  <p>{service.text}</p>
                </article>
              ))}
            </div>

            <ul className='chips' data-reveal='' aria-label='Em todos os projetos'>
              {EXTRAS.map((extra) => (
                <li key={extra}>{extra}</li>
              ))}
            </ul>
          </div>
        </section>

        {/* ===================== Entrega contínua ===================== */}
        <section className='section section-light' aria-labelledby='delivery-title'>
          <div className='wrap two-col'>
            <div data-reveal=''>
              <span className='kicker'>Entrega contínua</span>
              <h2 className='sec-title' id='delivery-title'>
                Um commit entra. A produção acompanha.
              </h2>
              <p className='sec-lead'>
                Cada alteração passa por testes automatizados, revisão de código e um pipeline de CI/CD antes de
                chegar aos seus usuários — sem deploys manuais nem sustos na sexta à noite.
              </p>
              <Ticks
                items={[
                  'Testes automatizados rodam em cada pull request',
                  'Nenhum merge sem code review',
                  'Ambientes separados para homologação e produção',
                  'Monitoramento e alertas desde o primeiro deploy',
                ]}
              />
            </div>

            <div
              className='demo'
              data-reveal=''
              role='img'
              aria-label='Exemplo de uma alteração indo para produção'
            >
              <div className='demo-top'>
                <span>01 / Pipeline ao vivo</span>
                <span className='sync-live'>● Agora mesmo</span>
              </div>

              <div className='demo-product' data-step='' style={{ '--s': 0 } as React.CSSProperties}>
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
                <div className='demo-version'>
                  <span className='demo-version-label'>Versão</span>
                  <span className='demo-version-value'>
                    <span className='stock-old'>1.4</span>
                    1.5
                  </span>
                </div>
              </div>

              <ul className='demo-log'>
                <li data-step='' style={{ '--s': 1 } as React.CSSProperties}>
                  <span className='icon' aria-hidden>
                    <svg viewBox='0 0 24 24'>
                      <path d='M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.8 3h10.4a2 2 0 0 0 1.8-3l-5-9V3' />
                    </svg>
                  </span>
                  Testes automatizados
                  <span className='meta'>128 passaram</span>
                </li>
                <li data-step='' style={{ '--s': 2 } as React.CSSProperties}>
                  <span className='icon' aria-hidden>
                    <svg viewBox='0 0 24 24'>
                      <path d='M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z' />
                      <circle cx='12' cy='12' r='3' />
                    </svg>
                  </span>
                  Code review aprovado
                  <span className='meta'>2 revisores</span>
                </li>
                <li data-step='' style={{ '--s': 3 } as React.CSSProperties}>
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

              <div className='demo-envs' data-step='' style={{ '--s': 4 } as React.CSSProperties}>
                <div className='demo-env'>
                  Homologação
                  <span className='badge badge-live'>Atualizado</span>
                </div>
                <div className='demo-env'>
                  Produção
                  <span className='badge badge-live'>Atualizado</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ===================== Como trabalhamos ===================== */}
        <section className='section section-sage' id='process' aria-labelledby='process-title'>
          <div className='wrap'>
            <div className='sec-head' data-reveal=''>
              <span className='kicker'>Como trabalhamos</span>
              <h2 className='sec-title' id='process-title'>
                Da ideia à produção em quatro etapas
              </h2>
            </div>

            <ol className='steps'>
              {STEPS.map((step) => (
                <li key={step.title} className='step' data-reveal=''>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </li>
              ))}
            </ol>

            <div className='stats-grid is-strip' data-reveal='' aria-label='Compromissos'>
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

        {/* ===================== Integrações ===================== */}
        <section className='section section-dark' id='integrations' aria-labelledby='integrations-title'>
          <div className='wrap two-col'>
            <div data-reveal=''>
              <span className='kicker'>APIs e integrações</span>
              <h2 className='sec-title' id='integrations-title'>
                Integrações que aguentam o mundo real.
              </h2>
              <p className='sec-lead'>
                APIs mal documentadas, webhooks duplicados, serviços fora do ar. Desenhamos integrações que
                continuam funcionando quando o outro lado falha — para que um problema externo não vire um
                problema seu.
              </p>
              <Ticks
                items={[
                  'OAuth2 e escopos mínimos para cada sistema conectado',
                  'Webhooks idempotentes: o mesmo evento nunca é processado duas vezes',
                  'Filas e retries automáticos quando um serviço externo fica lento ou cai',
                  'Logs e alertas para saber o que aconteceu — e porquê',
                ]}
              />
            </div>

            <div className='code' data-reveal='' aria-label='Exemplo de um webhook recebido por uma integração'>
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
                  {'{ '}
                  <span className='str'>&quot;pedido&quot;</span>: 1042, <span className='str'>&quot;status&quot;</span>:{' '}
                  <span className='str'>&quot;pago&quot;</span>
                  {' }'}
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

        {/* ===================== Stack ===================== */}
        <section className='section section-light' id='stack' aria-labelledby='stack-title'>
          <div className='wrap'>
            <div className='sec-head center' data-reveal=''>
              <span className='kicker'>Stack</span>
              <h2 className='sec-title' id='stack-title'>
                Tecnologias escolhidas pelo problema, não pela moda.
              </h2>
              <p className='sec-lead'>
                Ferramentas maduras, bem documentadas e fáceis de contratar — para que o seu produto não dependa
                de nós para evoluir.
              </p>
            </div>

            <ul className='tech-grid'>
              {STACK.map((tech) => (
                <li key={tech.name} className='tech-card' data-reveal=''>
                  <span className='monogram' aria-hidden>
                    {tech.initials}
                  </span>
                  <span>
                    <span className='tech-name'>{tech.name}</span>
                    <span className='tech-area'>{tech.area}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ===================== FAQ ===================== */}
        <section className='section section-mint' id='faq' aria-labelledby='faq-title'>
          <div className='wrap faq-grid'>
            <div className='faq-intro' data-reveal=''>
              <span className='kicker'>FAQ</span>
              <h2 className='sec-title' id='faq-title'>
                Perguntas frequentes
              </h2>
              <p className='sec-lead'>Não encontrou o que procurava? Fale com a gente.</p>
              <a href={`mailto:${CONTACT_EMAIL}`} className='btn btn-dark'>
                Fale conosco ↗
              </a>
            </div>

            <div className='faq'>
              {FAQS.map((faq, index) => (
                <details key={faq.question} data-reveal='' open={index === 0}>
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

        {/* ===================== CTA final ===================== */}
        <section className='section section-mint' id='contact' style={{ paddingTop: 0 }} aria-labelledby='contact-title'>
          <div className='wrap'>
            <div className='cta-panel' data-reveal=''>
              <h2 id='contact-title'>Tem um projeto em mente?</h2>
              <p>Conte o que você precisa construir. Respondemos com perguntas, ideias e um próximo passo claro.</p>
              <div className='hero-actions'>
                <a href={`mailto:${CONTACT_EMAIL}`} className='btn btn-primary'>
                  Fale conosco
                  <ArrowIcon />
                </a>
                <a href='#services' className='btn btn-ghost'>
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
        <div className='wrap'>
          <div className='footer-top'>
            <div className='footer-brand'>
              <Unscode aria-hidden />
              <p>Engenharia de software · Cloud · UX</p>
            </div>
            <ul className='footer-links'>
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </div>
          <p className='footer-bottom'>&copy; {new Date().getFullYear()} Unscode. Todos os direitos reservados.</p>
        </div>
      </footer>

      <ScrollReveal />
    </>
  )
}
