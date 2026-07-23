const initialState = {
  status: 'loading',
  walletData: [],
};

export default (state = initialState, action) => {
  switch (action.type) {
    case 'UPDATE_WALLET_DATA_STATUS':
      return {
        ...state,
        status: action.payload,
        walletData: []
      };
    case 'UPDATE_WALLET_DATA_AND_STATUS':
      return {
        ...state,
        status: action.payload.status,
        walletData: action.payload.walletData,
      };
    default:
      return state;
  }
}
