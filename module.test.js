import mut from './module.js'; // MUT = Module Under Test

test('Testing sum -- success', () => {
  const expected = 30;
  const got = mut.sum(12, 18);
  expect(got).toBe(expected);
});

test('div -- integers', () => {
    const expected = 6;
    const got = mut.div(30, 5);
    expect(got).toBe(expected);
});

test('div -- decimal inputs', () => {
    const expected = 0.3;
    const got = mut.div(0.03, 0.1);
    expect(got).toBeCloseTo(expected);
});

test('div -- int to decimal', () => {
    const expected = 0.3;
    const got = mut.div(3, 10);
    expect(got).toBeCloseTo(expected);
});

test('div -- irrational numbers', () => {
    const expected = 0.333;
    const got = mut.div(1, 3);
    expect(got).toBeCloseTo(expected);
});

test('div -- 0 numerator', () => {
    const expected = 0;
    const got = mut.div(0,10);
    expect(got).toBe(expected);
});

test('div -- 0 denominator', () => {
    const expected = Infinity
    const got = mut.div(10,0);
    expect(got).toBe(expected);
});

test('div -- numeric string inputs', () => {
    const expected = 5;
    const got = mut.div('10', '2');
    expect(got).toBe(expected);
});

test('div -- non numeric string inputs', () => {
    const got = mut.div('one', 'two');
    expect(got).toBeNaN();
});

test('div -- one negative', () => {
    const expected = -5;
    const got = mut.div(-10, 2);
    expect(got).toBe(expected);
});

test('div -- two negatives', () => {
    const expected = 5;
    const got = mut.div(-10, -2);
    expect(got).toBe(expected);
});

test('contsainsNumbers -- no numbers', () => {
    const expected = false;
    const got = mut.containsNumbers('hello.');
    expect(got).toBe(expected);
})

test('contsainsNumbers -- all numbers', () => {
    const expected = true;
    const got = mut.containsNumbers('12345');
    expect(got).toBe(expected);
})

test('contsainsNumbers -- numbers and text', () => {
    const expected = true;
    const got = mut.containsNumbers('hello. 12345');
    expect(got).toBe(expected);
})

test('contsainsNumbers -- special characters, no numbers', () => {
    const expected = false;
    const got = mut.containsNumbers('~`/!@#$%^&*()-=_+[]{}test.');
    expect(got).toBe(expected);
})

test('contsainsNumbers -- escape sequences', () => {
    const expected = false;
    const got = mut.containsNumbers('\n\t');
    expect(got).toBe(expected);
});

test('contsainsNumbers -- newline', () => {
    const expected = false;
    const got = mut.containsNumbers('\n');
    expect(got).toBe(expected);
});

test('contsainsNumbers -- tab', () => {
    const expected = false;
    const got = mut.containsNumbers('\t');
    expect(got).toBe(expected);
});

test('contsainsNumbers -- backslash', () => {
    const expected = false;
    const got = mut.containsNumbers('\\');
    expect(got).toBe(expected);
});

test('contsainsNumbers -- null character', () => {
    const expected = false;
    const got = mut.containsNumbers('\0');
    expect(got).toBe(expected);
});

test('contsainsNumbers -- empty string', () => {
    const expected = false;
    const got = mut.containsNumbers('');
    expect(got).toBe(expected);
});

test('contsainsNumbers -- whitespace', () => {
    const expected = false;
    const got = mut.containsNumbers('    ');
    expect(got).toBe(expected);
});

test('contsainsNumbers -- any spaces', () => {
    const expected = false;
    const got = mut.containsNumbers('hello not a number');
    expect(got).toBe(expected);
});

//tab and newline (and probably other escpae sequences)
//fail this check due to type coercion(?)
//whitespace converted to a number in isNaN