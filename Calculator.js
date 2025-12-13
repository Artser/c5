/**
 * Класс Calculator - реализует логику калькулятора
 */
export class Calculator {
    constructor() {
        this.currentInput = '0';
        this.shouldResetDisplay = false;
    }

    /**
     * Добавляет число к текущему вводу
     * @param {string} number - Цифра для добавления
     * @returns {string} - Текущее значение дисплея
     */
    appendNumber(number) {
        if (this.shouldResetDisplay) {
            this.currentInput = '0';
            this.shouldResetDisplay = false;
        }
        
        if (this.currentInput === '0') {
            this.currentInput = number;
        } else {
            this.currentInput += number;
        }
        return this.currentInput;
    }

    /**
     * Добавляет десятичную точку к текущему вводу
     * @returns {string} - Текущее значение дисплея
     */
    appendDecimal() {
        if (this.shouldResetDisplay) {
            this.currentInput = '0';
            this.shouldResetDisplay = false;
        }
        
        if (!this.currentInput.includes('.')) {
            this.currentInput += '.';
        }
        return this.currentInput;
    }

    /**
     * Добавляет оператор к текущему вводу
     * @param {string} operator - Оператор (+, -, *, /)
     * @returns {string} - Текущее значение дисплея
     */
    appendOperator(operator) {
        if (this.shouldResetDisplay) {
            this.shouldResetDisplay = false;
        }
        
        const lastChar = this.currentInput[this.currentInput.length - 1];
        if (['+', '-', '*', '/'].includes(lastChar)) {
            this.currentInput = this.currentInput.slice(0, -1) + operator;
        } else {
            this.currentInput += operator;
        }
        return this.currentInput;
    }

    /**
     * Вычисляет результат выражения
     * @returns {string} - Результат вычисления или 'Ошибка'
     */
    calculate() {
        try {
            // Заменяем × на * для вычисления
            let expression = this.currentInput.replace(/×/g, '*');
            
            // Проверяем на деление на ноль
            if (expression.includes('/0') && !expression.includes('/0.')) {
                this.currentInput = 'Ошибка';
                this.shouldResetDisplay = true;
                return 'Ошибка';
            }
            
            const result = Function('"use strict"; return (' + expression + ')')();
            
            if (isNaN(result) || !isFinite(result)) {
                this.currentInput = 'Ошибка';
                this.shouldResetDisplay = true;
                return 'Ошибка';
            } else {
                this.currentInput = result.toString();
                this.shouldResetDisplay = true;
                return this.currentInput;
            }
        } catch (error) {
            this.currentInput = 'Ошибка';
            this.shouldResetDisplay = true;
            return 'Ошибка';
        }
    }

    /**
     * Очищает дисплей и сбрасывает состояние
     * @returns {string} - '0'
     */
    clearDisplay() {
        this.currentInput = '0';
        this.shouldResetDisplay = false;
        return this.currentInput;
    }

    /**
     * Удаляет последний символ из текущего ввода
     * @returns {string} - Текущее значение дисплея
     */
    deleteLast() {
        if (this.shouldResetDisplay) {
            return this.clearDisplay();
        }
        
        if (this.currentInput.length > 1) {
            this.currentInput = this.currentInput.slice(0, -1);
        } else {
            this.currentInput = '0';
        }
        return this.currentInput;
    }

    /**
     * Получает текущее значение дисплея
     * @returns {string} - Текущее значение
     */
    getDisplay() {
        return this.currentInput;
    }
}


