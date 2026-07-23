const initialState = {
  objectId: '',
  isCustomPolicyOwnerNameIndex: -1,
  policyOwnerName: '',
  policyNumber: '',
  insuranceProvider: null,
  // insuranceCoverTypeIndex: -1,
  insuranceRenewalTypeIndex: -1,
  insurancePrice: '',
  gpAddress: '',
  quickName: '',
  policyExpireDate: null,
  healthInsuranceReminderIndex: [],
};

export default (state = initialState, action) => {
  switch (action.type) {
    case 'update_critical_illness_insurance_data':
      return action.payload;
    case 'update_critical_illness_custom_policy_owner_name_index':
      return {
        ...state,
        isCustomPolicyOwnerNameIndex: action.payload,
      };
    case 'update_critical_illness_policy_owner_name':
      return {
        ...state,
        policyOwnerName: action.payload,
      };
    case 'update_critical_illness_policy_number':
      return {
        ...state,
        policyNumber: action.payload,
      };
    case 'update_critical_illness_policy_expiry_date':
      return {
        ...state,
        policyExpireDate: action.payload,
      };
    case 'update_critical_illness_policy_provider':
      return {
        ...state,
        insuranceProvider: action.payload,
      };
      // case 'update_health_insurance_cover_type_index':
      //   return {
      //     ...state,
      //     insuranceCoverTypeIndex: action.payload,
      //   };
    case 'update_critical_illness_renewal_type_index':
      return {
        ...state,
        insuranceRenewalTypeIndex: action.payload,
      };
    case 'update_critical_illness_insurance_price':
      return {
        ...state,
        insurancePrice: action.payload,
      };
    case 'update_critical_illness_gp_address':
      return {
        ...state,
        gpAddress: action.payload,
      };
    case 'update_critical_illness_policy_quick_name':
      return {
        ...state,
        quickName: action.payload,
      };
    case 'update_critical_illness_policy_due_date_reminders':
      return {
        ...state,
        healthInsuranceReminderIndex: action.payload,
      };
    case 'reset_critical_illness_data':
      return {
        ...initialState,
      };
    default:
      return state;
  }
}
