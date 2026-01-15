import { createSlice } from '@reduxjs/toolkit';
import { BackdropProps } from 'src/types/backdrop';

const initialState: BackdropProps = {
    open: false,
    progressOpen: false,
    progressValue: 0
};

const backdrop = createSlice({
    name: 'backdrop',
    initialState,
    reducers: {
        setBackdrop(state, action) {
            if (state.progressOpen === false) state.open = action.payload;
        },

        setProgress(state, action) {
            state.open = action.payload;
            state.progressOpen = action.payload;
        },

        setProgressValue(state, action) {
            state.progressValue = action.payload;

            if (state.progressValue >= 100) {
                state.open = false;
                state.progressOpen = false;
                state.progressValue = 0;
            }
        }
    }
});

export default backdrop.reducer;

export const { setBackdrop, setProgress, setProgressValue } = backdrop.actions;
