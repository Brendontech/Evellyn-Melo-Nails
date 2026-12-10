import { AnimatePresence, motion } from 'motion/react'
import { SITE } from '../../data/site'
import Button from '../ui/Button'
import { LINKS } from './Header'

/** Menu do celular: tela cheia, links grandes e fáceis de tocar. */
export default function MobileMenu({ aberto, fechar }) {
  return (
    <AnimatePresence>
      {aberto && (
        <motion.nav
          id="menu-mobile"
          aria-label="Menu"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[70] flex flex-col bg-ink px-5 pb-[calc(32px+env(safe-area-inset-bottom,0px))] pt-[96px] lg:hidden"
        >
          <ul className="m-0 flex list-none flex-col p-0">
            {LINKS.map((l, i) => (
              <motion.li key={l.href} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 + i * 0.04 }}>
                <a href={l.href} onClick={fechar} className="flex min-h-[64px] items-center border-b border-hair font-serif text-[1.6rem] tracking-[0.04em]">
                  {l.label}
                </a>
              </motion.li>
            ))}
          </ul>
          <div className="mt-auto flex flex-col gap-4">
            <Button href="#agenda" onClick={fechar} className="w-full">Agendar atendimento</Button>
            <p className="m-0 text-center text-[0.95rem] text-mute">{SITE.atendimento}</p>
          </div>
        </motion.nav>
      )}
    </AnimatePresence>
  )
}
