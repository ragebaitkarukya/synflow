export const createReadingRuler = () => {
    const ruler = document.createElement('div');
    ruler.className = 'synflow-reading-ruler';
    ruler.style.position = 'fixed';
    ruler.style.left = '0';
    ruler.style.right = '0';
    ruler.style.height = '100px';
    ruler.style.backgroundColor = 'rgba(0, 0, 0, 0.5)';
    ruler.style.pointerEvents = 'none';
    ruler.style.zIndex = '2147483646';
    ruler.style.boxShadow = '0 0 0 9999px rgba(0,0,0,0.5)';
    ruler.style.display = 'none'; // Hidden by default

    const moveRuler = (e: MouseEvent) => {
        ruler.style.top = `${e.clientY - 50}px`;
    };

    return {
        enable: () => {
            document.body.appendChild(ruler);
            ruler.style.display = 'block';
            document.addEventListener('mousemove', moveRuler);
        },
        disable: () => {
            ruler.style.display = 'none';
            document.removeEventListener('mousemove', moveRuler);
            if (document.body.contains(ruler)) {
                document.body.removeChild(ruler);
            }
        }
    };
};

export const createScreenTint = () => {
    const tint = document.createElement('div');
    tint.style.position = 'fixed';
    tint.style.inset = '0';
    tint.style.backgroundColor = 'rgba(255, 244, 224, 0.15)'; // Soft warm tint
    tint.style.pointerEvents = 'none';
    tint.style.zIndex = '2147483645';
    tint.style.mixBlendMode = 'multiply';
    tint.style.transition = 'opacity 0.5s ease-in-out';
    tint.style.opacity = '0';

    return {
        enable: () => {
            document.body.appendChild(tint);
            // trigger reflow
            void tint.offsetWidth;
            tint.style.opacity = '1';
        },
        disable: () => {
            tint.style.opacity = '0';
            setTimeout(() => {
                if (document.body.contains(tint)) {
                    document.body.removeChild(tint);
                }
            }, 500);
        }
    };
};

export const createBionicText = () => {
    let isActive = false;
    let originalNodes = new Map<HTMLElement, string>();

    return {
        enable: () => {
            if (isActive) return;
            isActive = true;

            // Apply to text heavy elements that don't have deeper complex children
            const elements = document.querySelectorAll('p, h1, h2, h3, h4, li, span, a');

            elements.forEach((el) => {
                const element = el as HTMLElement;
                // Only process leaf nodes or elements with very simple text content to avoid breaking complex React/SPA trees
                if (element.textContent && element.children.length === 0) {
                    originalNodes.set(element, element.innerHTML);

                    const text = element.textContent;
                    const words = text.split(/(\s+)/).map(word => {
                        if (word.trim().length === 0) return word; // preserve whitespace

                        // Strip punctuation for length calc if needed, but simple half is fine for MVP
                        const cleanWord = word;
                        if (cleanWord.length <= 3) {
                            return `<b style="font-weight: 800; color: inherit;">${cleanWord}</b>`;
                        } else {
                            const half = Math.ceil(cleanWord.length / 2);
                            return `<b style="font-weight: 800; color: inherit;">${cleanWord.slice(0, half)}</b>${cleanWord.slice(half)}`;
                        }
                    });

                    element.innerHTML = words.join('');
                }
            });
        },
        disable: () => {
            if (!isActive) return;
            isActive = false;

            originalNodes.forEach((html, el) => {
                if (document.body.contains(el)) {
                    el.innerHTML = html;
                }
            });
            originalNodes.clear();
        }
    };
};
