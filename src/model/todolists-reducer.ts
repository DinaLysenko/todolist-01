import {Todolist} from '../App.tsx';

type Actions = {
    type: string
    payload: any

}
const initialState: Todolist[] = []

export const todolistReducer = (state: Todolist[] = initialState, action: Actions) => {
switch (action.type) {
    case 'delete-todolist': {
        return state
    }
    default: return state;
}

}
