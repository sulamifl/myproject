import { ref } from 'vue'

const selectedLevel = ref('1-4')
const selectedTopicId = ref<string | number | null>(null)

export function useMathState() {
    function setLevel(level: string) {
        selectedLevel.value = level
        selectedTopicId.value = null // Reset topic on level change
    }

    function setTopicId(id: string | number | null) {
        selectedTopicId.value = id
    }

    function setTopicAndLevel(courseId: string, topicId: string) {
        if (courseId.includes('-5') || courseId.includes('-6') || courseId.includes('-7') || courseId.includes('-8')) {
            selectedLevel.value = '5-8'
        } else if (courseId.includes('-9') || courseId.includes('-10') || courseId.includes('-11')) {
            selectedLevel.value = '9-11'
        } else {
            selectedLevel.value = '1-4'
        }
        selectedTopicId.value = topicId
    }

    return {
        selectedLevel,
        setLevel,
        selectedTopicId,
        setTopicId,
        setTopicAndLevel
    }
}
