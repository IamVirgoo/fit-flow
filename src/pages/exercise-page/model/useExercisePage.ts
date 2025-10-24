import { i18n } from '@/shared/config/i18n'
import { useRoute } from 'vue-router'
import { computed, onMounted } from 'vue'
import { useExerciseStore } from '@/entities/exercise'
import { storeToRefs } from 'pinia'

export function useExercisePage() {
	const t = i18n.global.t

	const { params, query } = useRoute()
	const { exercise, getExerciseState } = storeToRefs(useExerciseStore())
	const { getExercise } = useExerciseStore()

	const isTraining = computed(() => query.trainig === 'true')

	onMounted(async () => {
		await getExercise(Number(params.id))
	})

	return {
		t,

		exercise,
		isTraining,
		getExerciseState,
	}
}
