import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { ws } from '@/shared/api/ws.ts'
import type { WebSocketState } from './types'
import type { IWebSocketMessage } from './interfaces'

export const useWebsocketStore = defineStore('websocket', () => {
	const socket = ref<WebSocket | null>(null)
	const state = ref<WebSocketState>('disconnected')
	const error = ref<string | null>(null)
	const messages = ref<IWebSocketMessage[]>([])

	const connectionState = computed(() => state.value)
	const lastError = computed(() => error.value)
	const recentMessages = computed(() => messages.value)

	const connect = (branchName: string) => {
		if (socket.value && state.value === 'connected') {
			console.warn('WebSocket уже подключен')
			return
		}

		state.value = 'connecting'
		socket.value = ws(`repo?path=${branchName}`)

		socket.value.onopen = () => {
			state.value = 'connected'
			error.value = null
			console.log('WebSocket подключен')
		}

		socket.value.onmessage = (event: MessageEvent) => {
			console.log(event)
			try {
				const message: IWebSocketMessage = JSON.parse(event.data)
				messages.value.push(message)
				console.log('Получено сообщение:', message)
			} catch (e) {
				console.error('Ошибка парсинга сообщения:', e)
			}
		}

		socket.value.onerror = (event: Event) => {
			state.value = 'error'
			error.value = 'Произошла ошибка WebSocket'
			console.error('WebSocket ошибка:', event)
		}

		socket.value.onclose = (event: CloseEvent) => {
			state.value = 'disconnected'
			console.log('WebSocket отключен:', event)
		}
	}

	const sendMessage = (message: IWebSocketMessage) => {
		if (socket.value && state.value === 'connected') {
			try {
				socket.value.send(JSON.stringify(message))
				console.log('Отправлено сообщение:', message)
			} catch (e) {
				console.error('Ошибка отправки сообщения:', e)
				error.value = 'Не удалось отправить сообщение'
			}
		} else {
			console.warn('WebSocket не подключен')
			error.value = 'WebSocket не подключен'
		}
	}

	const disconnect = () => {
		if (socket.value) {
			socket.value.close()
			socket.value = null
			state.value = 'disconnected'
			error.value = null
			messages.value = []
			console.log('WebSocket принудительно закрыт')
		}
	}

	const getMessagesByType = (type: string) => {
		return computed(() => messages.value.filter((msg) => msg.type === type))
	}

	const clearMessages = () => {
		messages.value = []
	}

	return {
		connectionState,
		lastError,
		recentMessages,
		connect,
		sendMessage,
		disconnect,
		getMessagesByType,
		clearMessages,
	}
})
