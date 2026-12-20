/**
 * script.js — Lógica Consolidada Single-Page para el Portafolio IHC "Barberos Inc."
 * Escuela Profesional de Ciencia de la Computación — UNSA
 *
 * Principios de IHC y Leyes de la Gestalt documentados:
 * - Minimización del Coste de Acceso: Sidebar colapsable con ScrollSpy bidireccional,
 *   acceso directo por pestañas/botones y navegación por teclado (ArrowLeft/ArrowRight).
 * - Conocimiento en el Mundo vs. Conocimiento en la Cabeza: Controles explícitos,
 *   contadores de slides visibles y Action Chips proactivos en el Side Drawer.
 * - Redundancia: Estados activos con combinación de ícono + texto + código de color.
 * - Fallback Visual sin CLS: Manejadores onerror/onload para imágenes de DataForge.
 */

// =========================================================================
// 1. GESTIÓN DE PLACEHOLDERS Y FALLBACK DE IMÁGENES (Regla Obligatoria)
// =========================================================================
window.handleImgLoad = function (img) {
    const slot = img.closest('.img-placeholder-slot');
    if (slot) {
        slot.classList.add('is-loaded');
        const fallback = slot.querySelector('.placeholder-fallback');
        if (fallback) fallback.style.display = 'none';
        img.style.display = 'block';
    }
};

window.handleImgError = function (img) {
    img.style.display = 'none';
    const slot = img.closest('.img-placeholder-slot');
    if (slot) {
        slot.classList.remove('is-loaded');
        const fallback = slot.querySelector('.placeholder-fallback');
        if (fallback) fallback.style.display = 'flex';
    }
};

