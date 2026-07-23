import React, {useState} from 'react';
import {FlatList, Pressable, StyleSheet, Text, View} from 'react-native';
import Modal from 'react-native-modal';
import FeatherIcon from 'react-native-vector-icons/Feather';
import {GLOBAL_FONT_FAMILY} from '../../helpers/utils';
import PropTypes from 'prop-types';

const styles = StyleSheet.create({
  // UTP - User Title Picker
  utp: {
    width: 200,
    height: 56,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgb(255, 255, 255)',
    padding: 15,
    borderWidth: 1,
    borderColor: 'rgb(204, 204, 204)',
    borderRadius: 6,
  },
  utpText: {
    flex: 1,
    fontFamily: GLOBAL_FONT_FAMILY.Regular,
    fontSize: 15,
    lineHeight: 24,
    color: 'rgb(51, 51, 51)',
  },
  utpModal: {
    flex: 1,
    justifyContent: 'flex-end',
    margin: 0,
  },
  utpModalInner: {
    height: 315,
    backgroundColor: '#ffffff',
    borderTopLeftRadius: 15,
    borderTopRightRadius: 15,
    overflow: 'hidden',
  },
  utpModalInnerTitle: {
    fontFamily: GLOBAL_FONT_FAMILY.Regular,
    fontSize: 20,
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: 'gray',
    textAlign: 'center',
  },
  utpModalInnerItem: {
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: 'rgb(204, 204, 204)',
  },
  utpModalInnerItemText: {
    fontFamily: GLOBAL_FONT_FAMILY.Regular,
    fontSize: 15,
    lineHeight: 20,
    color: 'rgb(51, 51, 51)',
  },
});

const USER_TITLES = ['Mr', 'Ms', 'Mrs', 'Dr', 'Sr'];

const UserTitlePicker = ({value = '', onChange}) => {
  const [showModal, setShowModal] = useState(false);

  const openModal = () => setShowModal(true);
  const closeModal = () => setShowModal(false);

  const renderItem = ({item}) => {
    const selectTitle = () => {
      onChange(item);
      setShowModal(false);
    };

    return (
        <Pressable
            style={styles.utpModalInnerItem}
            key={item}
            onPress={selectTitle}
        >
          <Text style={styles.utpModalInnerItemText}>{item}</Text>
        </Pressable>
    );
  };

  const keyExtractor = item => item;

  return (
      <>
        <Pressable style={styles.utp} onPress={openModal}>
          <Text style={styles.utpText}>{value === '' ?
              'Select title' :
              value}</Text>
          <FeatherIcon name="chevron-down" size={25} color="rgb(51, 51, 51)"/>
        </Pressable>
        <Modal
            style={styles.utpModal}
            isVisible={showModal}
            useNativeDriver={true}
            swipeDirection={['left', 'right']}
            onSwipeComplete={closeModal}
            onBackdropPress={closeModal}
        >
          <View style={styles.utpModalInner}>
            <Text style={styles.utpModalInnerTitle}>Select Title</Text>
            <FlatList
                data={USER_TITLES}
                renderItem={renderItem}
                keyExtractor={keyExtractor}
            />
          </View>
        </Modal>
      </>
  );
};

UserTitlePicker.propTypes = {
  value: PropTypes.string,
  onChange: PropTypes.func,
};

export default UserTitlePicker;
