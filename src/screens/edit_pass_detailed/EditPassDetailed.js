import React, {useEffect, useRef, useState} from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  View,
} from 'react-native';
import Toast from 'react-native-simple-toast';
import CustomCarousel from '../../components/custom_carousel/CustomCarousel';
import axiosInstance from '../../helpers/axiosInstance';
import {deviceWidth, GLOBAL_FONT_FAMILY} from '../../helpers/utils';
import {globalStyles} from '../../helpers/globalStyles';

const EditPassDetailed = ({navigation, route}) => {
  const [documentData, setDocumentData] = useState(route?.params?.data ?? {});
  const initialRender = useRef(true);

  const {
    customerId,
    documentObjectId = '',
    productType,
    expireDate = '',
    documentAddedDate = '',
    allowNotifications,
    imagesAsString,
  } = documentData;

  useEffect(() => {
    if (initialRender.current) {
      initialRender.current = false;
    } else {
      updatePassData();
    }
  }, [allowNotifications]);

  const updatePassData = () => {
    axiosInstance.post(
        `/products/wallet/${customerId}/${documentObjectId}?id=${customerId}`,
        JSON.stringify(documentData)).
        then(response => {
          console.log(response);
          if (response.status === 200) {
            Toast.showWithGravity(productType + ' updated successfully.',
                Toast.LONG, Toast.BOTTOM);
          } else Toast.showWithGravity(
              'Something went wrong. Please try again.', Toast.LONG,
              Toast.BOTTOM);
        }).
        catch(error => {
          console.log(error.response);
          Toast.showWithGravity(
              'Something went wrong. Please try again.', Toast.LONG,
              Toast.BOTTOM);
        });
  };

  const handleAllowNotificationChange = data => {
    setDocumentData(prevState => ({
      ...prevState,
      allowNotifications: data,
    }));
  };

  const removePass = () => {
    axiosInstance.delete(
        `/products/wallet/${customerId}/${documentObjectId}?id=${customerId}`).
        then(response => {
          console.log(response);
          if (response.status === 200) {
            Toast.showWithGravity('Deleted successfully.', Toast.LONG,
                Toast.BOTTOM);
            navigation.navigate('YourWallet');
          } else Toast.showWithGravity(
              'Something went wrong. Please try again.', Toast.LONG,
              Toast.BOTTOM);
        }).
        catch(errors => {
          console.log(errors.response);
          Toast.showWithGravity('Something went wrong. Please try again.',
              Toast.LONG, Toast.BOTTOM);
        });
  };

  return (
      <ScrollView style={[globalStyles.fl1, globalStyles.p18]}>
        <CustomCarousel data={imagesAsString} isBase64={true}/>
        <Text style={styles.passTitle}>{productType}</Text>
        <Text style={styles.passExpiryText}>Expires on {expireDate}</Text>
        <Text style={styles.passAddedText}>Added on {documentAddedDate}</Text>
        <View style={styles.passNotificationBlock}>
          <Text style={styles.passNotificationBlockText}>Allow Notifications</Text>
          <Switch
              trackColor={{false: 'gray', true: 'rgb(52, 199, 89)'}}
              thumbColor={'white'}
              ios_backgroundColor="white"
              onValueChange={handleAllowNotificationChange}
              value={allowNotifications}
          />
        </View>
        <Pressable
            style={styles.passRemoveButton}
            onPress={removePass}
        >
          <Text style={styles.passRemoveButtonText}>Remove Pass</Text>
        </Pressable>
      </ScrollView>
  );
};

const styles = StyleSheet.create({
  lsCarouselItem: {
    width: deviceWidth - 96,
    position: 'relative',
    backgroundColor: '#ffffff',
    elevation: 5,
  },
  lsCarouselItemImage: {
    width: '100%',
    height: 200,
  },
  passTitle: {
    fontFamily: GLOBAL_FONT_FAMILY.SemiBold,
    fontSize: 18,
    lineHeight: 22,
    letterSpacing: -0.27,
    color: 'rgb(51, 51, 51)',
    marginTop: 20,
    textAlign: 'center',
  },
  passExpiryText: {
    fontFamily: GLOBAL_FONT_FAMILY.Regular,
    fontSize: 12,
    letterSpacing: -0.18,
    color: 'rgb(51, 51, 51)',
    textAlign: 'center',
  },
  passAddedText: {
    fontFamily: GLOBAL_FONT_FAMILY.Regular,
    fontSize: 12,
    letterSpacing: -0.18,
    color: 'rgb(102, 102, 102)',
    textAlign: 'center',
    marginTop: 15,
  },
  passNotificationBlock: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: 'rgb(255, 255, 255)',
    padding: 15,
    borderRadius: 10,
    marginTop: 40,
    minHeight: 50,
  },
  passNotificationBlockText: {
    fontFamily: GLOBAL_FONT_FAMILY.Regular,
    fontSize: 15,
    lineHeight: 24,
    letterSpacing: -0.23,
    color: 'rgb(51, 51, 51)',
  },
  passRemoveButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: 'rgb(255, 255, 255)',
    padding: 15,
    borderRadius: 10,
    marginTop: 24,
    minHeight: 50,
  },
  passRemoveButtonText: {
    fontFamily: GLOBAL_FONT_FAMILY.Regular,
    fontSize: 15,
    lineHeight: 24,
    letterSpacing: -0.23,
    color: 'rgb(226, 51, 51)',
  },
});

export default EditPassDetailed;
