document.addEventListener('DOMContentLoaded', () => {
    const typeSelect = document.getElementById('calc-type');
    const designSelect = document.getElementById('calc-design');
    const extraSelect = document.getElementById('calc-extra');
    const totalDisplay = document.getElementById('total-price');

    function calculate() {
        const typeVal = parseInt(typeSelect.value) || 0;
        const designVal = parseInt(designSelect.value) || 0;
        const extraVal = parseInt(extraSelect.value) || 0;

        const total = typeVal + designVal + extraVal;
        
        // Форматируем число с пробелами (например, 30 000)
        totalDisplay.textContent = total.toLocaleString('ru-RU') + ' ₽';
    }

    // Слушаем изменения в любом из селектов
    typeSelect.addEventListener('change', calculate);
    designSelect.addEventListener('change', calculate);
    extraSelect.addEventListener('change', calculate);
});