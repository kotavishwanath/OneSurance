import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import PropTypes from 'prop-types';
import HomeAddressSearchFiled
  from '../home_address_search_field/HomeAddressSearchFiled';
import {Button} from '../index';
import {UPDATE_BROADBAND_BILLS_ADDRESS} from '../../redux/actions/types';
import {GLOBAL_FONT_FAMILY} from '../../helpers/utils';
import {globalStyles} from '../../helpers/globalStyles';

const BroadbandBillsPostcode = ({onNext}) => {
  const dispatch = useDispatch();
  // const homePostCode = useSelector(state => state.addGasElectricityBills); //useSelector(state => state.addHomeInsurance.address);
  const {address, postcode} = useSelector(state => state.addBroadbanBills);

  const handlePostCode = address => {
    dispatch({
      type: UPDATE_BROADBAND_BILLS_ADDRESS,
      payload: address,
    });
  };

  const handleAddressRemove = () => {
    dispatch({
      type: UPDATE_BROADBAND_BILLS_ADDRESS,
      payload: '',
    });
  };

  return (
      <View style={globalStyles.mt40}>
        <Text style={styles.aistHeading}>Property address</Text>
        <HomeAddressSearchFiled
            placeholder={'Enter your postcode'}
            value={address}
            onGPChange={handlePostCode}
            onCleanSearch={handleAddressRemove}
            autoCapitalize="characters"
        />
        {
          address !== '' && (
              <Button
                  buttonStyle={globalStyles.mt30}
                  text={'Continue'}
                  onPress={onNext}
              />
          )
        }
      </View>

  );
};

const styles = StyleSheet.create({
  // aist - Add insurance screen One
  aistHeading: {
    fontFamily: GLOBAL_FONT_FAMILY.HEADING.Medium,
    fontSize: 20,
    lineHeight: 24,
    color: 'rgb(34,34,34)',
    marginBottom: 18,
  },
  manualEntry: {
    fontFamily: GLOBAL_FONT_FAMILY.Regular,
    fontSize: 15,
    lineHeight: 15,
    marginTop: 16,
    color: 'rgb(1,154,232)',
  },
  existingAddressText: {},
});

BroadbandBillsPostcode.propTypes = {
  onNext: PropTypes.func,
};

export {BroadbandBillsPostcode};
