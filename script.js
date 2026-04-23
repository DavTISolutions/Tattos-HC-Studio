document.addEventListener('DOMContentLoaded', () => {
    
    const WHATSAPP_NUMBER = '525648325271'; // Tu número de WhatsApp
    
    let selectedStyle = null;
    let selectedSize = null;
    let basePrice = 0;
    let styleMultiplier = 1;

    const styleCards = document.querySelectorAll('#style-options .option-card');
    const sizeCards = document.querySelectorAll('#size-options .option-card');
    const priceDisplay = document.getElementById('estimated-price');
    const btnWhatsapp = document.getElementById('btn-whatsapp');
    const ideaDesc = document.getElementById('idea-desc');
    const waFloat = document.getElementById('wa-float');

    waFloat.href = `https://wa.me/${WHATSAPP_NUMBER}?text=Hola,%20me%20interesa%20agendar%20una%20cita%20en%20el%20estudio.`;

    function handleSelection(cards, type) {
        cards.forEach(card => {
            card.addEventListener('click', () => selectCard(card, cards, type));
            card.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    selectCard(card, cards, type);
                }
            });
        });
    }

    function selectCard(card, cards, type) {
        cards.forEach(c => c.classList.remove('active'));
        card.classList.add('active');

        if (type === 'style') {
            selectedStyle = card.innerText;
            styleMultiplier = parseFloat(card.dataset.multiplier);
        } else if (type === 'size') {
            selectedSize = card.innerText;
            basePrice = parseInt(card.dataset.base);
        }
        calculatePrice();
    }

    handleSelection(styleCards, 'style');
    handleSelection(sizeCards, 'size');

    function calculatePrice() {
        if (selectedStyle && selectedSize) {
            const finalPrice = Math.round(basePrice * styleMultiplier);
            priceDisplay.innerText = `$${finalPrice.toLocaleString('es-MX')} MXN`;
            btnWhatsapp.disabled = false;
            updateWhatsappLink(finalPrice);
        }
    }

    function updateWhatsappLink(price) {
        const desc = ideaDesc.value.trim() ? `\n\n*Idea:* ${ideaDesc.value}` : '';
        const message = `¡Hola! He usado el cotizador de la web y me gustaría agendar un tatuaje.
        
*Detalles del Proyecto:*
- *Estilo:* ${selectedStyle}
- *Tamaño:* ${selectedSize}${desc}
- *Presupuesto Estimado:* $${price.toLocaleString('es-MX')} MXN

¿Podemos agendar una sesión para revisar el diseño?`;

        const encodedMessage = encodeURIComponent(message);
        
        btnWhatsapp.onclick = () => {
            window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`, '_blank');
        };
    }

    ideaDesc.addEventListener('input', () => {
        if (selectedStyle && selectedSize) { calculatePrice(); }
    });
});