import {SAVE_ADDRESS} from '../../actions/types';

const initialState = {
  address: '',
};

export default (state = initialState, action) => {
  switch (action.type) {
    case SAVE_ADDRESS:
      return {
        ...state,
        address: action.payload,
      };
    default :
      return state;
  }
}
