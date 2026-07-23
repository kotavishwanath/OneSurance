import {
  UPDATE_USER_DATA,
  UPDATE_USER_DATA_WITHOUT_DOB,
  UPDATE_USER_DOB,
  UPDATE_USER_ID,
} from '../../actions/types';

const initialState = {
  customerId: '',
  title: '',
  firstName: '',
  lastName: '',
  emailId: '',
  dob: null,
  msisdn: '',
  lastLoggedIn: '',
};

export default (state = initialState, action) => {
  switch (action.type) {
    case UPDATE_USER_ID:
      return {
        ...state,
        customerId: action.payload,
      };
    case UPDATE_USER_DATA:
      return action.payload;
    case UPDATE_USER_DOB:
      return {
        ...state,
        dob: action.payload,
      };
    case UPDATE_USER_DATA_WITHOUT_DOB:
      return {
        ...state,
        title: action.payload.title,
        firstName: action.payload.firstName,
        lastname: action.payload.lastName,
        emailId: action.payload.emailId,
      };
    default:
      return state;
  }
}
