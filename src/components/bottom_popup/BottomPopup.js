import React, {forwardRef, useImperativeHandle, useState} from 'react';
import {Image, Modal, Pressable, StyleSheet, Text, View} from 'react-native';
import {launchCamera, launchImageLibrary} from 'react-native-image-picker';
import AntDesign from 'react-native-vector-icons/AntDesign';
import {deviceHeight, GLOBAL_FONT_FAMILY} from '../../helpers/utils';
import UseCamera from '../../../asserts/Images/UseCamera.png';
import UseGallery from '../../../asserts/Images/UseGallery.png';
import {useDispatch} from 'react-redux';
import {UPDATE_DISABLE_PASSCODE_STATUS} from '../../redux/actions/types';
import {globalStyles} from '../../helpers/globalStyles';

const BottomPopup = forwardRef((props, ref) => {
  const [show, setShow] = useState(false);
  const [fromScreen, setFromScreen] = useState('');
  const dispatch = useDispatch();

  useImperativeHandle(ref, () => ({
      showPopUp(screenName) {
        disableLoginPasscode().then(() => {
          setFromScreen(screenName);
          setShow(true);
        });
      },
      closePopUp() {
        closePopUp().then(() => setFromScreen(''));
      },
    }),
  );

  const resetDisablePasscode = () => {
    dispatch({
      type: UPDATE_DISABLE_PASSCODE_STATUS,
      payload: false,
    });
  };

  const disableLoginPasscode = async () => {
    dispatch({
      type: UPDATE_DISABLE_PASSCODE_STATUS,
      payload: true,
    });
  };

  const closePopUp = async () => {
    setShow(false);
  };

  const fromGallery = () => {
    closePopUp().then(() => {
      launchImageLibrary({
        mediaType: 'photo',
        quality: 0.4,
        includeBase64: true,
      }, handlePickerCallback);
    });
  };

  const useCamera = async () => {
    closePopUp().then(() => {
      launchCamera({
        mediaType: 'photo',
        quality: 0.4,
        includeBase64: true,
        saveToPhotos: false,
      }, handlePickerCallback);
    });
  };

  const handlePickerCallback = response => {
    console.log(response);
    if (response.hasOwnProperty('didCancel') && response.didCancel === true) {
      console.log('User cancelled');
    } else if (response.hasOwnProperty('assets') && response.assets.length > 0) {
      const {addScreen, onReceiveData, navigation} = props;
      const imagesList = response?.assets.map(item => item.hasOwnProperty('base64') ? item.base64 : '');
      if (addScreen === true) {
        onReceiveData && onReceiveData(imagesList);
      } else if (fromScreen === 'passport') {
        navigation.navigate('AddPassport', {
          imagesList: imagesList,
        });
      } else if (fromScreen === 'driving-licence') {
        navigation.navigate('AddDrivingLicence', {
          imagesList: imagesList,
        });
      }
    } else console.log('Error');
    resetDisablePasscode();
  };

  const renderOutsideTouchable = onTouch => {
    const view = <View style={[globalStyles.fl1, globalStyles.fluidWidth]}/>;
    if (!onTouch) return view;

    return (
        <Pressable onPress={onTouch} style={[globalStyles.fl1, globalStyles.fluidWidth]}>
          {view}
        </Pressable>
    );
  };

  return (
      <Modal
          animationType={'fade'}
          transparent={true}
          visible={show}
          onRequestClose={closePopUp}
      >
        <View
            style={{
              flex: 1,
              backgroundColor: '#000000AA',
              justifyContent: 'flex-end',
              alignItems: 'center',
            }}
        >
          {renderOutsideTouchable(props.onTouchOutside)}
          <View
              style={{
                backgroundColor: 'white',
                width: '99%',
                borderTopRightRadius: 10,
                borderTopLeftRadius: 10,
                height: deviceHeight * 0.4,
              }}
          >
            <View style={styles.headerView}>
              <Pressable
                  style={styles.closeButton}
                  onPress={closePopUp}
              >
                <AntDesign
                    name="close"
                    size={30}
                    style={styles.closeIconColor}
                />
              </Pressable>
            </View>
            <Text style={styles.titleText}>Add a new pass</Text>
            <View style={styles.photoSelectionView}>
              <Pressable onPress={fromGallery}>
                <Image
                    source={UseGallery}
                    resizeMode="contain"
                    style={styles.galleryIcon}
                />
              </Pressable>
              <Pressable onPress={useCamera}>
                <Image
                    source={UseCamera}
                    resizeMode="contain"
                    style={styles.cameraIcon}
                />
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
  );
});

export {BottomPopup};

const styles = StyleSheet.create({
  container: {},
  headerView: {
    marginTop: 20,
    height: 30,
    width: '100%',
    // backgroundColor:'red'
  },
  closeIconColor: {
    color: 'rgb(1, 154, 232)',
  },
  closeButton: {
    width: 30,
    height: 30,
    alignSelf: 'flex-end',
    justifyContent: 'center',
    marginRight: 20,
  },
  titleText: {
    fontFamily: GLOBAL_FONT_FAMILY.HEADING.SemiBold,
    fontSize: 18,
    lineHeight: 22,
    letterSpacing: -0.27,
    color: 'rgb(34, 34, 34)',
    textAlign: 'center',
    marginTop: 20,
  },
  photoSelectionView: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 24,
  },
  galleryIcon: {
    width: 123,
    height: 123,
    // backgroundColor: 'red'
  },
  cameraIcon: {
    width: 123,
    height: 123,
    marginLeft: 15,
  },
});
