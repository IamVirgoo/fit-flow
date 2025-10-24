import { i18n } from '@/shared/config/i18n'
import { useProgramStore } from '@/entities/program'
import { onMounted } from 'vue'

export function useTrainingsPage() {
	const t = i18n.global.t

	const { getProgram } = useProgramStore()

	onMounted(async () => {
		await getProgram()
	})

	return {
		t,
	}
}
