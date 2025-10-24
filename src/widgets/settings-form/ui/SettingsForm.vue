<template>
	<u-form :state="formData" @submit="saveSettings">
		<div class="flex flex-col gap-6">
			<!-- Личная информация -->
			<div class="flex flex-col gap-4">
				<h2 class="text-lg font-semibold text-gray-200">
					{{ t('settings.sections.personal') }}
				</h2>

				<div class="bg-gray-900/50 rounded-xl p-4 flex flex-col gap-4">
					<u-form-field :label="t('settings.fields.firstName')" name="firstName">
						<u-input
							v-model="formData.firstName"
							size="xl"
							class="w-full"
							:placeholder="t('settings.placeholders.firstName')"
						/>
					</u-form-field>

					<u-form-field :label="t('settings.fields.lastName')" name="lastName">
						<u-input
							v-model="formData.lastName"
							size="xl"
							class="w-full"
							:placeholder="t('settings.placeholders.lastName')"
						/>
					</u-form-field>

					<u-form-field :label="t('settings.fields.birthday')" name="birthday">
						<u-input v-model="formData.birthday" type="date" size="xl" class="w-full" />
					</u-form-field>

					<u-form-field :label="t('settings.fields.gender')" name="gender">
						<u-radio-group
							v-model="formData.gender"
							:items="genderOptions"
							size="xl"
							color="primary"
						/>
					</u-form-field>
				</div>
			</div>

			<!-- Физические параметры -->
			<div class="flex flex-col gap-4">
				<h2 class="text-lg font-semibold text-gray-200">
					{{ t('settings.sections.physical') }}
				</h2>

				<div class="bg-gray-900/50 rounded-xl p-4 flex flex-col gap-4">
					<div class="flex gap-4">
						<u-form-field
							:label="t('settings.fields.weight')"
							name="weight"
							class="flex-1"
						>
							<u-input
								v-model="formData.weight"
								type="number"
								size="xl"
								class="w-full"
								:placeholder="t('settings.placeholders.weight')"
							>
								<template #trailing>
									<span class="text-gray-500">кг</span>
								</template>
							</u-input>
						</u-form-field>

						<u-form-field
							:label="t('settings.fields.height')"
							name="height"
							class="flex-1"
						>
							<u-input
								v-model="formData.height"
								type="number"
								size="xl"
								class="w-full"
								:placeholder="t('settings.placeholders.height')"
							>
								<template #trailing>
									<span class="text-gray-500">см</span>
								</template>
							</u-input>
						</u-form-field>
					</div>
				</div>
			</div>

			<!-- Цели и предпочтения -->
			<div class="flex flex-col gap-4">
				<h2 class="text-lg font-semibold text-gray-200">
					{{ t('settings.sections.goals') }}
				</h2>

				<div class="bg-gray-900/50 rounded-xl p-4 flex flex-col gap-4">
					<u-form-field :label="t('settings.fields.purpose')" name="purpose">
						<u-radio-group
							v-model="formData.purpose"
							:items="purposeOptions"
							size="xl"
							color="primary"
							variant="card"
						/>
					</u-form-field>

					<u-form-field :label="t('settings.fields.place')" name="place">
						<u-radio-group
							v-model="formData.place"
							:items="placeOptions"
							size="xl"
							color="primary"
							variant="card"
						/>
					</u-form-field>
				</div>
			</div>

			<!-- Уровень подготовки -->
			<div class="flex flex-col gap-4">
				<h2 class="text-lg font-semibold text-gray-200">
					{{ t('settings.sections.training') }}
				</h2>

				<div class="bg-gray-900/50 rounded-xl p-4 flex flex-col gap-4">
					<u-form-field :label="t('settings.fields.level')" name="level">
						<u-radio-group
							v-model="formData.level"
							:items="levelOptions"
							size="xl"
							color="primary"
							variant="card"
						/>
					</u-form-field>

					<u-form-field :label="t('settings.fields.trainCount')" name="trainCount">
						<u-radio-group
							v-model="formData.trainCount"
							:items="trainCountOptions"
							size="xl"
							color="primary"
							variant="card"
						/>
					</u-form-field>
				</div>
			</div>

			<!-- Дополнительно -->
			<div class="flex flex-col gap-4">
				<h2 class="text-lg font-semibold text-gray-200">
					{{ t('settings.sections.additional') }}
				</h2>

				<div class="bg-gray-900/50 rounded-xl p-4 flex flex-col gap-4">
					<u-form-field :label="t('settings.fields.comment')" name="comment">
						<u-textarea
							v-model="formData.comment"
							:rows="4"
							:placeholder="t('settings.placeholders.comment')"
							size="xl"
							class="w-full"
						/>
					</u-form-field>
				</div>
			</div>

			<!-- Кнопки сохранения -->
			<u-button
				type="submit"
				size="xl"
				class="w-full"
				:loading="isSaving"
				:disabled="!hasChanges || isSaving"
			>
				<p class="w-full text-center font-bold">
					{{ t('action.save') }}
				</p>
			</u-button>

			<!-- Кнопки выхода -->
			<u-button
				size="xl"
				class="w-full"
				:loading="logoutState === 'pending'"
				:disabled="logoutState === 'pending'"
				@click="handleLogout"
			>
				<p class="w-full text-center font-bold">
					{{ t('action.exit') }}
				</p>
			</u-button>
		</div>
	</u-form>
</template>

<script lang="ts" setup>
import { useSettingsForm } from '@/widgets/settings-form/model'
import {
	genderOptions,
	purposeOptions,
	placeOptions,
	levelOptions,
	trainCountOptions,
} from '@/shared/lib'

const { t, formData, isSaving, hasChanges, logoutState, handleLogout, saveSettings } =
	useSettingsForm()
</script>
