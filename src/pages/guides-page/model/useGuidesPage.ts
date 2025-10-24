import { i18n } from '@/shared/config/i18n'
import { useMuscleStore } from '@/entities/muscle'
import { onMounted } from 'vue'
import { storeToRefs } from 'pinia'

export function useGuidesPage() {
	const t = i18n.global.t

	const { muscles, getMusclesState } = storeToRefs(useMuscleStore())
	const { getMuscles } = useMuscleStore()

	onMounted(async () => {
		await getMuscles()
	})

	return {
		t,

		muscles,
		getMusclesState,
	}
}
