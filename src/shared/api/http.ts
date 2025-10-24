import axios from 'axios'
import type { RequestType } from '@/shared/types'

export const http = (requestType: RequestType = 'app') =>
	axios.create({
		baseURL:
			requestType === 'app'
				? import.meta.env.VITE_BASE_URL
				: import.meta.env.VITE_GITEA_BASE_URL,
		headers: {
			'Content-type': 'application/json',
		},
	})
