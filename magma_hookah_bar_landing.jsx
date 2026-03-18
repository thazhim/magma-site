export default function MagmaLanding() {
  const hookahs = [
    ['Classic Bowl', 'от 120 000 сум'],
    ['Premium Line', 'от 160 000 сум'],
    ['Fruit Bowl', 'от 190 000 сум'],
    ['MAGMA Signature', 'от 210 000 сум'],
  ]

  const drinks = [
    ['Smoky Sunset', '85 000 сум'],
    ['Magma Sour', '90 000 сум'],
    ['Berry Flame', '80 000 сум'],
    ['Lemonades', '45 000 сум'],
  ]

  return (
    <div className="min-h-screen bg-[#080809] text-white selection:bg-[#c98b2b]/30">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#080809]/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
          <div>
            <div className="text-2xl font-black tracking-[0.38em] text-white">MAGMA</div>
            <div className="mt-1 text-[10px] uppercase tracking-[0.45em] text-white/40">bar & hookah lounge</div>
          </div>

          <nav className="hidden items-center gap-8 text-sm text-white/65 md:flex">
            <a href="#menu" className="transition hover:text-white">Меню</a>
            <a href="#gallery" className="transition hover:text-white">Атмосфера</a>
            <a href="#reservation" className="transition hover:text-white">Бронь</a>
            <a href="#contacts" className="transition hover:text-white">Контакты</a>
          </nav>

          <a
            href="#reservation"
            className="rounded-full border border-[#c98b2b]/40 bg-[#c98b2b]/10 px-4 py-2 text-sm font-medium text-[#f0c97a] transition hover:bg-[#c98b2b]/20"
          >
            Забронировать
          </a>
        </div>
      </header>

      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(201,139,43,0.22),transparent_32%),radial-gradient(circle_at_85%_20%,rgba(255,255,255,0.08),transparent_18%)]" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#080809] to-transparent" />

        <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 py-20 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:py-28">
          <div className="relative z-10">
            <div className="mb-6 inline-flex rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[11px] uppercase tracking-[0.32em] text-[#f0c97a]">
              premium lounge experience
            </div>

            <h1 className="max-w-3xl text-5xl font-black uppercase leading-[0.94] tracking-[0.08em] sm:text-6xl lg:text-7xl">
              MAGMA
              <span className="mt-2 block text-white/92">dark luxury</span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-7 text-white/58 sm:text-lg">
              Премиальная бар-кальянная для тех, кто ценит стиль, сервис и атмосферу.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#menu"
                className="rounded-full bg-[#c98b2b] px-6 py-3 text-sm font-semibold text-black transition hover:scale-[1.02]"
              >
                Смотреть меню
              </a>
              <a
                href="#reservation"
                className="rounded-full border border-white/12 px-6 py-3 text-sm font-semibold text-white transition hover:border-white/30 hover:bg-white/[0.03]"
              >
                Бронь стола
              </a>
            </div>

            <div className="mt-10 flex flex-wrap gap-3 text-xs uppercase tracking-[0.24em] text-white/40">
              <span className="rounded-full border border-white/10 px-3 py-2">Signature hookah</span>
              <span className="rounded-full border border-white/10 px-3 py-2">Cocktail bar</span>
              <span className="rounded-full border border-white/10 px-3 py-2">Private atmosphere</span>
            </div>
          </div>

          <div className="relative z-10">
            <div className="relative overflow-hidden rounded-[34px] border border-white/10 bg-[linear-gradient(145deg,rgba(255,255,255,0.08),rgba(255,255,255,0.02))] p-4 shadow-2xl shadow-black/50">
              <div className="aspect-[4/5] rounded-[28px] border border-white/10 bg-[radial-gradient(circle_at_30%_20%,rgba(201,139,43,0.28),transparent_22%),linear-gradient(160deg,#18181b,#0d0d0f_55%,#141416)] p-6">
                <div className="flex h-full flex-col justify-between rounded-[24px] border border-white/10 bg-black/15 p-6 backdrop-blur-sm">
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="text-[11px] uppercase tracking-[0.35em] text-white/35">signature choice</div>
                      <div className="mt-3 text-3xl font-semibold text-white">MAGMA Mix</div>
                    </div>
                    <div className="rounded-full border border-[#c98b2b]/30 bg-[#c98b2b]/10 px-3 py-1 text-xs text-[#f0c97a]">
                      exclusive
                    </div>
                  </div>

                  <div className="space-y-3 text-sm text-white/60">
                    <div className="rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3">дымный профиль · ягодный акцент · холодная свежесть</div>
                    <div className="rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3">авторская подача · premium tobacco · глубокий вкус</div>
                  </div>
                </div>
              </div>
              <div className="pointer-events-none absolute -bottom-10 -right-10 h-32 w-32 rounded-full bg-[#c98b2b]/20 blur-3xl" />
            </div>
          </div>
        </div>
      </section>

      <section id="menu" className="mx-auto max-w-7xl px-6 py-10 lg:px-8">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <div className="text-sm uppercase tracking-[0.3em] text-[#f0c97a]">Меню</div>
            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">Выбор гостей</h2>
          </div>
          <div className="hidden text-sm text-white/35 sm:block">коротко, чисто, премиально</div>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-[30px] border border-white/10 bg-[#101012] p-6">
            <div className="mb-5 flex items-center justify-between">
              <div className="text-xl font-semibold">Кальяны</div>
              <div className="text-xs uppercase tracking-[0.26em] text-white/35">top menu</div>
            </div>
            <div className="space-y-4">
              {hookahs.map(([name, price]) => (
                <div key={name} className="flex items-center justify-between border-b border-white/8 pb-3 text-sm text-white/70">
                  <span>{name}</span>
                  <span className="text-[#f0c97a]">{price}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[30px] border border-white/10 bg-[#101012] p-6">
            <div className="mb-5 flex items-center justify-between">
              <div className="text-xl font-semibold">Бар</div>
              <div className="text-xs uppercase tracking-[0.26em] text-white/35">signature drinks</div>
            </div>
            <div className="space-y-4">
              {drinks.map(([name, price]) => (
                <div key={name} className="flex items-center justify-between border-b border-white/8 pb-3 text-sm text-white/70">
                  <span>{name}</span>
                  <span className="text-[#f0c97a]">{price}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="gallery" className="mx-auto max-w-7xl px-6 py-8 lg:px-8">
        <div className="mb-8">
          <div className="text-sm uppercase tracking-[0.3em] text-[#f0c97a]">Атмосфера</div>
          <h2 className="mt-3 text-3xl font-bold sm:text-4xl">Визуальный стиль заведения</h2>
        </div>

        <div className="grid gap-6 md:grid-cols-[1.15fr_0.85fr]">
          <div className="min-h-[360px] rounded-[34px] border border-white/10 bg-[radial-gradient(circle_at_30%_20%,rgba(201,139,43,0.18),transparent_20%),linear-gradient(140deg,#19191c,#0f0f11)] p-5">
            <div className="flex h-full items-end rounded-[26px] border border-white/10 bg-black/10 p-6 text-sm uppercase tracking-[0.26em] text-white/35">
              фото интерьера / hero visual
            </div>
          </div>

          <div className="grid gap-6">
            <div className="min-h-[167px] rounded-[30px] border border-white/10 bg-[linear-gradient(145deg,#121214,#0c0c0e)] p-5 text-sm uppercase tracking-[0.26em] text-white/35">
              коктейли
            </div>
            <div className="min-h-[167px] rounded-[30px] border border-white/10 bg-[linear-gradient(145deg,#121214,#0c0c0e)] p-5 text-sm uppercase tracking-[0.26em] text-white/35">
              hookah zone
            </div>
          </div>
        </div>
      </section>

      <section id="reservation" className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="grid gap-6 rounded-[34px] border border-white/10 bg-[linear-gradient(145deg,rgba(201,139,43,0.08),rgba(255,255,255,0.03))] p-6 lg:grid-cols-[0.85fr_1.15fr] lg:p-10">
          <div className="flex flex-col justify-between">
            <div>
              <div className="text-sm uppercase tracking-[0.3em] text-[#f0c97a]">Бронь</div>
              <h2 className="mt-3 text-3xl font-bold sm:text-4xl">Reserve your table</h2>
              <p className="mt-4 max-w-sm text-sm leading-6 text-white/55">
                Удобная заявка для гостей, которые хотят забронировать стол заранее.
              </p>
            </div>

            <div className="mt-6 rounded-2xl border border-white/10 bg-black/20 p-4 text-sm text-white/45">
              Для запуска можно подключить WhatsApp, Telegram или CRM.
            </div>
          </div>

          <form className="grid gap-4 rounded-[28px] border border-white/10 bg-[#0f0f11] p-5">
            <div className="grid gap-4 sm:grid-cols-2">
              <input className="rounded-2xl border border-white/10 bg-black/30 px-4 py-3 outline-none placeholder:text-white/25 focus:border-[#c98b2b]" placeholder="Имя" />
              <input className="rounded-2xl border border-white/10 bg-black/30 px-4 py-3 outline-none placeholder:text-white/25 focus:border-[#c98b2b]" placeholder="Телефон" />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <input type="date" className="rounded-2xl border border-white/10 bg-black/30 px-4 py-3 outline-none focus:border-[#c98b2b]" />
              <input type="time" className="rounded-2xl border border-white/10 bg-black/30 px-4 py-3 outline-none focus:border-[#c98b2b]" />
            </div>
            <input className="rounded-2xl border border-white/10 bg-black/30 px-4 py-3 outline-none placeholder:text-white/25 focus:border-[#c98b2b]" placeholder="Количество гостей" />
            <button className="mt-2 rounded-2xl bg-[#c98b2b] px-5 py-3 text-sm font-semibold text-black transition hover:scale-[1.01]">
              Отправить заявку
            </button>
          </form>
        </div>
      </section>

      <section id="contacts" className="mx-auto max-w-7xl px-6 pb-20 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="rounded-[30px] border border-white/10 bg-[#101012] p-6">
            <div className="text-sm uppercase tracking-[0.3em] text-[#f0c97a]">Контакты</div>
            <h2 className="mt-3 text-3xl font-bold">MAGMA</h2>
            <div className="mt-6 space-y-4 text-sm text-white/62">
              <div className="rounded-2xl border border-white/10 bg-black/20 px-4 py-4">Ташкент, пример адреса 12</div>
              <div className="rounded-2xl border border-white/10 bg-black/20 px-4 py-4">Ежедневно · 18:00 — 03:00</div>
              <div className="rounded-2xl border border-white/10 bg-black/20 px-4 py-4">+998 90 000 00 00</div>
              <div className="rounded-2xl border border-white/10 bg-black/20 px-4 py-4">@magma.lounge</div>
            </div>
          </div>

          <div className="rounded-[30px] border border-white/10 bg-[linear-gradient(145deg,#141416,#0d0d0f)] p-6">
            <div className="flex min-h-[320px] items-end rounded-[24px] border border-dashed border-white/12 bg-black/20 p-6 text-sm uppercase tracking-[0.26em] text-white/30">
              карта / qr меню / entrance photo
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-6 py-6 text-sm text-white/35 md:flex-row md:items-center md:justify-between lg:px-8">
          <div>© 2026 MAGMA</div>
          <div>premium bar & hookah lounge</div>
        </div>
      </footer>
    </div>
  )
}
