import React, {useState} from 'react';
import moment from 'moment';
import {
  Dimensions,
  Image,
  Linking,
  Pressable,
  ScrollView,
  Text,
  View,
  StyleSheet
} from 'react-native';
import {styles} from '../../screens/saved_policy_detailed/SavedPolicyDetailedStyles';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {
  isExpired,
  GLOBAL_FONT_FAMILY,
} from '../../helpers/utils';
import {globalStyles} from '../../helpers/globalStyles';
import {Button} from '../button/Button';
import Feather from 'react-native-vector-icons/Feather';
import {useDispatch} from 'react-redux';
import {useNavigation} from '@react-navigation/core';

const WalletDetailedLayout = ({
                                data,
                                onArchive,
                                onDelete,
                                actionFrom,
                            }) => {
    const navigation = useNavigation();
    const dispatch = useDispatch();
    const windowWidth = Dimensions.get('window').width - 60;

    if (data !== null) {
        const {
          nickName,
          productType,
          remainderFrequency: {
            _1week,
            _2week,
            _1month,
            _2month,
          },
          imagesAsString,
          expireDate,
          documentNumber,
          documentAddedDate,
          documentObjectId,
        } = data;
      
        const isDocumentExpired = isExpired(expireDate, 'DD.MMM.YYYY');
        const isExpiringToday = moment(expireDate, 'DD.MMM.YYYY').
            isSame(moment(), 'day');

        const getExpiryStrings = () => {
          if (isDocumentExpired) {
            return {
              typeOneError: 'This document is already expired',
              typeTwoError: 'Document expired',
            };
          } else if (isExpiringToday) {
            return {
              typeOneError: 'This document is expiring today',
              typeTwoError: 'Document expires today',
            };
          } else return {
            typeOneError: '',
            typeTwoError: '',
          };
        };
    
        const {typeOneError, typeTwoError} = getExpiryStrings();

        const images = imagesAsString;
        var myloop = [];

        for (let i = 0; i < images.length; i++) {
          console.log(images[i]);
          myloop.push(
            <ScrollView key={i}>
                <Image 
                  source={{uri: `data:image/gif;base64,${images[i]}`}}
                  style={{width: windowWidth, height: 400, resizeMode: 'contain', marginBottom: 20}}
                />
            </ScrollView>
          );
        }
      return (
        <>
          {
              typeOneError !== '' && (
                  <View style={styles.spError}>
                    <Feather
                        name="alert-triangle"
                        size={15}
                        color="rgb(255, 255, 255)"
                    />
                    <Text style={styles.spErrorText}>{typeOneError}</Text>
                  </View>
              )
          }
          <View style={{flex: 1, alignItems: 'center', marginTop: 60}}>
            
            {myloop}
          </View>
        </>
      )
    } else {
        return (
            <View style={[globalStyles.fl1, globalStyles.aic, globalStyles.jcc]}>
              <Text>No Wallet data found</Text>
            </View>
        );
      }
  };

  const viewStyles = StyleSheet.create({
    spError: {
      backgroundColor: '#DB4747',
      marginVertical: 0,
      padding: 7,
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
    },
    spErrorText: {
      fontFamily: GLOBAL_FONT_FAMILY.Regular,
      fontSize: 14,
      lineHeight: 18,
      letterSpacing: -0.21,
      color: 'rgb(255, 255, 255)',
      marginLeft: 5,
    },
  });
  export default WalletDetailedLayout;