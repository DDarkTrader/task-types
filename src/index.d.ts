// 1. Функция getPersons
export function getPersons(): Array<{
    name: string;
    age: number;
    gender: 'male' | 'female';
}>;

// 2. Функция personToString
export function personToString(person: {
    name: string;
    age: number;
    gender: 'male' | 'female';
    company?: string; // company — необязательное поле
}): string;
