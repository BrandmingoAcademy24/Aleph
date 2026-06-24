document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. SERVICE MEGA DROPDOWN TAB TOGGLING ---
    const tabButtons = document.querySelectorAll('.tab-nav-btn');
    const contentPanes = document.querySelectorAll('.tab-content-pane');

    tabButtons.forEach(button => {
        button.addEventListener('mouseenter', () => {
            // Remove active states from all tabs and panes
            tabButtons.forEach(btn => btn.classList.remove('active-tab'));
            contentPanes.forEach(pane => pane.classList.remove('active-pane'));

            // Add active state to the current hovered tab
            button.classList.add('active-tab');
            const targetPaneId = button.getAttribute('data-target');
            const paneElement = document.getElementById(targetPaneId);
            
            if (paneElement) {
                paneElement.classList.add('active-pane');
            }
        });
    });

    // --- 2. GLOBAL POPUP MODAL CONTROLLER ---
    const openModalButtons = document.querySelectorAll('.open-modal-trigger-btn');
    const closeModalBtn = document.getElementById('closeModalBtn');
    const modalOverlay = document.getElementById('consultationModal');

    // Trigger open on any register click button
    openModalButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            modalOverlay.classList.add('modal-active');
            document.body.style.overflow = 'hidden'; // Prevents background body scrolling
        });
    });

    // Close window trigger actions
    if (modalOverlay && closeModalBtn) {
        closeModalBtn.addEventListener('click', () => {
            modalOverlay.classList.remove('modal-active');
            document.body.style.overflow = ''; // Restores scrolling
        });

        // Close modal when clicking outside the container box
        modalOverlay.addEventListener('click', (e) => {
            if (e.target === modalOverlay) {
                modalOverlay.classList.remove('modal-active');
                document.body.style.overflow = '';
            }
        });
    }
});

// --- 3. DYNAMIC METRICS COUNTER ANIMATION DISPATCHER ---
const initLiveCountersAnimation = () => {
    const counterElements = document.querySelectorAll('.counter-live-number');
    const animationSpeedFactor = 150; // Controls how fast numbers tick upwards

    const animateCounterNode = (element) => {
        const updateTick = () => {
            const targetMaxNumber = parseInt(element.getAttribute('data-target'), 10);
            const currentDisplayedValue = parseInt(element.innerText, 10);
            const incrementStep = Math.ceil(targetMaxNumber / animationSpeedFactor);

            if (currentDisplayedValue < targetMaxNumber) {
                element.innerText = Math.min(currentDisplayedValue + incrementStep, targetMaxNumber);
                setTimeout(updateTick, 15);
            } else {
                element.innerText = targetMaxNumber; // Hard freeze precisely on targets limits bounding path
            }
        };
        updateTick();
    };

    // Intersection observer triggers routine only when node handles layout viewport cross checks
    const observerConfiguration = { threshold: 0.25, triggerOnce: true };
    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounterNode(entry.target);
                observer.unobserve(entry.target); // Release track loops once active counters finalize values
            }
        });
    }, observerConfiguration);

    counterElements.forEach(el => observer.observe(el));
};

// Fire counter setup configurations loops once system signals processing ready
document.addEventListener('DOMContentLoaded', () => {
    // If your application code scope initialization contains generic loops, map this alongside them cleanly
    initLiveCountersAnimation();
});

// --- 4. DYNAMIC PODCAST PLATFORM PLAYLIST CONTROLLER ---
const initPodcastPlaylistEngine = () => {
    const playlistCards = document.querySelectorAll('.playlist-item-card');
    
    // Main player element hooks
    const playerTitle = document.querySelector('.episode-title-heading');
    const playerIndex = document.querySelector('.episode-index-lbl');
    const playerTotalDuration = document.querySelector('.time-stamp-total');

    playlistCards.forEach(card => {
        card.addEventListener('click', () => {
            // Remove selection state from all active tracks nodes
            playlistCards.forEach(c => c.classList.remove('active-track-selected'));
            
            // Activate current card row instance
            card.classList.add('active-track-selected');

            // Extraction metrics properties out of card dataset structures
            const trackTitle = card.querySelector('h4').innerText;
            const trackMeta = card.querySelector('.item-meta-lbl').innerText;
            const trackDuration = card.querySelector('.track-duration-stamp').innerText;

            // Update main core visual text frames inside video layouts container safely
            if (playerTitle && playerIndex && playerTotalDuration) {
                // Subtle opacity flash animation effect to mimic dynamic loading state transitions
                const playerContainer = document.querySelector('.player-meta-content-inside-box');
                if (playerContainer) {
                    playerContainer.style.opacity = '0.3';
                    playerContainer.style.transform = 'translateY(2px)';
                    playerContainer.style.transition = 'all 0.2s ease';
                }

                setTimeout(() => {
                    playerTitle.innerText = trackTitle;
                    playerIndex.innerText = trackMeta;
                    playerTotalDuration.innerText = trackDuration;
                    
                    if (playerContainer) {
                        playerContainer.style.opacity = '1';
                        playerContainer.style.transform = 'translateY(0)';
                    }
                }, 200);
            }
        });
    });
};

// Hook function onto structural system loading arrays sequence loop
document.addEventListener('DOMContentLoaded', () => {
    initPodcastPlaylistEngine();
});

