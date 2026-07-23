import React, {useState} from 'react';
import {ScrollView, StyleSheet, Text, View} from 'react-native';
import Icon from 'react-native-vector-icons/Feather';
import {
  Button,
  CustomDatePicker,
  FloatingLabelTextInput,
} from '../../components';
import {globalStyles} from '../../helpers/globalStyles';
import {
  CAR_INSURANCE_REMINDERS,
  deviceWidth,
  getDDMMYYYYFormat,
  GLOBAL_FONT_FAMILY,
} from '../../helpers/utils';
import { v4 as uuidv4 } from 'uuid';
import {CheckboxGroupWithTitle} from '../../components/checkbox_group_with_title/CheckboxGroupWithTitle';
import {BottomPopup} from '../../components/bottom_popup/BottomPopup';
import {useSelector} from 'react-redux';
import axiosInstance from '../../helpers/axiosInstance';
import CustomCarousel from '../../components/custom_carousel/CustomCarousel';
import Toast from 'react-native-simple-toast';

const AddPassport = ({navigation, route}) => {
  const [passportData, setPassportData] = useState({
    documentImagesData: route?.params?.imagesList ?? [],
    documentNumber: '',
    documentExpiryDate: null,
    nickName: '',
    dueDateReminders: [],
  });
  let popupRef = React.createRef();
  const {customerId} = useSelector(state => state.userData);

  const {
    documentImagesData,
    documentNumber,
    documentExpiryDate,
    nickName,
    dueDateReminders,
  } = passportData;

  const handleSlideDelete = index => {
    const tempArr = [...documentImagesData];
    tempArr.splice(index, 1);
    setPassportData(prevData => ({
      ...prevData,
      documentImagesData: tempArr,
    }));
  };

  const showModel = () => {
    popupRef.showPopUp();
  };

  const onClosePopUp = () => {
    popupRef.closePopUp();
  };

  const handleReceiveData = data => {
    setPassportData(prevData => ({
      ...prevData,
      documentImagesData: [...prevData.documentImagesData, ...data],
    }));
  };

  const handleTextInputChange = (attrName, value) => setPassportData(
      prevState => ({
        ...prevState,
        [attrName]: value,
      }));

  const handleDocumentExpiryDateChange = date => setPassportData(prevState => ({
    ...prevState,
    documentExpiryDate: date,
  }));

  const handleDocumentDueDateReminderIndexChange = index => setPassportData(
      prevState => ({
        ...prevState,
        dueDateReminders: index,
      }));

  const submitDetails = () => {
    const uuid = uuidv4();
    const data = {
      'parentId': 'Document',
      'productId': 'Wallet',
      'productType': 'Passport',
      'customerId': customerId,
      'documentNumber': documentNumber,
      'imagesAsString': documentImagesData,
      'expireDate': getDDMMYYYYFormat(documentExpiryDate),
      'nickName': nickName,
      'allowNotifications': true,
      'remainderMode': dueDateReminders.length > 0,
      'remainderFrequency': {
        '_1week': dueDateReminders.includes(0) ? 'Yes' : 'No',
        '_2week': dueDateReminders.includes(1) ? 'Yes' : 'No',
        '_1month': dueDateReminders.includes(2) ? 'Yes' : 'No',
        '_2month': dueDateReminders.includes(3) ? 'Yes' : 'No',
      },
    };

    axiosInstance.post(`/products/wallet/${customerId}?id=${customerId}&uuid=${customerId}`,
        JSON.stringify(data)).
        then(response => {
          console.log(response);
          if (response.status === 200) {
            Toast.showWithGravity('Passport added successfully.', Toast.LONG,
                Toast.BOTTOM);
            navigation.navigate('YourWallet');
          } else Toast.showWithGravity(
              'Something went wrong. Please try again.', Toast.LONG,
              Toast.BOTTOM);
        }).
        catch(error => {
          console.log(error.response);
          Toast.showWithGravity(
              'Something went wrong. Please try again.', Toast.LONG,
              Toast.BOTTOM);
        })
  };

  const isButtonDisabled = documentImagesData.length === 0 || documentNumber ===
      '' || documentExpiryDate === null || dueDateReminders.length === 0;

  return (
      <ScrollView style={[globalStyles.fdc, globalStyles.p18]}>
        <Button
            text="Add More"
            onPress={showModel}
            size="small"
            buttonStyle={styles.lsCarouselAddMoreButton}
        />
        <CustomCarousel
            isBase64={true}
            data={documentImagesData}
            onDelete={handleSlideDelete}
        />
        <FloatingLabelTextInput
            attrName="documentNumber"
            title="Document Number"
            textInputContainerStyle={globalStyles.mt15}
            keyboardType={'default'}
            otherTextInputProps={{maxLength: 20}}
            value={documentNumber}
            disablePaste={true}
            autoCapitalize="characters"
            updateMasterState={handleTextInputChange}
        />
        <CustomDatePicker
            label="Document Expiry Date:  DD  MMM YYYY"
            date={documentExpiryDate}
            isExpiryDate={true}
            onChange={handleDocumentExpiryDateChange}
        />
        <FloatingLabelTextInput
            attrName="nickName"
            title="Add a Nick Name (Optional)"
            textInputContainerStyle={globalStyles.mt15}
            keyboardType={'default'}
            otherTextInputProps={{
              maxLength: 20,
            }}
            value={nickName}
            disablePaste={true}
            updateMasterState={handleTextInputChange}
        />
        <View
            style={[
              globalStyles.fdr,
              globalStyles.mt8,
              globalStyles.mh10,
              globalStyles.aic,
            ]}
        >
          <Icon name="info" size={14} color="rgb(102, 102, 102)"/>
          <Text style={[globalStyles.ml10, {color: 'rgb(102, 102, 102)'}]}>Add a
            Nick Name for your future references</Text>
        </View>
        <View style={styles.remainderWrapper}>
          <Text style={styles.bottomTitleText}>Due date reminders</Text>
          <Text style={styles.bottomSubTitleText}>Keep track of your personal
            documents</Text>
          <CheckboxGroupWithTitle
              data={CAR_INSURANCE_REMINDERS}
              selectedIndexes={dueDateReminders}
              onChange={handleDocumentDueDateReminderIndexChange}
          />
        </View>
        <Button
            text={'Submit Details'}
            buttonStyle={styles.bottomButton}
            disabled={isButtonDisabled}
            onPress={submitDetails}
        />
        <BottomPopup
            ref={(target) => popupRef = target}
            navigation={navigation}
            onTouchOutside={onClosePopUp}
            addScreen={true}
            onReceiveData={handleReceiveData}
        />
      </ScrollView>
  );
};

