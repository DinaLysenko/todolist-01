import {CreateTodolistAction, DeleteTodolistAction} from './todolists-reducer.ts';
import {Task} from '../TodolistItem.tsx';
import {v1} from 'uuid';
import {Tasks} from '../App.tsx';

const initialState: Tasks = {}
export type DeleteTaskAction = ReturnType<typeof deleteTaskAC>
export type CreateTaskAction = ReturnType<typeof createTaskAC>
export type ChangeTaskStatusAction = ReturnType<typeof changeTaskStatusAC>
export type ChangeTaskTitleAction = ReturnType<typeof changeTaskTitleAC>

export const deleteTaskAC = ({todolistId, taskId}: { todolistId: string, taskId: string }) => {
    return {
        type: 'delete_task',
        payload: {taskId, todolistId}
    } as const
}
export const createTaskAC = ({todolistId, title}: { todolistId: string, title: string }) => {
    return {
        type: 'create_task',
        payload: {todolistId, title}
    } as const
}
export const changeTaskStatusAC = ({todolistId, taskId, isDone}: {
    todolistId: string,
    taskId: string,
    isDone: boolean
}) => {
    return {
        type: 'change_task_status',
        payload: {todolistId, taskId, isDone}
    } as const
}
export const changeTaskTitleAC = ({todolistId, taskId, title}: {
    todolistId: string,
    taskId: string,
    title: string
}) => {
    return {
        type: 'change_task_title',
        payload: {todolistId, taskId, title}
    } as const
}

export const tasksReducer = (state: Tasks = initialState, action: Actions): Tasks => {
    switch (action.type) {
        case 'create_todolist': {
            return {...state, [action.payload.id]: []}
        }
        case 'delete_todolist': {
            delete state[action.payload.id]
            return {...state}
        }
        case 'delete_task': {
            return {
                ...state,
                [action.payload.todolistId]: state[action.payload.todolistId].filter(s => s.id !== action.payload.taskId)
            }
        }
        case 'create_task': {
            const newTask: Task = {id: v1(), title: action.payload.title, isDone: false}
            return {...state, [action.payload.todolistId]: [newTask, ...state[action.payload.todolistId]]}
        }
        case 'change_task_status': {
            return {
                ...state,
                [action.payload.todolistId]: state[action.payload.todolistId].map(s => s.id === action.payload.taskId ? {
                    ...s,
                    isDone: action.payload.isDone
                } : s)
            }
        }
        case 'change_task_title':{
            return {...state, [action.payload.todolistId]: state[action.payload.todolistId].map(s=>s.id===action.payload.taskId?{...s, title:action.payload.title}:s)}
        }
        default:
            return state
    }
}

type Actions =
    CreateTodolistAction
    | DeleteTodolistAction
    | DeleteTaskAction
    | CreateTaskAction
    | ChangeTaskStatusAction | ChangeTaskTitleAction