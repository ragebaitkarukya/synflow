/** The same bionic split the extension uses: bold the first half of each word's letters. */
export function Bionic({ text, on }: { text: string; on: boolean }) {
    if (!on) return <>{text}</>
    return (
        <>
            {text.split(/(\s+)/).map((w, i) => {
                if (/^\s+$/.test(w)) return w
                const letters = w.match(/[\p{L}\p{N}]/gu)?.length ?? 0
                if (letters < 2) return <b key={i} className="font-bold">{w}</b>
                const cut = Math.ceil(letters / 2)
                let seen = 0, at = w.length
                for (let k = 0; k < w.length; k++) if (/[\p{L}\p{N}]/u.test(w[k]) && ++seen === cut) { at = k + 1; break }
                return <span key={i}><b className="font-bold">{w.slice(0, at)}</b>{w.slice(at)}</span>
            })}
        </>
    )
}

export const PASSAGE = [
    "When a ray of light passes from air into glass, it slows down and bends towards the normal.",
    "The ratio of the sine of the angle of incidence to the sine of the angle of refraction is constant for a given pair of media.",
    "This constant is called the refractive index of the second medium with respect to the first.",
    "A higher refractive index means light travels more slowly in that medium, so it bends more.",
]
