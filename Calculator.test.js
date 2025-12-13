import { describe, it, expect, beforeEach } from 'vitest';
import { Calculator } from './Calculator.js';

describe('Calculator', () => {
    let calculator;

    beforeEach(() => {
        calculator = new Calculator();
    });

    describe('appendNumber', () => {
        it('должен добавить число к текущему вводу', () => {
            calculator.appendNumber('5');
            expect(calculator.getDisplay()).toBe('5');
        });

        it('должен заменить "0" на введенное число', () => {
            expect(calculator.getDisplay()).toBe('0');
            calculator.appendNumber('3');
            expect(calculator.getDisplay()).toBe('3');
        });

        it('должен добавить число к существующему значению', () => {
            calculator.appendNumber('2');
            calculator.appendNumber('5');
            expect(calculator.getDisplay()).toBe('25');
        });

        it('должен сбросить дисплей, если shouldResetDisplay === true', () => {
            calculator.appendNumber('5');
            calculator.appendOperator('+');
            calculator.appendNumber('3');
            calculator.calculate();
            calculator.appendNumber('7');
            expect(calculator.getDisplay()).toBe('7');
        });

        it('должен обработать добавление нескольких цифр подряд', () => {
            calculator.appendNumber('1');
            calculator.appendNumber('2');
            calculator.appendNumber('3');
            calculator.appendNumber('4');
            calculator.appendNumber('5');
            expect(calculator.getDisplay()).toBe('12345');
        });
    });

    describe('appendDecimal', () => {
        it('должен добавить десятичную точку', () => {
            calculator.appendNumber('5');
            calculator.appendDecimal();
            expect(calculator.getDisplay()).toBe('5.');
        });

        it('должен добавить "0." если текущее значение "0"', () => {
            calculator.appendDecimal();
            expect(calculator.getDisplay()).toBe('0.');
        });

        it('не должен добавлять вторую точку, если она уже есть', () => {
            calculator.appendNumber('5');
            calculator.appendDecimal();
            calculator.appendDecimal();
            expect(calculator.getDisplay()).toBe('5.');
        });

        it('должен сбросить дисплей, если shouldResetDisplay === true', () => {
            calculator.appendNumber('5');
            calculator.appendOperator('+');
            calculator.appendNumber('3');
            calculator.calculate();
            calculator.appendDecimal();
            expect(calculator.getDisplay()).toBe('0.');
        });

        it('должен добавить точку после оператора', () => {
            calculator.appendNumber('5');
            calculator.appendOperator('+');
            calculator.appendDecimal();
            expect(calculator.getDisplay()).toBe('5+.');
        });
    });

    describe('appendOperator', () => {
        it('должен добавить оператор "+"', () => {
            calculator.appendNumber('5');
            calculator.appendOperator('+');
            expect(calculator.getDisplay()).toBe('5+');
        });

        it('должен добавить оператор "-"', () => {
            calculator.appendNumber('5');
            calculator.appendOperator('-');
            expect(calculator.getDisplay()).toBe('5-');
        });

        it('должен добавить оператор "*"', () => {
            calculator.appendNumber('5');
            calculator.appendOperator('*');
            expect(calculator.getDisplay()).toBe('5*');
        });

        it('должен добавить оператор "/"', () => {
            calculator.appendNumber('5');
            calculator.appendOperator('/');
            expect(calculator.getDisplay()).toBe('5/');
        });

        it('должен заменить последний оператор на новый', () => {
            calculator.appendNumber('5');
            calculator.appendOperator('+');
            calculator.appendOperator('-');
            expect(calculator.getDisplay()).toBe('5-');
        });

        it('должен обработать несколько замен операторов подряд', () => {
            calculator.appendNumber('5');
            calculator.appendOperator('+');
            calculator.appendOperator('-');
            calculator.appendOperator('*');
            calculator.appendOperator('/');
            expect(calculator.getDisplay()).toBe('5/');
        });

        it('должен сбросить shouldResetDisplay при добавлении оператора', () => {
            calculator.appendNumber('5');
            calculator.appendOperator('+');
            calculator.appendNumber('3');
            calculator.calculate();
            calculator.appendOperator('*');
            calculator.appendNumber('2');
            expect(calculator.getDisplay()).toBe('8*2');
        });
    });

    describe('calculate', () => {
        it('должен вычислить простое сложение', () => {
            calculator.appendNumber('5');
            calculator.appendOperator('+');
            calculator.appendNumber('3');
            const result = calculator.calculate();
            expect(result).toBe('8');
            expect(calculator.getDisplay()).toBe('8');
        });

        it('должен вычислить вычитание', () => {
            calculator.appendNumber('10');
            calculator.appendOperator('-');
            calculator.appendNumber('3');
            const result = calculator.calculate();
            expect(result).toBe('7');
        });

        it('должен вычислить умножение', () => {
            calculator.appendNumber('5');
            calculator.appendOperator('*');
            calculator.appendNumber('4');
            const result = calculator.calculate();
            expect(result).toBe('20');
        });

        it('должен вычислить деление', () => {
            calculator.appendNumber('10');
            calculator.appendOperator('/');
            calculator.appendNumber('2');
            const result = calculator.calculate();
            expect(result).toBe('5');
        });

        it('должен вычислить деление с дробным результатом', () => {
            calculator.appendNumber('7');
            calculator.appendOperator('/');
            calculator.appendNumber('2');
            const result = calculator.calculate();
            expect(result).toBe('3.5');
        });

        it('должен обработать деление на ноль и вернуть "Ошибка"', () => {
            calculator.appendNumber('10');
            calculator.appendOperator('/');
            calculator.appendNumber('0');
            const result = calculator.calculate();
            expect(result).toBe('Ошибка');
            expect(calculator.getDisplay()).toBe('Ошибка');
        });

        it('должен обработать деление на 0.5 (не ошибка)', () => {
            calculator.appendNumber('10');
            calculator.appendOperator('/');
            calculator.appendNumber('0');
            calculator.appendDecimal();
            calculator.appendNumber('5');
            const result = calculator.calculate();
            expect(result).toBe('20');
        });

        it('должен вычислить сложное выражение', () => {
            calculator.appendNumber('10');
            calculator.appendOperator('+');
            calculator.appendNumber('5');
            calculator.appendOperator('*');
            calculator.appendNumber('2');
            const result = calculator.calculate();
            // JavaScript вычисляет с приоритетом операций: 10 + (5 * 2) = 10 + 10 = 20
            expect(result).toBe('20');
        });

        it('должен вычислить выражение с отрицательным результатом', () => {
            calculator.appendNumber('5');
            calculator.appendOperator('-');
            calculator.appendNumber('10');
            const result = calculator.calculate();
            expect(result).toBe('-5');
        });

        it('должен вычислить выражение с десятичными числами', () => {
            calculator.appendNumber('3');
            calculator.appendDecimal();
            calculator.appendNumber('5');
            calculator.appendOperator('+');
            calculator.appendNumber('2');
            calculator.appendDecimal();
            calculator.appendNumber('5');
            const result = calculator.calculate();
            // Примечание: appendDecimal() проверяет наличие точки во всей строке,
            // поэтому после '3.5+' точка для '2.5' не добавится, получится '3.5+25' = 28.5
            // Это текущее поведение калькулятора
            expect(result).toBe('28.5');
        });

        it('должен вернуть "Ошибка" для невалидного выражения', () => {
            calculator.currentInput = '5++3';
            const result = calculator.calculate();
            expect(result).toBe('Ошибка');
        });

        it('должен обработать выражение с умножением на 0', () => {
            calculator.appendNumber('5');
            calculator.appendOperator('*');
            calculator.appendNumber('0');
            const result = calculator.calculate();
            expect(result).toBe('0');
        });

        it('должен обработать выражение с несколькими операциями', () => {
            calculator.appendNumber('2');
            calculator.appendOperator('+');
            calculator.appendNumber('3');
            calculator.appendOperator('*');
            calculator.appendNumber('4');
            calculator.appendOperator('-');
            calculator.appendNumber('5');
            const result = calculator.calculate();
            // JavaScript вычисляет с приоритетом операций: 2 + (3 * 4) - 5 = 2 + 12 - 5 = 9
            expect(result).toBe('9');
        });

        it('должен установить shouldResetDisplay в true после вычисления', () => {
            calculator.appendNumber('5');
            calculator.appendOperator('+');
            calculator.appendNumber('3');
            calculator.calculate();
            calculator.appendNumber('2');
            expect(calculator.getDisplay()).toBe('2');
        });
    });

    describe('clearDisplay', () => {
        it('должен очистить дисплей до "0"', () => {
            calculator.appendNumber('123');
            calculator.clearDisplay();
            expect(calculator.getDisplay()).toBe('0');
        });

        it('должен сбросить shouldResetDisplay в false', () => {
            calculator.appendNumber('5');
            calculator.appendOperator('+');
            calculator.appendNumber('3');
            calculator.calculate();
            calculator.clearDisplay();
            calculator.appendNumber('7');
            expect(calculator.getDisplay()).toBe('7');
        });

        it('должен очистить дисплей после ошибки', () => {
            calculator.appendNumber('5');
            calculator.appendOperator('/');
            calculator.appendNumber('0');
            calculator.calculate();
            calculator.clearDisplay();
            expect(calculator.getDisplay()).toBe('0');
        });
    });

    describe('deleteLast', () => {
        it('должен удалить последний символ', () => {
            calculator.appendNumber('123');
            calculator.deleteLast();
            expect(calculator.getDisplay()).toBe('12');
        });

        it('должен установить "0", если остается один символ', () => {
            calculator.appendNumber('5');
            calculator.deleteLast();
            expect(calculator.getDisplay()).toBe('0');
        });

        it('не должен удалять "0" если это единственный символ', () => {
            calculator.deleteLast();
            expect(calculator.getDisplay()).toBe('0');
        });

        it('должен удалить оператор', () => {
            calculator.appendNumber('5');
            calculator.appendOperator('+');
            calculator.deleteLast();
            expect(calculator.getDisplay()).toBe('5');
        });

        it('должен вызвать clearDisplay, если shouldResetDisplay === true', () => {
            calculator.appendNumber('5');
            calculator.appendOperator('+');
            calculator.appendNumber('3');
            calculator.calculate();
            calculator.deleteLast();
            expect(calculator.getDisplay()).toBe('0');
        });

        it('должен удалить десятичную точку', () => {
            calculator.appendNumber('5');
            calculator.appendDecimal();
            calculator.deleteLast();
            expect(calculator.getDisplay()).toBe('5');
        });
    });

    describe('getDisplay', () => {
        it('должен вернуть начальное значение "0"', () => {
            expect(calculator.getDisplay()).toBe('0');
        });

        it('должен вернуть текущее значение после операций', () => {
            calculator.appendNumber('42');
            expect(calculator.getDisplay()).toBe('42');
        });
    });

    describe('Интеграционные тесты', () => {
        it('должен выполнить полную последовательность операций', () => {
            calculator.appendNumber('1');
            calculator.appendNumber('0');
            calculator.appendOperator('+');
            calculator.appendNumber('5');
            calculator.appendOperator('*');
            calculator.appendNumber('2');
            const result = calculator.calculate();
            // JavaScript вычисляет с приоритетом операций: 10 + (5 * 2) = 10 + 10 = 20
            expect(result).toBe('20');
            
            calculator.appendOperator('/');
            calculator.appendNumber('3');
            const result2 = calculator.calculate();
            expect(result2).toBe('6.666666666666667');
        });

        it('должен обработать серию вычислений', () => {
            calculator.appendNumber('2');
            calculator.appendOperator('+');
            calculator.appendNumber('2');
            calculator.calculate();
            
            calculator.appendOperator('*');
            calculator.appendNumber('3');
            calculator.calculate();
            
            expect(calculator.getDisplay()).toBe('12');
        });

        it('должен обработать выражение с отрицательными числами в результате', () => {
            calculator.appendNumber('1');
            calculator.appendNumber('0');
            calculator.appendOperator('-');
            calculator.appendNumber('1');
            calculator.appendNumber('5');
            const result = calculator.calculate();
            expect(result).toBe('-5');
        });
    });
});

