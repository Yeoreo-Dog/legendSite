import { createSlice } from '@reduxjs/toolkit';
import { DialogProps } from 'src/types/dialog';

const initialState: DialogProps = {
    open: false
};

const dialog = createSlice({
    name: 'dialog',
    initialState,
    reducers: {
        setDialog(state, action) {
            const props: DialogProps = action.payload;
            state.open = props.open;

            if (props.dialogContent) {
                state.dialogContent = props.dialogContent;
            }
        }
    }
});

export default dialog.reducer;

export const { setDialog } = dialog.actions;
