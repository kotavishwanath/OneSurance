import React, {useEffect} from 'react';
import {
  Image,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {globalStyles} from '../../helpers/globalStyles';
import {deviceWidth, GLOBAL_FONT_FAMILY} from '../../helpers/utils';
import {Button} from '../../components';
import {useDispatch, useSelector} from 'react-redux';
import axiosInstance from '../../helpers/axiosInstance';
import SpinnerImg from '../../../asserts/Images/Loader.gif';
import digitalWalletNoData
  from '../../../asserts/Images/DigitalWallet_icon.png';

const CARD_HEIGHT = 250;
const CARD_AMOUNT = 10;
const CARD_VISIBLE_HEIGHT = 100;

const YourWallet = ({navigation}) => {
  const {wallet: {status, walletData}, userData: {customerId}} = useSelector(
      state => state);
  const dispatch = useDispatch();

  useEffect(() => {
    return navigation.addListener('focus', () => {
      getWalletData();
    });
  }, []);

  const getWalletData = () => {
    dispatch({
      type: 'UPDATE_WALLET_DATA_STATUS',
      payload: 'loading',
    });
    axiosInstance.get(`/products/wallet/${customerId}?id=${customerId}`).
        then(response => {
          console.log(response);
          if (response.status === 200) {
            dispatch({
              type: 'UPDATE_WALLET_DATA_AND_STATUS',
              payload: {
                status: 'success',
                walletData: response?.data ?? [],
              },
            });
          } else dispatch({
            type: 'UPDATE_WALLET_DATA_STATUS',
            payload: 'fail',
          });
        }).
        catch((errors) => {
          console.log(errors.response);
          dispatch({
            type: 'UPDATE_WALLET_DATA_STATUS',
            payload: 'fail',
          });
        });
  };

  const redirectToEditPassesScreen = () => {
    navigation.navigate('EditPasses');
  };

  if (status === 'loading') {
    return (
        <View style={[globalStyles.fl1, globalStyles.aic, globalStyles.jcc]}>
          <StatusBar
              barStyle="light-content"
              backgroundColor="transparent"
              translucent={true}
          />
          <Image source={SpinnerImg} style={{width: 100, height: 100}}/>
        </View>
    );
  }

  if (walletData.length === 0) {

    const redirectToAddWalletScreen = () => {
      navigation.navigate('DigitalWallet');
    };

    return (
        <ScrollView
            contentContainerStyle={[
              globalStyles.flgr1,
              globalStyles.p18,
            ]}
        >
          <View style={styles.emptyWalletSection}>
            <Text style={styles.emptyWalletSectionHeading}>Start adding your
              identities</Text>
            <Image style={styles.emptyWalletSectionImage}
                   source={digitalWalletNoData}/>
            <Text style={styles.emptyWalletSectionText}>Lorem ipsum dolor sit
              amet, consectetur adipiscing elit. Sed in aliquam tortor nulla
              aenean tortor, vitae nulla pretium quisque vitae aenean.</Text>
            <Button text="Add your Identities" buttonStyle={globalStyles.w70}
                    onPress={redirectToAddWalletScreen}/>
          </View>
        </ScrollView>
    );
  }

  const builtCards = walletData.map((data, index) => {
    const {imagesAsString} = data;
    const firstImage = imagesAsString?.[0] ?? '';

    const redirectToEditCard = () => {
      navigation.navigate('EditPassDetailed', {data: walletData[index]});
    };

    const buildCardStyles = [
      styles.card,
      {
        top: index === 0 ? 16 : index * CARD_VISIBLE_HEIGHT,
        zIndex: 5 + index,
      },
    ];

    return (
        <Pressable
            key={`card-${index}`}
            style={buildCardStyles}
            onPress={redirectToEditCard}
            children={null}
        >
          <View style={styles.passCountSection}>
            <Ionicons name="images-outline" color="#ffffff" size={12}/>
            {imagesAsString &&
            <Text style={styles.passCount}>{imagesAsString.length}</Text>}
          </View>
          <Image
              resizeMode="cover"
              style={{width: deviceWidth - 32, height: 250}}
              source={{uri: `data:image/gif;base64,${firstImage}`}}
          />
        </Pressable>
    );
  });

  return (
      <ScrollView
          contentContainerStyle={[
            globalStyles.flgr1,
            globalStyles.fdr,
            globalStyles.aife,
            globalStyles.jcc,
            {height: (walletData.length * CARD_VISIBLE_HEIGHT) + 266},
          ]}
      >
        {builtCards}
        <Button
            outline={true}
            buttonStyle={styles.editPassesButton}
            text="Edit Passes"
            onPress={redirectToEditPassesScreen}
        />
      </ScrollView>
  );
};

const styles = StyleSheet.create({
  card: {
    flex: 1,
    position: 'absolute',
    left: 16,
    right: 16,
    backgroundColor: 'white',
    height: CARD_HEIGHT,
    borderRadius: 10,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  passCountSection: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'absolute',
    top: 10,
    right: 10,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    paddingVertical: 3,
    paddingHorizontal: 10,
    zIndex: 50,
    borderRadius: 3,
  },
  passCount: {
    fontSize: 12,
    color: '#ffffff',
    marginLeft: 5,
  },
  editPassesButton: {
    width: 200,
    marginBottom: 30,
  },
  emptyWalletSection: {
    backgroundColor: '#ffffff',
    borderRadius: 10,
    padding: 33,
    alignItems: 'center',
  },
  emptyWalletSectionHeading: {
    fontFamily: GLOBAL_FONT_FAMILY.SemiBold,
    fontSize: 26,
    lineHeight: 30,
    textAlign: 'center',
    color: 'rgb(51, 51, 51)',
  },
  emptyWalletSectionImage: {
    marginVertical: 33,
  },
  emptyWalletSectionText: {
    fontFamily: GLOBAL_FONT_FAMILY.Regular,
    fontSize: 15,
    lineHeight: 19,
    letterSpacing: -0.23,
    textAlign: 'center',
    color: 'rgb(51, 51, 51)',
    marginBottom: 33,
  },
});

export default YourWallet;
