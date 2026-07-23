import React, {useState} from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';
import Icon from 'react-native-vector-icons/Feather';
import {CountryListWithCodes} from '../country_list_with_codes/CountryListWithCodes';
import phoneCodeList from '../../../asserts/Intlphonecodes.json';
import Modal from 'react-native-modal';
import PropTypes from 'prop-types';
import {GLOBAL_FONT_FAMILY} from '../../helpers/utils';

const styles = StyleSheet.create({
  // cds - Country Data Select
  cds: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#ffffff',
    height: 56,
    padding: 10,
    borderWidth: 1,
    borderColor: '#cccccc',
    borderRadius: 6,
  },
  cdsText: {
    fontFamily: GLOBAL_FONT_FAMILY.Regular,
    fontSize: 15,
    lineHeight: 24,
    color: '#333333',
    marginRight: 5,
  },
  cdsModal: {
    flex: 1,
    justifyContent: 'flex-end',
    margin: 0,
  },
  cdsModalInner: {
    height: 300,
    backgroundColor: '#ffffff',
    borderTopLeftRadius: 15,
    borderTopRightRadius: 15,
    overflow: 'hidden',
  },
});

const CountryDataSelect = ({
  data = {name: 'United Kingdom', dial_code: '+44', code: 'GB'},
  onCountryChange,
}) => {
  const [showModal, setShowModal] = useState(false);
  const {code, dial_code} = data;

  const openModal = () => setShowModal(true);
  const closeModal = () => setShowModal(false);

  const handleCountryChange = data => {
    onCountryChange(data);
    closeModal();
  };

  return (
      <>
        <Pressable onPress={openModal}>
          <View style={styles.cds}>
            <Text style={styles.cdsText}>{code} {dial_code}</Text>
            <Icon name="chevron-down" size={22} color="#333333"/>
          </View>
        </Pressable>
        <Modal
            style={styles.cdsModal}
            isVisible={showModal}
            useNativeDriver={true}
            swipeDirection={['left', 'right']}
            onSwipeComplete={closeModal}
            onBackdropPress={closeModal}
        >
          <View style={styles.cdsModalInner}>

            <CountryListWithCodes
                data={phoneCodeList}
                selectedCountryCode={code}
                onCountryChange={handleCountryChange}
            />
          </View>
        </Modal>
      </>
  );
};

CountryDataSelect.propTypes = {
  data: PropTypes.object,
  onCountryChange: PropTypes.func,
};

export {CountryDataSelect};
