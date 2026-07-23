import React, {useEffect, useState} from 'react';
import {Pressable, SafeAreaView, StyleSheet, Text, View} from 'react-native';
import Modal from 'react-native-modal';
import DatePicker from 'react-native-date-picker';
import Icon from 'react-native-vector-icons/Feather';
import PropTypes from 'prop-types';
import {globalStyles} from '../../helpers/globalStyles';
import {
  getPlatformBasedColor,
  GLOBAL_FONT_FAMILY,
  parseDate,
} from '../../helpers/utils';

const styles = StyleSheet.create({
  // cdp - Custom Date Picker
  cdpWithOutValue: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    height: 56,
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#cccccc',
    borderRadius: 6,
    padding: 15,
    marginTop: 15,
  },
  cdpWithOutValueLabel: {
    flex: 1,
    fontFamily: GLOBAL_FONT_FAMILY.Regular,
    fontSize: 14,
    lineHeight: 24,
    color: '#666666',
  },
  cdpWithValue: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    height: 56,
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#cccccc',
    borderRadius: 6,
    padding: 15,
    marginTop: 15,
  },
  cdpWithValueLabel: {
    fontFamily: GLOBAL_FONT_FAMILY.Regular,
    fontSize: 12,
    lineHeight: 15,
    color: '#999999',
    marginBottom: 3,
  },
  cdpWithValueDate: {
    fontFamily: GLOBAL_FONT_FAMILY.Regular,
    fontSize: 15,
    lineHeight: 20,
    color: '#000000',
  },
  cdpModal: {
    flex: 1,
    justifyContent: 'flex-end',
    margin: 0,
  },
  cdpModalInner: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#ffffff',
    borderTopLeftRadius: 15,
    borderTopRightRadius: 15,
    paddingTop: 15,
    overflow: 'hidden',
  },
  cdpModalDivider: {
    width: '100%',
    height: 1,
    backgroundColor: getPlatformBasedColor(),
    marginTop: 15,
  },
  cdpModalSubmit: {
    width: '100%',
    paddingVertical: 15,
    alignItems: 'center',
  },
  cdpModalSubmitText: {
    fontFamily: GLOBAL_FONT_FAMILY.Medium,
    fontSize: 16,
    color: getPlatformBasedColor(),
  },
});

const CustomDatePicker = ({label = '', date = null, isExpiryDate = false, onChange}) => {
  const [tempDate, setTempDate] = useState(null);
  const [isCalendarVisible, setCalendarVisibility] = useState(false);
  const [isCalendarValueSet, setIsCalendarValueSet] = useState(false);

  useEffect(() => {
    setTempDate(date);
    setIsCalendarValueSet(date !== null);
  }, [date]);

  const showCalendarModal = () => {
    setCalendarVisibility(true);
  };

  const hideCalendarModal = () => {
    setCalendarVisibility(false);
  };

  const handleDateChange = newDate => {
    setTempDate(newDate);
  };

  const handleSubmitDate = () => {
    setCalendarVisibility(false);
    if (tempDate !== null) {
      setIsCalendarValueSet(true);
      onChange(tempDate);
    } else {
      setIsCalendarValueSet(true);
      onChange(new Date());
    }
  };

  return (
      <>
        {
          isCalendarValueSet ? (
              <Pressable
                  style={styles.cdpWithValue}
                  onPress={showCalendarModal}
              >
                <View style={globalStyles.fl1}>
                  <Text style={styles.cdpWithValueLabel}>{label}</Text>
                  <Text>{date === null ? new Date() : parseDate(date)}</Text>
                </View>
                <Icon name="calendar" size={22} color="#333333"/>
              </Pressable>
          ) : (
              <Pressable
                  style={styles.cdpWithOutValue}
                  onPress={showCalendarModal}
              >
                <Text style={styles.cdpWithOutValueLabel}>{label}</Text>
                <Icon name="calendar" size={22} color="#333333"/>
              </Pressable>
          )
        }
        <Modal
            style={styles.cdpModal}
            isVisible={isCalendarVisible}
            useNativeDriver={true}
            swipeDirection={['left', 'right']}
            onBackdropPress={hideCalendarModal}
            onBackButtonPress={hideCalendarModal}
        >
          <SafeAreaView style={styles.cdpModalInner}>
            {
              isExpiryDate ? (
                  <DatePicker
                      mode="date"
                      androidVariant="nativeAndroid"
                      minimumDate={new Date()}
                      date={tempDate === null ? new Date() : tempDate}
                      onDateChange={handleDateChange}
                  />
              ) : (
                  <DatePicker
                      mode="date"
                      androidVariant="nativeAndroid"
                      date={tempDate === null ? new Date() : tempDate}
                      onDateChange={handleDateChange}
                  />
              )
            }
            <View style={styles.cdpModalDivider}/>
            <Pressable
                style={styles.cdpModalSubmit}
                onPress={handleSubmitDate}
            >
              <Text style={styles.cdpModalSubmitText}>Submit</Text>
            </Pressable>
          </SafeAreaView>
        </Modal>
      </>
  );
};

CustomDatePicker.propTypes = {
  label: PropTypes.string,
  date: PropTypes.object,
  isExpiryDate: PropTypes.bool,
  onChange: PropTypes.func,
};

export {CustomDatePicker};
