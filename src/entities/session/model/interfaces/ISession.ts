import type { IMessage } from './IMessage.ts'

export interface ISession {
	session_id: string
	session_name: string
	session_description: string
	messages: IMessage[]
}
