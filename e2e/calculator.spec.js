import { test, expect } from '@playwright/test';

test.describe('Калькулятор - E2E тесты', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/calculator.html');
    await expect(page.locator('#display')).toBeVisible();
  });

  test.describe('Ввод чисел', () => {
    test('должен отображать начальное значение "0"', async ({ page }) => {
      const display = page.locator('#display');
      await expect(display).toHaveText('0');
    });

    test('должен вводить одну цифру', async ({ page }) => {
      await page.click('button:has-text("5")');
      await expect(page.locator('#display')).toHaveText('5');
    });

    test('должен вводить несколько цифр подряд', async ({ page }) => {
      await page.click('button:has-text("1")');
      await page.click('button:has-text("2")');
      await page.click('button:has-text("3")');
      await expect(page.locator('#display')).toHaveText('123');
    });

    test('должен заменять "0" на первую введенную цифру', async ({ page }) => {
      await page.click('button:has-text("7")');
      await expect(page.locator('#display')).toHaveText('7');
      await expect(page.locator('#display')).not.toHaveText('07');
    });

    test('должен вводить ноль', async ({ page }) => {
      await page.click('button:has-text("0")');
      await expect(page.locator('#display')).toHaveText('0');
    });

    test('должен вводить все цифры от 0 до 9', async ({ page }) => {
      const digits = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];
      
      for (const digit of digits) {
        await page.click(`button:has-text("${digit}")`);
      }
      
      await expect(page.locator('#display')).toHaveText('0123456789');
    });

    test('должен добавлять десятичную точку', async ({ page }) => {
      await page.click('button:has-text("5")');
      await page.click('button:has-text(".")');
      await expect(page.locator('#display')).toHaveText('5.');
    });

    test('должен вводить десятичное число', async ({ page }) => {
      await page.click('button:has-text("3")');
      await page.click('button:has-text(".")');
      await page.click('button:has-text("1")');
      await page.click('button:has-text("4")');
      await expect(page.locator('#display')).toHaveText('3.14');
    });

    test('не должен добавлять вторую десятичную точку', async ({ page }) => {
      await page.click('button:has-text("2")');
      await page.click('button:has-text(".")');
      await page.click('button:has-text("5")');
      await page.click('button:has-text(".")');
      await expect(page.locator('#display')).toHaveText('2.5');
    });
  });

  test.describe('Операции', () => {
    test('должен добавить оператор сложения', async ({ page }) => {
      await page.click('button:has-text("5")');
      await page.click('button.operator:has-text("+")');
      await expect(page.locator('#display')).toHaveText('5+');
    });

    test('должен добавить оператор вычитания', async ({ page }) => {
      await page.click('button:has-text("8")');
      await page.click('button.operator:has-text("-")');
      await expect(page.locator('#display')).toHaveText('8-');
    });

    test('должен добавить оператор умножения', async ({ page }) => {
      await page.click('button:has-text("4")');
      await page.click('button.operator:has-text("×")');
      await expect(page.locator('#display')).toHaveText('4×');
    });

    test('должен добавить оператор деления', async ({ page }) => {
      await page.click('button:has-text("9")');
      await page.click('button.operator:has-text("/")');
      await expect(page.locator('#display')).toHaveText('9/');
    });

    test('должен заменить оператор на новый при повторном нажатии', async ({ page }) => {
      await page.click('button:has-text("6")');
      await page.click('button.operator:has-text("+")');
      await page.click('button.operator:has-text("-")');
      await expect(page.locator('#display')).toHaveText('6-');
    });

    test('должен выполнять простую операцию сложения', async ({ page }) => {
      await page.click('button:has-text("2")');
      await page.click('button.operator:has-text("+")');
      await page.click('button:has-text("3")');
      await page.click('button.equals:has-text("=")');
      await expect(page.locator('#display')).toHaveText('5');
    });

    test('должен выполнять простую операцию вычитания', async ({ page }) => {
      await page.click('button:has-text("1")');
      await page.click('button:has-text("0")');
      await page.click('button.operator:has-text("-")');
      await page.click('button:has-text("3")');
      await page.click('button.equals:has-text("=")');
      await expect(page.locator('#display')).toHaveText('7');
    });

    test('должен выполнять простую операцию умножения', async ({ page }) => {
      await page.click('button:has-text("5")');
      await page.click('button.operator:has-text("×")');
      await page.click('button:has-text("4")');
      await page.click('button.equals:has-text("=")');
      await expect(page.locator('#display')).toHaveText('20');
    });

    test('должен выполнять простую операцию деления', async ({ page }) => {
      await page.click('button:has-text("1")');
      await page.click('button:has-text("0")');
      await page.click('button.operator:has-text("/")');
      await page.click('button:has-text("2")');
      await page.click('button.equals:has-text("=")');
      await expect(page.locator('#display')).toHaveText('5');
    });

    test('должен выполнять операцию с десятичными числами', async ({ page }) => {
      await page.click('button:has-text("3")');
      await page.click('button:has-text(".")');
      await page.click('button:has-text("5")');
      await page.click('button.operator:has-text("+")');
      await page.click('button:has-text("2")');
      await page.click('button:has-text(".")');
      await page.click('button:has-text("5")');
      await page.click('button.equals:has-text("=")');
      await expect(page.locator('#display')).toHaveText('6');
    });
  });

  test.describe('Отображение результатов', () => {
    test('должен показывать результат вычисления', async ({ page }) => {
      await page.click('button:has-text("7")');
      await page.click('button.operator:has-text("+")');
      await page.click('button:has-text("8")');
      await page.click('button.equals:has-text("=")');
      await expect(page.locator('#display')).toHaveText('15');
    });

    test('должен показывать результат с отрицательным числом', async ({ page }) => {
      await page.click('button:has-text("5")');
      await page.click('button.operator:has-text("-")');
      await page.click('button:has-text("1")');
      await page.click('button:has-text("0")');
      await page.click('button.equals:has-text("=")');
      await expect(page.locator('#display')).toHaveText('-5');
    });

    test('должен показывать дробный результат', async ({ page }) => {
      await page.click('button:has-text("7")');
      await page.click('button.operator:has-text("/")');
      await page.click('button:has-text("2")');
      await page.click('button.equals:has-text("=")');
      await expect(page.locator('#display')).toHaveText('3.5');
    });

    test('должен показывать "Ошибка" при делении на ноль', async ({ page }) => {
      await page.click('button:has-text("1")');
      await page.click('button:has-text("0")');
      await page.click('button.operator:has-text("/")');
      await page.click('button:has-text("0")');
      await page.click('button.equals:has-text("=")');
      await expect(page.locator('#display')).toHaveText('Ошибка');
    });

    test('должен позволить продолжить работу после ошибки', async ({ page }) => {
      // Сначала вызываем ошибку
      await page.click('button:has-text("5")');
      await page.click('button.operator:has-text("/")');
      await page.click('button:has-text("0")');
      await page.click('button.equals:has-text("=")');
      await expect(page.locator('#display')).toHaveText('Ошибка');
      
      // Затем очищаем и продолжаем работу
      await page.click('button.clear:has-text("C")');
      await page.click('button:has-text("2")');
      await page.click('button.operator:has-text("+")');
      await page.click('button:has-text("3")');
      await page.click('button.equals:has-text("=")');
      await expect(page.locator('#display')).toHaveText('5');
    });
  });

  test.describe('Функции управления', () => {
    test('должен очищать дисплей кнопкой C', async ({ page }) => {
      await page.click('button:has-text("1")');
      await page.click('button:has-text("2")');
      await page.click('button:has-text("3")');
      await page.click('button.clear:has-text("C")');
      await expect(page.locator('#display')).toHaveText('0');
    });

    test('должен удалять последний символ кнопкой ⌫', async ({ page }) => {
      await page.click('button:has-text("1")');
      await page.click('button:has-text("2")');
      await page.click('button:has-text("3")');
      await page.click('button.operator:has-text("⌫")');
      await expect(page.locator('#display')).toHaveText('12');
    });

    test('должен удалять оператор кнопкой ⌫', async ({ page }) => {
      await page.click('button:has-text("5")');
      await page.click('button.operator:has-text("+")');
      await page.click('button.operator:has-text("⌫")');
      await expect(page.locator('#display')).toHaveText('5');
    });

    test('должен установить "0" если удалить последнюю цифру', async ({ page }) => {
      await page.click('button:has-text("7")');
      await page.click('button.operator:has-text("⌫")');
      await expect(page.locator('#display')).toHaveText('0');
    });

    test('должен позволить продолжить работу после вычисления', async ({ page }) => {
      // Выполняем первое вычисление
      await page.click('button:has-text("4")');
      await page.click('button.operator:has-text("+")');
      await page.click('button:has-text("3")');
      await page.click('button.equals:has-text("=")');
      await expect(page.locator('#display')).toHaveText('7');
      
      // Продолжаем с результата
      await page.click('button.operator:has-text("*")');
      await page.click('button:has-text("2")');
      await page.click('button.equals:has-text("=")');
      await expect(page.locator('#display')).toHaveText('14');
    });
  });

  test.describe('Интеграционные сценарии', () => {
    test('должен выполнить последовательность операций', async ({ page }) => {
      // 10 + 5 * 2
      await page.click('button:has-text("1")');
      await page.click('button:has-text("0")');
      await page.click('button.operator:has-text("+")');
      await page.click('button:has-text("5")');
      await page.click('button.operator:has-text("×")');
      await page.click('button:has-text("2")');
      await page.click('button.equals:has-text("=")');
      await expect(page.locator('#display')).toHaveText('20');
    });

    test('должен выполнить вычисление с несколькими операциями', async ({ page }) => {
      // 2 + 3 * 4 - 5
      await page.click('button:has-text("2")');
      await page.click('button.operator:has-text("+")');
      await page.click('button:has-text("3")');
      await page.click('button.operator:has-text("×")');
      await page.click('button:has-text("4")');
      await page.click('button.operator:has-text("-")');
      await page.click('button:has-text("5")');
      await page.click('button.equals:has-text("=")');
      await expect(page.locator('#display')).toHaveText('9');
    });

    test('должен обработать сложный сценарий с очисткой и повторным вводом', async ({ page }) => {
      // Ввод первого выражения
      await page.click('button:has-text("1")');
      await page.click('button:has-text("5")');
      await page.click('button.operator:has-text("+")');
      await page.click('button:has-text("5")');
      await page.click('button.equals:has-text("=")');
      await expect(page.locator('#display')).toHaveText('20');
      
      // Очистка
      await page.click('button.clear:has-text("C")');
      await expect(page.locator('#display')).toHaveText('0');
      
      // Второе выражение
      await page.click('button:has-text("1")');
      await page.click('button:has-text("0")');
      await page.click('button.operator:has-text("/")');
      await page.click('button:has-text("2")');
      await page.click('button.equals:has-text("=")');
      await expect(page.locator('#display')).toHaveText('5');
    });

    test('должен обработать длинное число', async ({ page }) => {
      const digits = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'];
      for (const digit of digits) {
        await page.click(`button:has-text("${digit}")`);
      }
      await expect(page.locator('#display')).toHaveText('1234567890');
    });
  });
});