document.addEventListener('DOMContentLoaded', () => {

    // Verificar estado inicial de todas las imágenes en contenedores de fallback
    document.querySelectorAll('.img-placeholder-slot img.dataforge-img').forEach(img => {
        if (img.complete) {
            if (img.naturalHeight > 0) {
                window.handleImgLoad(img);
            } else {
                window.handleImgError(img);
            }
        }
    });

    // =========================================================================
    // 2. CARRUSEL PROYECTO 1: QUARINTINE CHECKPOINT (Storytelling & Bocetos VR)
    // =========================================================================
    const track = document.getElementById('carouselTrack');
    if (track) {
        const slides = Array.from(track.children);
        const btnNext = document.getElementById('btnNext');
        const btnPrev = document.getElementById('btnPrev');
        const indicators = Array.from(document.querySelectorAll('.indicator'));
        let currentIndex = 0;

        const updateCarousel = (index) => {
            track.style.transform = `translateX(-${index * 100}%)`;

            indicators.forEach((indicator, i) => {
                if (i === index) {
                    indicator.classList.add('active', 'w-6', 'bg-sulley');
                    indicator.classList.remove('w-2', 'bg-gray-300');
                } else {
                    indicator.classList.remove('active', 'w-6', 'bg-sulley');
                    indicator.classList.add('w-2', 'bg-gray-300');
                }
            });

            const currentSlideNum = document.getElementById('currentSlideNum');
            if (currentSlideNum) {
                currentSlideNum.textContent = (index + 1);
            }
        };

        if (btnNext) {
            btnNext.addEventListener('click', () => {
                currentIndex = (currentIndex < slides.length - 1) ? currentIndex + 1 : 0;
                updateCarousel(currentIndex);
            });
        }

        if (btnPrev) {
            btnPrev.addEventListener('click', () => {
                currentIndex = (currentIndex > 0) ? currentIndex - 1 : slides.length - 1;
                updateCarousel(currentIndex);
            });
        }

        indicators.forEach((indicator, index) => {
            indicator.addEventListener('click', () => {
                currentIndex = index;
                updateCarousel(currentIndex);
            });
        });

        document.querySelectorAll('.slide-jump-btn').forEach((btn) => {
            btn.addEventListener('click', () => {
                const idx = parseInt(btn.getAttribute('data-index'), 10);
                if (!isNaN(idx) && idx >= 0 && idx < slides.length) {
                    currentIndex = idx;
                    updateCarousel(currentIndex);
                }
            });
        });

        document.addEventListener('keydown', (e) => {
            const carousel = document.querySelector('.carousel-container');
            if (!carousel) return;
            const rect = carousel.getBoundingClientRect();
            if (rect.top < window.innerHeight && rect.bottom > 0) {
                if (e.key === 'ArrowRight') {
                    currentIndex = (currentIndex < slides.length - 1) ? currentIndex + 1 : 0;
                    updateCarousel(currentIndex);
                } else if (e.key === 'ArrowLeft') {
                    currentIndex = (currentIndex > 0) ? currentIndex - 1 : slides.length - 1;
                    updateCarousel(currentIndex);
                }
            }
        });
    }

    // =========================================================================
    // 3. CARRUSEL PROYECTO 2: DATAFORGE (Storyboard Interactivo de 3 Escenas)
    // =========================================================================
    const storyboardTrack = document.getElementById('storyboardTrack');
    if (storyboardTrack) {
        const sbSlides = Array.from(storyboardTrack.children);
        const sbBtnNext = document.getElementById('sbBtnNext');
        const sbBtnPrev = document.getElementById('sbBtnPrev');
        const sbIndicators = Array.from(document.querySelectorAll('.sb-indicator'));
        const sbCurrentNum = document.getElementById('sbCurrentSlideNum');
        let sbCurrentIndex = 0;

        const updateStoryboardCarousel = (index) => {
            storyboardTrack.style.transform = `translateX(-${index * 100}%)`;

            sbIndicators.forEach((indicator, i) => {
                if (i === index) {
                    indicator.classList.add('active', 'w-8', 'bg-[#38BDF8]');
                    indicator.classList.remove('w-2.5', 'bg-gray-600');
                } else {
                    indicator.classList.remove('active', 'w-8', 'bg-[#38BDF8]');
                    indicator.classList.add('w-2.5', 'bg-gray-600');
                }
            });

            if (sbCurrentNum) {
                sbCurrentNum.textContent = (index + 1);
            }
        };

        if (sbBtnNext) {
            sbBtnNext.addEventListener('click', () => {
                sbCurrentIndex = (sbCurrentIndex < sbSlides.length - 1) ? sbCurrentIndex + 1 : 0;
                updateStoryboardCarousel(sbCurrentIndex);
            });
        }

        if (sbBtnPrev) {
            sbBtnPrev.addEventListener('click', () => {
                sbCurrentIndex = (sbCurrentIndex > 0) ? sbCurrentIndex - 1 : sbSlides.length - 1;
                updateStoryboardCarousel(sbCurrentIndex);
            });
        }

        sbIndicators.forEach((indicator, idx) => {
            indicator.addEventListener('click', () => {
                sbCurrentIndex = idx;
                updateStoryboardCarousel(sbCurrentIndex);
            });
        });

        document.querySelectorAll('.sb-jump-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const idx = parseInt(btn.getAttribute('data-sb-index'), 10);
                if (!isNaN(idx) && idx >= 0 && idx < sbSlides.length) {
                    sbCurrentIndex = idx;
                    updateStoryboardCarousel(sbCurrentIndex);
                }
            });
        });

        document.addEventListener('keydown', (e) => {
            const carouselElem = document.querySelector('.storyboard-carousel-container');
            if (!carouselElem) return;
            const rect = carouselElem.getBoundingClientRect();
            if (rect.top < window.innerHeight && rect.bottom > 0) {
                if (e.key === 'ArrowRight') {
                    sbCurrentIndex = (sbCurrentIndex < sbSlides.length - 1) ? sbCurrentIndex + 1 : 0;
                    updateStoryboardCarousel(sbCurrentIndex);
                } else if (e.key === 'ArrowLeft') {
                    sbCurrentIndex = (sbCurrentIndex > 0) ? sbCurrentIndex - 1 : sbSlides.length - 1;
                    updateStoryboardCarousel(sbCurrentIndex);
                }
            }
        });
    }

    // =========================================================================
    // 4. PESTAÑAS INTERACTIVAS HTA (#df-hta)
    // =========================================================================
    const tabButtons = document.querySelectorAll('.hta-tab-btn');
    const tabPanes = document.querySelectorAll('.hta-tab-pane');

    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const targetTab = button.getAttribute('data-tab');

            tabButtons.forEach(btn => {
                btn.classList.remove('active', 'bg-[#0088CC]', 'text-white', 'border-[#38BDF8]');
                btn.classList.add('bg-gray-800/80', 'text-gray-300', 'border-gray-700');
            });
            button.classList.add('active', 'bg-[#0088CC]', 'text-white', 'border-[#38BDF8]');
            button.classList.remove('bg-gray-800/80', 'text-gray-300', 'border-gray-700');

            tabPanes.forEach(pane => {
                if (pane.id === targetTab) {
                    pane.classList.add('active');
                } else {
                    pane.classList.remove('active');
                }
            });
        });
    });

    // =========================================================================
    // 5. MAQUETA INTERACTIVA DE DATAFORGE (Lienzo DAG + Side Drawer + Simulador)
    // =========================================================================
    const nodeData = {
        'node-01': {
            title: '01 | INGESTA (Producer)',
            role: 'Captura y serialización de eventos de entrada.',
            recibe: 'HTTP Webhooks / Sensores IoT / Logs en crudo',
            transform: 'Validación de esquema y serialización Avro/JSON',
            entrega: 'Flujo estructurado continuo a Kafka Topic',
            awsCompat: 'Compatible con sesión AWS del curso (EC2 t2.micro / Free Tier)',
            chips: [
                '¿Qué función cumple este nodo?',
                '¿Por qué usar serialización Avro en lugar de JSON crudo?',
                '¿Se puede simplificar para evitar sobreingeniería?',
                '¿Qué restricciones tiene en AWS Educate?'
            ],
            chatMessage: 'El nodo de Ingesta actúa como productor desacoplado. Garantiza que la tasa de entrada se amortigüe antes de llegar a los subagentes analíticos.'
        },
        'node-02': {
            title: '02 | BROKER KAFKA / PARTICIONAMIENTO',
            role: 'Distribución y particionamiento paralelo en tiempo real.',
            recibe: 'Event stream sin procesar desde Ingesta',
            transform: 'Particionamiento por clave de usuario y buffer en cola',
            entrega: 'JSON stream particionado a 2 subagentes en paralelo',
            awsCompat: 'Compatible con sesión AWS del curso (Docker Compose en EC2)',
            chips: [
                '¿Qué función cumple este nodo?',
                '¿Por qué se divide en dos ramas?',
                '¿Se puede simplificar para evitar sobreingeniería?',
                '¿Qué restricciones tiene en AWS Educate?'
            ],
            chatMessage: 'Broker Kafka desacopla la producción del consumo. Permite particionar los eventos para que el Subagente 01 (Filtro) y Subagente 02 (Enriquecimiento) consuman simultáneamente en paralelo sin bloquearse.'
        },
        'node-03a': {
            title: '03A | SUBAGENTE IA 01 (Filtro de Registros Inválidos)',
            role: 'Subagente en paralelo dedicado exclusivamente a filtrar registros inválidos.',
            recibe: 'Partición 0 desde Broker Kafka',
            transform: 'Solo filtra registros inválidos (Agregaciones complejas: Desactivadas)',
            entrega: 'Dataset limpio verificado hacia almacenamiento AWS',
            awsCompat: 'Compatible con sesión AWS del curso (Contenedor aislado)',
            chips: [
                '¿Por qué este subagente solo filtra registros inválidos sin agregaciones complejas?',
                '¿Cómo se conecta con la etapa anterior (Kafka Topic)?',
                '¿Cómo se guarda el historial Micro sin alterar el lienzo Macro?',
                '¿Qué restricciones tiene en AWS Educate?'
            ],
            chatMessage: 'Ajuste aplicado en memoria Micro: Según pidió el profesor, este subagente solo filtra registros inválidos y omite agregaciones complejas, consumiendo directamente de la Partición 0 de Kafka sin alterar el resto del lienzo Macro.'
        },
        'node-03b': {
            title: '03B | SUBAGENTE IA 02 (Enriquecimiento Contextual)',
            role: 'Subagente en paralelo enfocado en metadatos semánticos.',
            recibe: 'Partición 1 desde Broker Kafka',
            transform: 'Clasificación semántica y adición de etiquetas de auditoría',
            entrega: 'Eventos enriquecidos hacia almacenamiento AWS',
            awsCompat: 'Compatible con sesión AWS del curso (Worker ligero)',
            chips: [
                '¿Qué función cumple este nodo?',
                '¿Cómo opera en paralelo con el Subagente 01 sin bloquearse?',
                '¿Se puede simplificar para evitar sobreingeniería?',
                '¿Qué restricciones tiene en AWS Educate?'
            ],
            chatMessage: 'Subagente 02 ejecuta enriquecimiento en su propio hilo paralelo. Ambas ramas (03A y 03B) convergen en el almacenamiento AWS.'
        },
        'node-04': {
            title: '04 | ALMACENAMIENTO AWS (Límite Cuenta Estudiantil)',
            role: 'Persistencia duradera acotada a los permisos académicos de AWS Educate.',
            recibe: 'Salidas sincronizadas de Subagente IA 01 y Subagente IA 02',
            transform: 'Formato Parquet columnar y particionado por fecha',
            entrega: 'Bucket S3 académico listo para consulta sin exceder créditos',
            awsCompat: 'Compatible con sesión AWS del curso (Amazon S3 estándar)',
            chips: [
                '¿Qué función cumple este nodo?',
                '¿Cómo aseguramos no exceder el límite de la cuenta estudiantil AWS?',
                '¿Se puede simplificar para evitar sobreingeniería?',
                '¿Qué restricciones tiene en AWS Educate?'
            ],
            chatMessage: 'El nodo 04 consolida las ramas paralelas en un bucket Amazon S3 compatible con las cuotas y permisos de AWS Educate, evitando servicios bloqueados.'
        }
    };

    const dagNodes = document.querySelectorAll('.interactive-dag-node');
    const drawerTitle = document.getElementById('drawerNodeTitle');
    const drawerRole = document.getElementById('drawerNodeRole');
    const drawerRecibe = document.getElementById('drawerRecibe');
    const drawerTransform = document.getElementById('drawerTransform');
    const drawerEntrega = document.getElementById('drawerEntrega');
    const drawerAws = document.getElementById('drawerAws');
    const drawerChipsContainer = document.getElementById('drawerChipsContainer');
    const drawerAiMessage = document.getElementById('drawerAiMessage');

    const selectNode = (nodeId) => {
        const data = nodeData[nodeId];
        if (!data) return;

        dagNodes.forEach(n => {
            n.classList.remove('ring-4', 'ring-[#38BDF8]', 'shadow-[0_0_20px_rgba(56,189,248,0.5)]');
        });
        const currentElem = document.querySelector(`.interactive-dag-node[data-node="${nodeId}"]`);
        if (currentElem) {
            currentElem.classList.add('ring-4', 'ring-[#38BDF8]', 'shadow-[0_0_20px_rgba(56,189,248,0.5)]');
        }

        if (drawerTitle) drawerTitle.textContent = data.title;
        if (drawerRole) drawerRole.textContent = data.role;
        if (drawerRecibe) drawerRecibe.textContent = data.recibe;
        if (drawerTransform) drawerTransform.textContent = data.transform;
        if (drawerEntrega) drawerEntrega.textContent = data.entrega;
        if (drawerAws) {
            drawerAws.innerHTML = `<i class="fa-solid fa-circle-check"></i> ${data.awsCompat}`;
        }
        if (drawerAiMessage) drawerAiMessage.textContent = data.chatMessage;

        if (drawerChipsContainer) {
            drawerChipsContainer.innerHTML = '';
            data.chips.forEach(chipText => {
                const chipBtn = document.createElement('button');
                chipBtn.type = 'button';
                chipBtn.className = 'text-left text-xs bg-[#1E293B] hover:bg-[#9333EA]/30 text-purple-200 border border-purple-500/30 hover:border-purple-400 rounded-xl px-3 py-2 transition flex items-center gap-2 group';
                chipBtn.innerHTML = `<i class="fa-solid fa-wand-magic-sparkles text-[#38BDF8] text-[10px] group-hover:scale-110 transition-transform shrink-0"></i><span>${chipText}</span>`;
                chipBtn.addEventListener('click', () => {
                    if (drawerAiMessage) {
                        drawerAiMessage.textContent = `Respuesta contextual aislada (${data.title}) sobre "${chipText}": El componente mantiene su contrato de entrada/salida validado dentro de AWS Educate y preserva el historial Micro sin alterar el grafo Macro.`;
                        drawerAiMessage.parentElement.classList.add('ring-2', 'ring-[#A855F7]');
                        setTimeout(() => drawerAiMessage.parentElement.classList.remove('ring-2', 'ring-[#A855F7]'), 900);
                    }
                });
                drawerChipsContainer.appendChild(chipBtn);
            });
        }
    };

    dagNodes.forEach(node => {
        node.addEventListener('click', () => {
            const nodeId = node.getAttribute('data-node');
            selectNode(nodeId);
        });
    });

    if (dagNodes.length > 0) {
        selectNode('node-02');
    }

    // Simulador de Estrés SLA (5k - 250k eps)
    const stressSlider = document.getElementById('stressSlider');
    const stressValueDisplay = document.getElementById('stressValueDisplay');
    const slaLatencyDisplay = document.getElementById('slaLatencyDisplay');
    const slaStatusBadge = document.getElementById('slaStatusBadge');

    if (stressSlider) {
        stressSlider.addEventListener('input', (e) => {
            const val = parseInt(e.target.value, 10);
            if (stressValueDisplay) {
                stressValueDisplay.textContent = `${val.toLocaleString()} eps`;
            }
            const latency = Math.round(18 + (val / 250000) * 145);
            if (slaLatencyDisplay) {
                slaLatencyDisplay.textContent = `${latency} ms`;
            }
            if (slaStatusBadge) {
                if (latency < 130) {
                    slaStatusBadge.className = 'text-xs font-bold px-2.5 py-0.5 rounded-full bg-[#84CC16]/20 text-[#A3E635] border border-[#84CC16]/40 flex items-center gap-1';
                    slaStatusBadge.innerHTML = '<i class="fa-solid fa-check-circle"></i> SLA p99 < 200 ms';
                } else {
                    slaStatusBadge.className = 'text-xs font-bold px-2.5 py-0.5 rounded-full bg-[#F59E0B]/20 text-[#F59E0B] border border-[#F59E0B]/40 flex items-center gap-1';
                    slaStatusBadge.innerHTML = '<i class="fa-solid fa-triangle-exclamation"></i> Carga Alta (p99 < 200 ms)';
                }
            }
        });
    }

    // =========================================================================
    // 6. SIDEBAR COLAPSABLE Y SCROLLSPY UNIFICADO (VR + DATAFORGE)
    // =========================================================================
    const sidebar = document.getElementById('sidebar');
    const sidebarWrapper = document.getElementById('sidebar-wrapper');
    const toggleSidebarBtn = document.getElementById('toggleSidebarBtn');
    const desktopToggleBtn = document.getElementById('desktopToggleBtn');
    const sidebarIconMobile = document.getElementById('sidebarIconMobile');
    const sidebarIconDesktop = document.getElementById('sidebarIconDesktop');
    const allSpyLinks = document.querySelectorAll('.spy-link, .spy-link-df');

    const sectionIds = [
        'inicio',
        'vr-project',
        'fase1',
        'fase2',
        'fase3',
        'fase4',
        'fase5',
        'dataforge-project',
        'df-usuarios',
        'df-hta',
        'df-needfinding',
        'df-necesidades',
        'df-storyboard',
        'df-papers'
    ];
    const sections = sectionIds.map(id => document.getElementById(id)).filter(Boolean);

    let isSidebarExpanded = false;

    const toggleSidebar = () => {
        isSidebarExpanded = !isSidebarExpanded;
        if (isSidebarExpanded) {
            sidebar.classList.add('sidebar-expanded');
            if (sidebarIconDesktop) sidebarIconDesktop.classList.add('rotate-180-custom');
        } else {
            sidebar.classList.remove('sidebar-expanded');
            if (sidebarIconDesktop) sidebarIconDesktop.classList.remove('rotate-180-custom');
        }
    };

    const toggleMobileSidebar = () => {
        const isHidden = sidebarWrapper.classList.contains('-translate-x-full');
        if (isHidden) {
            sidebarWrapper.classList.remove('-translate-x-full');
            if (sidebarIconMobile) sidebarIconMobile.classList.add('rotate-180-custom');
            if (!isSidebarExpanded) toggleSidebar();
        } else {
            sidebarWrapper.classList.add('-translate-x-full');
            if (sidebarIconMobile) sidebarIconMobile.classList.remove('rotate-180-custom');
            if (isSidebarExpanded) toggleSidebar();
        }
    };

    if (desktopToggleBtn) desktopToggleBtn.addEventListener('click', toggleSidebar);
    if (toggleSidebarBtn) toggleSidebarBtn.addEventListener('click', toggleMobileSidebar);

    const observerOptions = {
        root: null,
        rootMargin: '-18% 0px -62% 0px',
        threshold: 0
    };

    const scrollSpyObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && entry.target.id) {
                const id = entry.target.id;

                allSpyLinks.forEach(link => link.classList.remove('active'));

                const activeLinks = document.querySelectorAll(`.spy-link[href="#${id}"], .spy-link-df[href="#${id}"]`);
                activeLinks.forEach(link => link.classList.add('active'));

                // Si es una subsección de Proyecto 1 (#fase1..#fase5), resaltar también #vr-project
                if (id.startsWith('fase')) {
                    document.querySelectorAll('.spy-link[href="#vr-project"]').forEach(l => l.classList.add('active'));
                }

                // Si es una subsección de Proyecto 2 (#df-...), resaltar también #dataforge-project
                if (id.startsWith('df-')) {
                    document.querySelectorAll('.spy-link-df[href="#dataforge-project"]').forEach(l => l.classList.add('active'));
                }
            }
        });
    }, observerOptions);

    sections.forEach(sec => scrollSpyObserver.observe(sec));

    // =========================================================================
    // 7. HEADER FIJO Y BOTÓN BACK TO TOP
    // =========================================================================
    const header = document.querySelector('header');
    if (header) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 20) {
                header.classList.add('shadow-md', 'py-1');
                header.classList.remove('shadow-sm', 'py-0');
            } else {
                header.classList.add('shadow-sm', 'py-0');
                header.classList.remove('shadow-md', 'py-1');
            }
        });
    }

    const backToTopBtn = document.getElementById('backToTopBtn');
    if (backToTopBtn) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 400) {
                backToTopBtn.classList.remove('translate-y-24', 'opacity-0');
                backToTopBtn.classList.add('translate-y-0', 'opacity-100');
            } else {
                backToTopBtn.classList.add('translate-y-24', 'opacity-0');
                backToTopBtn.classList.remove('translate-y-0', 'opacity-100');
            }
        });

        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
});