// --- 5. INTERACTIVE SWIPE STACK CARD DISPATCHER ---
const initSwipeStackEngine = () => {
    const deckContainer = document.getElementById('swipeStackDeck');
    if (!deckContainer) return;

    let cardNodes = Array.from(deckContainer.querySelectorAll('.stack-card-node'));
    let executionMutex = false; // Prevents double animation click collisions

    const cycleNextStackNode = () => {
        if (executionMutex || cardNodes.length <= 1) return;
        executionMutex = true;

        const currentFrontNode = cardNodes[0];

        // 1. Fire left exit translate slide out transitions animations
        currentFrontNode.classList.add('swipe-exit-active');

        setTimeout(() => {
            // 2. Reposition the card behind the stack visually
            currentFrontNode.classList.remove('swipe-exit-active', 'active-front');
            deckContainer.appendChild(currentFrontNode); // Physically moves element to end of wrapper inside HTML document

            // 3. Re-index the tracking array loop
            cardNodes.push(cardNodes.shift());

            // 4. Reset programmatic variable structural indices
            cardNodes.forEach((card, index) => {
                card.style.setProperty('--card-index', index);
                if (index === 0) {
                    card.classList.add('active-front');
                }
            });

            executionMutex = false;
        }, 500); // Sequence mapping matches CSS translate speeds properties bounds exactly
    };

    // Attach click events on stack deck action triggers buttons
    deckContainer.addEventListener('click', (event) => {
        const matchingCtaTrigger = event.target.closest('.stack-action-swipe-btn');
        if (matchingCtaTrigger) {
            cycleNextStackNode();
        }
    });
};

// Hook functional runner routine into application loading framework lifecycle sequential array loops
document.addEventListener('DOMContentLoaded', () => {
    initSwipeStackEngine();
});

// --- 6. 100x HIGHER-END INTERACTIVE GLOBE PLATFORM CONTROLLER ---
const initGlobalPresenceMapEngine = () => {
    const geoPins = document.querySelectorAll('.geo-marker-pin-wrapper');
    const locationPills = document.querySelectorAll('.presence-pill:not(.dropdown-pill)');
    const popupCard = document.getElementById('officePopupCard');
    const closePopupBtn = document.getElementById('closePopupBtn');

    // Dataset coords configurations mapping the image bounds precisely
    const officesConfigurationMap = {
        india: { name: "India Head Office", loc: "New Delhi, India", phone: "+91 11 4567 890", topOffset: "21%", leftOffset: "54%" },
        usa: { name: "USA Operations Branch", loc: "New York, USA", phone: "+1 212 555 0199", topOffset: "12%", leftOffset: "8%" },
        germany: { name: "Euro Compliance Hub", loc: "Frankfurt, Germany", phone: "+49 69 1234 5678", topOffset: "6%", leftOffset: "34%" },
        singapore: { name: "APAC Regional Office", loc: "Singapore Hub", phone: "+65 6789 0123", topOffset: "31%", leftOffset: "59%" },
        australia: { name: "Oceania Center", loc: "Sydney, Australia", phone: "+61 2 9876 5432", topOffset: "44%", leftOffset: "66%" }
    };

    const activateOfficeTrack = (officeKey) => {
        const data = officesConfigurationMap[officeKey];
        if (!data || !popupCard) return;

        // Render contents smoothly into info box popup template fields
        document.getElementById('popupOfficeName').innerText = data.name;
        document.getElementById('popupOfficeLoc').innerText = data.loc;
        document.getElementById('popupOfficePhone').innerText = data.phone;

        // Reposition the popup container coordinates right on top of its pin asset marker targets
        popupCard.style.top = data.topOffset;
        popupCard.style.left = data.leftOffset;

        // Active state changes mapping
        popupCard.classList.add('popup-visible');

        geoPins.forEach(pin => {
            pin.classList.remove('active-focus');
            if (pin.getAttribute('data-target-office') === officeKey) {
                pin.classList.add('active-focus');
            }
        });

        locationPills.forEach(pill => {
            pill.classList.remove('active-pill');
            if (pill.getAttribute('data-location') === officeKey) {
                pill.classList.add('active-pill');
            }
        });
    };

    // Hover triggers over pins
    geoPins.forEach(pin => {
        pin.addEventListener('mouseenter', () => {
            const officeKey = pin.getAttribute('data-target-office');
            activateOfficeTrack(officeKey);
        });
    });

    // Click triggers over list elements pills
    locationPills.forEach(pill => {
        pill.addEventListener('click', () => {
            const officeKey = pill.getAttribute('data-location');
            activateOfficeTrack(officeKey);
        });
    });

    // Dismiss trigger bindings action routines
    if (closePopupBtn && popupCard) {
        closePopupBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            popupCard.classList.remove('popup-visible');
            geoPins.forEach(pin => pin.classList.remove('active-focus'));
        });
    }
};

document.addEventListener('DOMContentLoaded', () => {
    initGlobalPresenceMapEngine();
});

// --- 7. CONSULTATION FORM CHARACTERS LIVE COUNTER SYSTEM ---
const initConsultationFormEngine = () => {
    const textareaNode = document.getElementById('formTextareaField');
    const counterLabel = document.getElementById('textareaCounter');

    if (textareaNode && counterLabel) {
        textareaNode.addEventListener('input', (event) => {
            const currentStringLength = event.target.value.length;
            counterLabel.innerText = `${currentStringLength} / 1000`;
        });
    }
};

document.addEventListener('DOMContentLoaded', () => {
    initConsultationFormEngine();
});