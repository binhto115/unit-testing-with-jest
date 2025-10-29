import mut from "./module.js";

test('Testing sum -- success', () => {
    const expected = 30;
    const got = mut.sum(12, 18);
    expect(got).toBe(expected);
});

test("Testing Normal Division-- success", () => {
    const expected = 20;
    const got = mut.div(40, 2);
    expect(got).toBe(expected);
});

test("Testing Division by Zero-- success", () => {
    const got = mut.div(40, 0);
    expect(got).toBe(Infinity);
});

test("Testing Zero Division-- success", () => {
    const got = mut.div(0, 10);
    expect(got).toBe(0);
});

test('Testing Division by Negative numbers', () => {
    expect(mut.div(-10, 2)).toBe(-5);
    expect(mut.div(10, -2)).toBe(-5);
});

test('Testing Division By Floating point numbers', () => {
    expect(mut.div(5.5, 2)).toBeCloseTo(2.75);
});

test("Testing string with only only digits", () => {
    const got = mut.containsNumbers("123213");
    expect(got).toBe(true);
});

test("Testing string with letters and numbers", () => {
    const got = mut.containsNumbers("abcd123213");
    expect(got).toBe(true);
});

test("Testing string with letters only", () => {
    const got = mut.containsNumbers("abcd");
    expect(got).toBe(false);
});

test('Testing empty string', () => {
    expect(mut.containsNumbers("")).toBe(false);
});

test('Testing string with spaces or symbols', () => {
    expect(mut.containsNumbers("   ")).toBe(false);
    expect(mut.containsNumbers("!@#$")).toBe(false);
});

test('Testing string with unicode numbers', () => {
    expect(mut.containsNumbers("²³")).toBe(true); // superscript numbers
});