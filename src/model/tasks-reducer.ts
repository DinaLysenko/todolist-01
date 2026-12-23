import type {Tasks} from '../App'
import {CreateTodolistAction, DeleteTodolistAction} from './todolists-reducer.ts';

const initialState: Tasks = {}

export const tasksReducer = (state: Tasks = initialState, action: Actions): Tasks => {
    switch (action.type) {
        case 'create_todolist': {
            return {...state, [action.payload.id]: []}
        }
        case 'delete_todolist': {
            delete state[action.payload.id]
            return {...state}
        }
        default:
            return state
    }
}

type Actions = CreateTodolistAction| DeleteTodolistAction