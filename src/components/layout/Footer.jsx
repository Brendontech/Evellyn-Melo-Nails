import { SITE } from '../../data/site'
import Button from '../ui/Button'
import { Marca } from '../ui/Logo'
import { LINKS } from './Header'

/*
 * Ritmo do rodapé: um único espaço (respiro) se repete entre todos os blocos:
 * topo → logo → botão → informações → linha final → fim da página.
 */
export default function Footer() {
  return (
    <footer id="rodape" className="relative z-[2] overflow-hidden border-t border-hair bg-ink-2 py-respiro lg:py-respiro-lg">
      <div className="container-site relative flex flex-col gap-respiro lg:grid lg:grid-cols-[minmax(0,320px)_1fr] lg:gap-respiro-lg">
        {/* Logo oficial + botão: mesma largura de coluna e logo centralizado sobre o botão */}
        <div className="relative mx-auto flex w-full max-w-[320px] flex-col items-center gap-respiro lg:mx-0 lg:gap-respiro-lg">
          {/* luz dourada suave, centrada no logo */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-48 left-1/2 h-[480px] w-[480px] -translate-x-1/2 rounded-full"
            style={{ background: 'radial-gradient(circle, rgba(169,154,175,.16), transparent 65%)' }}
          />
          <Marca tamanho="md" className="relative" />
          <Button href="#agenda" className="w-full max-w-[320px]">Agendar horário</Button>
        </div>

        {/* Informações */}
        <div className="grid gap-respiro-sm text-center sm:grid-cols-3 sm:text-left lg:content-start">
          <div>
            <span className="rotulo block leading-none">Onde</span>
            <p className="m-0 mt-3 text-cream">{SITE.cidade}</p>
          </div>
          <div>
            <span className="rotulo block leading-none">WhatsApp</span>
            <p className="m-0 mt-3 select-all text-[1.15rem] font-semibold text-cream">{SITE.whatsapp}</p>
          </div>
          <div>
            <span className="rotulo block leading-none">Atendimento</span>
            <p className="m-0 mt-3 text-cream">{SITE.atendimento}</p>
          </div>
          <nav aria-label="Rodapé" className="flex flex-wrap justify-center gap-x-7 gap-y-2 border-t border-hair pt-respiro-sm sm:col-span-3 sm:justify-start">
            {[...LINKS, { href: '#agenda', label: 'Agenda' }].map((l) => (
              <a key={l.href} href={l.href} className="py-1 text-mute underline-offset-4 hover:text-gold-pale hover:underline">
                {l.label}
              </a>
            ))}
          </nav>
        </div>
      </div>

      <div className="container-site relative">
        <p className="m-0 mt-respiro border-t border-hair pt-respiro-sm text-center text-[0.9rem] text-mute/80 lg:mt-respiro-lg lg:text-left">
          © {new Date().getFullYear()} {SITE.marca} · {SITE.nome}
        </p>
      </div>
    </footer>
  )
}
