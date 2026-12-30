"use client"

import { useState, type MouseEvent } from "react"
import { useLocale } from "next-intl"
import { Link, usePathname, useRouter } from "@/i18n/navigation"
import { routing } from "@/i18n/routing"
import { SlideSwitchFace, slideSwitchClass } from "@/components/layout/slide-switch"

export default function LanguageSwitcher() {
    const locale = useLocale()
    const pathname = usePathname()
    const router = useRouter()
    const [pending, setPending] = useState<{ from: string; to: string } | null>(null)

    const [first, second] = routing.locales
    const other = locale === first ? second : first

    const shown = pending && pending.from === locale ? pending.to : locale
    const isEnd = shown === second

    const otherName = new Intl.DisplayNames([other], { type: "language" }).of(other)

    const onClick = (e: MouseEvent<HTMLAnchorElement>) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
        setPending({ from: locale, to: other })

        const { hash } = window.location
        if (!hash) return
        e.preventDefault()
        router.push(`${pathname}${hash}`, { locale: other })
    }

    return (
        <Link
            href={pathname}
            locale={other}
            lang={other}
            hrefLang={other}
            aria-label={otherName}
            onClick={onClick}
            className={slideSwitchClass}
        >
            <SlideSwitchFace
                thumbClassName={isEnd ? "translate-x-full" : undefined}
                start={first}
                end={second}
                startClassName={isEnd ? "text-foreground/60" : "text-background"}
                endClassName={isEnd ? "text-background" : "text-foreground/60"}
            />
        </Link>
    )
}