import {
  UPDATE_DASHBOARD_DATA,
  UPDATE_DISABLE_PASSCODE_STATUS,
  UPDATE_NOTIFICATIONS_LIST,
  UPDATE_USER_LOGIN_STATUS,
  UPDATE_USER_PASSCODE_STATUS,
  UPDATE_USER_PASSCODE_STATUS_AND_LOGIN_STATUS,
} from '../../actions/types';

const initialState = {
  isUserLoggedIn: false,
  isPasscodeSet: false,
  notificationsList: [],
  dashboardData: null,
  disablePasscode: false,
};

export default (state = initialState, action) => {
  switch (action.type) {
    case UPDATE_USER_LOGIN_STATUS:
      return {
        ...state,
        isUserLoggedIn: action.payload,
      };
    case UPDATE_USER_PASSCODE_STATUS:
      return {
        ...state,
        isPasscodeSet: action.payload,
      };
    case UPDATE_USER_PASSCODE_STATUS_AND_LOGIN_STATUS:
      return {
        ...state,
        isUserLoggedIn: action.payload.isUserLoggedIn,
        isPasscodeSet: action.payload.isPasscodeSet,
      };
    case UPDATE_NOTIFICATIONS_LIST:
      return {
        ...state,
        notificationsList: action.payload,
      };
    case UPDATE_DASHBOARD_DATA:
      return {
        ...state,
        dashboardData: action.payload,
      };
    case UPDATE_DISABLE_PASSCODE_STATUS:
      return {
        ...state,
        disablePasscode: action.payload,
      };
    default:
      return state;
  }
}
