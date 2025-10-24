<template>
	<template v-if="type === 'gender'">
		<u-radio-group
			size="xl"
			color="primary"
			variant="card"
			:model-value="modelValue"
			:items="genderOptions"
			@update:model-value="$emit('update:modelValue', $event)"
		/>
	</template>

	<template v-if="type === 'place'">
		<u-radio-group
			size="xl"
			color="primary"
			variant="card"
			:model-value="modelValue"
			:items="placeOptions"
			@update:model-value="$emit('update:modelValue', $event)"
		/>
	</template>

	<template v-if="type === 'level'">
		<u-radio-group
			size="xl"
			color="primary"
			variant="card"
			:model-value="modelValue"
			:items="levelOptions"
			@update:model-value="$emit('update:modelValue', $event)"
		/>
	</template>

	<template v-if="type === 'purpose'">
		<u-radio-group
			size="xl"
			color="primary"
			variant="card"
			:model-value="modelValue"
			:items="purposeOptions"
			@update:model-value="$emit('update:modelValue', $event)"
		/>
	</template>

	<template v-if="type === 'birthday'">
		<u-input
			type="date"
			size="xl"
			:model-value="modelValue"
			:placeholder="t('onboarding.questions.birthday.placeholder')"
			@update:model-value="$emit('update:modelValue', $event)"
		/>
	</template>

	<template v-if="type === 'weight'">
		<u-input
			type="number"
			size="xl"
			:model-value="modelValue"
			:placeholder="t('onboarding.questions.weight.placeholder')"
			@update:model-value="$emit('update:modelValue', $event)"
		>
			<template #trailing>
				<span class="text-gray-400">кг</span>
			</template>
		</u-input>
	</template>

	<template v-if="type === 'height'">
		<u-input
			type="number"
			size="xl"
			:model-value="modelValue"
			:placeholder="t('onboarding.questions.height.placeholder')"
			@update:model-value="$emit('update:modelValue', $event)"
		>
			<template #trailing>
				<span class="text-gray-400">см</span>
			</template>
		</u-input>
	</template>

	<template v-if="type === 'train_count'">
		<u-radio-group
			size="xl"
			color="primary"
			variant="card"
			:model-value="modelValue"
			:items="trainCountOptions"
			@update:model-value="$emit('update:modelValue', $event)"
		/>
	</template>

	<template v-if="type === 'comment'">
		<u-textarea
			size="xl"
			:model-value="modelValue"
			:placeholder="t('onboarding.questions.comment.placeholder')"
			:rows="5"
			@update:model-value="$emit('update:modelValue', $event)"
		/>
	</template>
</template>

<script lang="ts" setup>
import { i18n } from '@/shared/config/i18n'
import {
	genderOptions,
	levelOptions,
	placeOptions,
	purposeOptions,
	trainCountOptions,
} from '@/shared/lib'

type Props = {
	type: string
	modelValue?: string | number
}

type Emits = {
	(e: 'update:modelValue', value: string | number): void
}

defineProps<Props>()
defineEmits<Emits>()

const t = i18n.global.t
</script>
