import {FilterType, Todolist} from '../App.tsx';
import {v1} from 'uuid';

export type DeleteTodolistAction = ReturnType<typeof deleteTodolistAC>
export type CreateTodolistAction = ReturnType<typeof createTodolistAC>
export type ChangeTodolistTitleAction = ReturnType<typeof changeTodolistTitleAC>
export type ChangeTodolistFilterAction= ReturnType<typeof changeTodolistFilterAC>

type Actions = DeleteTodolistAction | CreateTodolistAction | ChangeTodolistTitleAction|ChangeTodolistFilterAction

export const deleteTodolistAC = (id: string) => {
    return {
        type: 'delete_todolist',
        payload: {id}
    } as const
}
export const createTodolistAC = (title: string) => {
    return {
        type: 'create_todolist',
        payload: {id: v1(), title}
    } as const
}
export const changeTodolistTitleAC = ({id, title}:{id: string, title: string}) => {
    return {
        type: 'change-todolist-title',
        payload: {
            id, title
        }
    } as const
}
export const changeTodolistFilterAC=({id, filter}: {id: string, filter: FilterType})=>{
    return {
        type: 'change-todolist-filter',
        payload: {id, filter}
    } as const
}
const initialState: Todolist[] = []

export const todolistsReducer = (state: Todolist[] = initialState, action: Actions): Todolist[] => {
    switch (action.type) {
        case 'delete_todolist': {
            return state.filter(t => t.id !== action.payload.id)
        }
        case 'create_todolist': {
            const newTodolist: Todolist = {id: action.payload.id, title: action.payload.title, filter: 'all'}
            return [...state, newTodolist]
        }
        case 'change-todolist-title': {
            return state.map(t => t.id === action.payload.id ? {...t, title: action.payload.title} : t)
        }
        case 'change-todolist-filter': {
            return state.map(s=>s.id===action.payload.id? {...s, filter: action.payload.filter}:s)
        }
        default:
            return state;
    }

}

