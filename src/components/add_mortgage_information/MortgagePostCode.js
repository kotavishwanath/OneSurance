import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import PropTypes from 'prop-types';
import HomeAddressSearchFiled
  from '../home_address_search_field/HomeAddressSearchFiled';
import {Button, RadioGroupWithTitle} from '../index';
import {GLOBAL_FONT_FAMILY, PROPERTY_TYPES} from '../../helpers/utils';
import {
  RESET_MORTGAGE_ADDRESS_AND_PROPERTY_TYPE,
  UPDATE_MORTGAGE_INFORMATION_ADDRESS,
  UPDATE_PROPERTY_TYPE,
} from '../../redux/actions/types';
import {globalStyles} from '../../helpers/globalStyles';

const MortgagePostCode = ({onNext}) => {
  const {address, contents} = useSelector(
      state => state.addMortgageInformation);
  const dispatch = useDispatch();

  const handlePostCode = address => {
    dispatch({
      type: UPDATE_MORTGAGE_INFORMATION_ADDRESS,
      payload: address,
    });
  };

  const handleAddressRemove = () => {
    dispatch({
      type: RESET_MORTGAGE_ADDRESS_AND_PROPERTY_TYPE,
    });
  };

  const handlePropertyTypeChange = index => {
    dispatch({
      type: UPDATE_PROPERTY_TYPE,
      payload: index,
    });
  };

  const isButtonDisabled = address === '';

  return (
      <View style={styles.aist}>
        <Text style={styles.aistHeading}>Property address</Text>
        <HomeAddressSearchFiled
            placeholder={'Enter your postcode'}
            value={address}
            onGPChange={handlePostCode}
            onCleanSearch={handleAddressRemove}
            isMortgage={true}
        />
        {
          address !== '' && (
              <>
                <RadioGroupWithTitle
                    title={'Property type'}
                    style={globalStyles.mv20}
                    data={PROPERTY_TYPES}
                    selectedIndex={contents}
                    onChange={handlePropertyTypeChange}
                />
                <Button
                    buttonStyle={styles.aisoTextInputWrapperRightButton}
                    text={'Continue'}
                    disabled={isButtonDisabled}
                    onPress={onNext}
                />
              </>
          )
        }
      </View>
  );
};

const styles = StyleSheet.create({
// aist - Add insurance screen One
  aist: {
    marginTop: 40,
  },
  aistHeading: {
    fontFamily: GLOBAL_FONT_FAMILY.HEADING.Medium,
    fontSize: 20,
    lineHeight: 24,
    color: 'rgb(34,34,34)',
    marginBottom: 18,
  },
  aisoTextInputWrapperRightButton: {
    width: '100%',
    alignSelf: 'center',
    marginTop: 58,
  },
  manualEntry: {
    fontFamily: GLOBAL_FONT_FAMILY.Regular,
    fontSize: 15,
    lineHeight: 15,
    marginTop: 16,
    color: 'rgb(1,154,232)',
  },
});

MortgagePostCode.propTypes = {
  onNext: PropTypes.func,
};

export {MortgagePostCode};
