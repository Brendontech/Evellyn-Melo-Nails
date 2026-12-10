import foto from '../assets/images/trabalho-coracoes.jpg'
import Reveal from '../components/ui/Reveal'
import { SITE } from '../data/site'

const NUMEROS = [
  { valor: `+${SITE.anosProfissao}`, rotulo: 'anos de profissão' },
  { valor: `${SITE.totalTecnicas}+`, rotulo: 'técnicas avançadas' },
  { valor: '1 a 1', rotulo: 'atendimento exclusivo' },
]

export default function Sobre() {
  return (
    <section id="sobre" className="secao border-y border-hair bg-ink-2">
      <div className="container-site grid items-center gap-respiro lg:grid-cols-12 lg:gap-8">
        <Reveal className="lg:col-span-5">
          <div className="mx-auto aspect-[4/5] w-full max-w-[440px] overflow-hidden rounded-[28px]">
            <img src={foto} alt="Francesinha vermelha com corações feita pela Evellyn" loading="lazy" className="h-full w-full object-cover" />
          </div>
        </Reveal>

        <Reveal delay={0.08} className="flex flex-col lg:col-span-6 lg:col-start-7">
          <span className="rotulo">Sobre mim</span>
          <h2 className="m-0 mt-4 font-serif text-[clamp(1.9rem,4vw,2.8rem)] font-medium leading-[1.12] tracking-[0.02em]">Evellyn Melo</h2>
          <p className="m-0 mt-6 font-accent text-[1.35rem] italic leading-snug text-nude lg:text-[1.5rem]">
            “Cada mão que sai daqui leva uma peça única, feita com tempo e cuidado.”
          </p>
          <p className="m-0 mt-6 max-w-[56ch] text-mute">
            Sou profissional de unhas em gel em Presidente Olegário. Trabalho com alongamento no molde, banho em gel, manutenções e esmaltação em gel, sempre com cuidado com a saúde da sua unha, material esterilizado e hora marcada.
          </p>
          <dl className="m-0 mt-respiro grid grid-cols-3 gap-4 border-t border-hair pt-8 text-center lg:text-left">
            {NUMEROS.map((n) => (
              <div key={n.rotulo}>
                <dt className="sr-only">{n.rotulo}</dt>
                <dd className="m-0 text-[clamp(1.7rem,4vw,2.3rem)] font-semibold leading-none tabular-nums text-gold-light">{n.valor}</dd>
                <dd className="m-0 mt-2 text-[0.88rem] leading-snug text-mute">{n.rotulo}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  )
}
