import { ref, computed } from 'vue'

export interface Unit {
    id: string
    title: string
    description?: string
}

export interface Course {
    id: string
    title: string
    units: Unit[]
}

const COURSES: Course[] = [
    {
        id: 'math-5',
        title: 'Математика 5 класс',
        units: [{ id: 'math-5-1', title: 'Десятичные дроби', description: 'Понятие дроби' }]
    },
    {
        id: 'math-6',
        title: 'Математика 6 класс',
        units: [
            { id: 'math-6-1', title: 'Отрицательные числа', description: 'Координатная прямая и сравнение чисел' },
            { id: 'math-6-2', title: 'Действия с рациональными числами', description: 'Сложение, вычитание, умножение и деление' },
            { id: 'math-6-3', title: 'Линейные уравнения', description: 'Решение уравнений вида ax + b = c' },
            { id: 'math-6-4', title: 'Пропорции', description: 'Основное свойство пропорции' }
        ]
    },
    {
        id: 'algebra-7',
        title: 'Алгебра 7 класс',
        units: [
            { id: 'alg-7-1', title: 'Степень с натуральным показателем', description: 'Свойства степени' },
            { id: 'alg-7-2', title: 'Многочлены', description: 'Сложение и умножение многочленов' },
            { id: 'alg-7-3', title: 'Формулы сокращенного умножения', description: 'Квадрат суммы и разности' },
            { id: 'alg-7-4', title: 'Линейная функция', description: 'График и свойства' }
        ]
    },
    {
        id: 'algebra-8',
        title: 'Алгебра 8 класс',
        units: [
            { id: 'alg-8-1', title: 'Квадратные корни', description: 'Понятие корня и его свойства' },
            { id: 'alg-8-2', title: 'Квадратные уравнения', description: 'Дискриминант и решение уравнений' }
        ]
    },
    {
        id: 'algebra-9',
        title: 'Алгебра 9 класс',
        units: [
            { id: 'alg-9-1', title: 'Квадратичная функция', description: 'Графики и свойства' },
            { id: 'alg-9-2', title: 'Прогрессии', description: 'Арифметическая и геометрическая' }
        ]
    }
]

const selectedCourseIds = ref<string[]>(['math-6', 'algebra-7'])

export function useCourses() {
    const allCourses = COURSES

    function toggleCourse(courseId: string) {
        const index = selectedCourseIds.value.indexOf(courseId)
        if (index === -1) {
            selectedCourseIds.value.push(courseId)
        } else {
            selectedCourseIds.value.splice(index, 1)
        }
    }

    const selectedCourses = computed(() =>
        COURSES.filter(c => selectedCourseIds.value.includes(c.id))
    )

    const validSelectedCount = computed(() => selectedCourses.value.length)

    return {
        allCourses,
        selectedCourseIds,
        selectedCourses,
        validSelectedCount,
        toggleCourse
    }
}
