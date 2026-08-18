

export function calculation(operator: string, operand1: number, operand2: number) {
    let result: number | string;
    switch (operator) {
        case '+':
            result = operand1 + operand2;
            break;
        case '-':
            result = operand1 - operand2;
            break;
        case '*':
            result = operand1 * operand2;
            break;
        case '/':
            result = operand1 / operand2;
            break;
        default:
            result = 'Invalid Operator';
            break;
    }
    return result;
} 