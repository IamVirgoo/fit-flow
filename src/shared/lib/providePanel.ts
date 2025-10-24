import { inject, type InjectionKey, provide, readonly, ref, type Ref } from 'vue'
import type { NodeProps } from '@vue-flow/core'

type PanelType = 'screen' | 'component'
type PanelAction = 'create' | 'edit'

interface ProvidePanelContext {
	type: Readonly<Ref<PanelType>>
	action: Readonly<Ref<PanelAction>>
	isOpen: Readonly<Ref<boolean>>
	data: Readonly<Ref<NodeProps>> | null
	openPanel: (type: PanelType, action: PanelAction, data?: NodeProps) => void
	closePanel: () => void
	updateOpenState: (isOpened: boolean) => void
	updateType: (type: PanelType) => void
	updateAction: (action: PanelAction) => void
}

const ProvidePanelSymbol: InjectionKey<ProvidePanelContext> = Symbol('provide_panel_symbol')

export function providePanel() {
	const _isOpen = ref(false)
	const _data = ref<NodeProps | null>(null)
	const _type = ref<PanelType>('screen')
	const _action = ref<PanelAction>('create')

	const updateOpenState = (isOpened: boolean) => {
		_isOpen.value = isOpened
	}

	const updateType = (type: PanelType) => {
		_type.value = type
	}

	const updateAction = (action: PanelAction) => {
		_action.value = action
	}

	const updateData = (data: NodeProps | null) => {
		_data.value = data
	}

	const openPanel = (type: PanelType, action: PanelAction, data?: NodeProps) => {
		updateOpenState(true)
		updateType(type)
		updateAction(action)
		updateData(data ?? null)
	}

	const closePanel = () => {
		updateOpenState(false)
	}

	const context: ProvidePanelContext = {
		type: readonly(_type),
		action: readonly(_action),
		isOpen: readonly(_isOpen),
		data: readonly(_data) as Readonly<Ref<NodeProps>> | null,
		openPanel: openPanel,
		closePanel: closePanel,
		updateOpenState: updateOpenState,
		updateType: updateType,
		updateAction: updateAction,
	}

	provide(ProvidePanelSymbol, context)

	return context
}

export function usePanelProvider(): ProvidePanelContext {
	const context = inject(ProvidePanelSymbol)

	if (!context) {
		throw new Error(
			'usePanelProvider must be used within a component that provides ProvidePanelContext',
		)
	}

	return context
}