export {AddPassport};

const styles = StyleSheet.create({
  remainderWrapper: {
    padding: 15,
    marginTop: 37,
    borderRadius: 6,
    backgroundColor: 'white',
  },
  carouselView: {
    flex: 1,
    // backgroundColor: 'red'
  },
  lsCarouselItem: {
    width: deviceWidth - 96,
    position: 'relative',
    backgroundColor: '#ffffff',
    elevation: 5,
  },
  lsCarouselLeftArrow: {
    width: 30,
    justifyContent: 'center',
  },
  lsCarouselRightArrow: {
    width: 30,
    alignItems: 'flex-end',
    justifyContent: 'center',
  },
  lsCarouselAddMoreButton: {
    width: 150,
    marginBottom: 15,
    alignSelf: 'flex-end',
  },
  lsCarouselItemDeleteIcon: {
    position: 'absolute',
    top: 10,
    right: 10,
    zIndex: 9,
  },
  lsCarouselItemImage: {
    width: '100%',
    height: 200,
  },
  bottomTitleText: {
    fontFamily: GLOBAL_FONT_FAMILY.Medium,
    fontSize: 15,
    lineHeight: 24,
    color: '#333333',
  },
  bottomSubTitleText: {
    fontFamily: GLOBAL_FONT_FAMILY.Regular,
    fontSize: 14,
    lineHeight: 18,
    color: '#666666',
    marginTop: 5,
  },
  bottomButton: {
    width: '100%',
    alignSelf: 'center',
    marginTop: 40,
    marginBottom: 30,
  },
});
