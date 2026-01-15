// third-party
import { combineReducers } from 'redux';
import backdropReducer from './slices/backdrop';
import dialogReducer from './slices/dialog';
// project imports

const reducer = combineReducers({
  backdrop: backdropReducer,
  dialog: dialogReducer,
});

export default reducer;
