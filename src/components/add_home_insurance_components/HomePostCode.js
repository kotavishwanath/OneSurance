import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import PropTypes from 'prop-types';
import HomeAddressSearchFiled
  from '../home_address_search_field/HomeAddressSearchFiled';
import {Button} from '../index';
import {getHomeAddressReselector} from '../../redux/selectors'; //'../../../redux/selectors';
import {UPDATE_HOME_INSURANCE_ADDRESS} from '../../redux/actions/types'; //'../../../redux/actions/types';
import {GLOBAL_FONT_FAMILY} from '../../helpers/utils';
import {globalStyles} from '../../helpers/globalStyles';

const HomePostCode = ({onNext}) => {
  const dispatch = useDispatch();
  const homePostCode = useSelector(state => getHomeAddressReselector(state)); //useSelector(state => state.addHomeInsurance.address);
  const {address, objectId} = useSelector(state => state.addHomeInsurance);

  const handlePostCode = address => {
    dispatch({
      type: UPDATE_HOME_INSURANCE_ADDRESS,
      payload: address,
    });
  };

  const handleAddressRemove = () => {
    dispatch({
      type: UPDATE_HOME_INSURANCE_ADDRESS,
      payload: '',
    });
  };

  const fetchSavedAddress = () => {
    console.log('Here we need to fetch saved address and display in a model');
  };

  return (
      <View style={globalStyles.mt40}>
        <Text style={styles.aistHeading}>Property address</Text>
        <HomeAddressSearchFiled
            placeholder={'Enter your postcode'}
            value={homePostCode}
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

HomePostCode.propTypes = {
  onNext: PropTypes.func,
};

export {HomePostCode};
