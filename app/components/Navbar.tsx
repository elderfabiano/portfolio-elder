import Link from "next/link"

export default function Navbar() {
  return (
    <header className="w-full border-b border-white/10 bg-black">
      <nav className="max-w-[900 px] mx-auto px-6 py-6 flex items-center justify-between">

    
        <span className="font-mono tracking-wide text-lime-300 text-xl">
          Elder.dev
        </span>

     
        <ul className="flex gap-7 text-[13px] font-sans tracking-wide">
          <li>
            <Link
              href="#projetos"
              className="text-zinc-500 hover:text-zinc-200 transition-colors text-xl"
            >
              Projetos
            </Link>
          </li>

          <li>
            <Link
              href="#skills"
              className="text-zinc-500 hover:text-zinc-200 transition-colors text-xl"
            >
              Skills
            </Link>
          </li>

          <li>
            <Link
              href="#experiencia"
              className="text-zinc-500 hover:text-zinc-200 transition-colors text-xl"
            >
              Experiência
            </Link>
          </li>

          <li>
            <Link
              href="#contato"
              className="text-zinc-500 hover:text-zinc-200 transition-colors text-xl"
            >
              Contato
            </Link>
          </li>
        </ul>

      </nav>
    </header>
  )
}