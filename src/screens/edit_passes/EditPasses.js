import React from 'react';
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import {globalStyles} from '../../helpers/globalStyles';
import {GLOBAL_FONT_FAMILY} from '../../helpers/utils';
import AntDesignIcon from 'react-native-vector-icons/AntDesign';
import FeatherIcon from 'react-native-vector-icons/Feather';
import {useSelector} from 'react-redux';

const EditPasses = ({navigation, route}) => {
  const {walletData} = useSelector(state => state.wallet);

  const renderPassList = walletData.map((data, index) => {
    const {productType, expireDate, imagesAsString} = data;
    const redirectEditPassDetailed = () => navigation.navigate(
        'EditPassDetailed', {data});

    return (
        <View style={styles.epsCard} key={index}>
          <AntDesignIcon
              name="minuscircle"
              size={24}
              color="rgb(226, 51, 51)"
              style={globalStyles.mr13}
          />
          <Pressable
              style={[globalStyles.fdr, globalStyles.fl1, globalStyles.aic]}
              onPress={redirectEditPassDetailed}>
            <Image
                resizeMode="cover"
                style={styles.epsCardImage}
                source={{uri: `data:image/gif;base64,${imagesAsString[0]}`}}
            />
            <View style={styles.epsCardContent}>
              <Text style={styles.epsCardContentTitle}>{productType}</Text>
              <Text style={styles.epsCardContentSubTitle}>Expires
                on {expireDate}</Text>
            </View>
            <FeatherIcon
                name="chevron-right"
                size={24}
                color="rgb(102, 102, 102)"
            />
          </Pressable>
        </View>
    );
  });

  return (
      <ScrollView style={[globalStyles.fl1, globalStyles.p16]}>
        <Text style={styles.epsTitle}>Edit Passes</Text>
        {renderPassList}
      </ScrollView>
  );
};

const styles = StyleSheet.create({
  eps: {
    flex: 1,
    padding: 16,
  },
  epsTitle: {
    fontFamily: GLOBAL_FONT_FAMILY.SemiBold,
    fontSize: 18,
    lineHeight: 22,
    letterSpacing: -0.27,
    color: 'rgb(51, 51, 51)',
    marginBottom: 25,
  },
  epsCard: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 50,
    marginBottom: 25,
    borderBottomWidth: 0.5,
    borderBottomColor: 'rgb(204, 204, 204)',
  },
  epsCardImage: {
    width: 75,
    height: 45,
    marginRight: 25,
  },
  epsCardContent: {
    flex: 1,
    flexDirection: 'column',
    justifyContent: 'center',
  },
  epsCardContentTitle: {
    fontFamily: GLOBAL_FONT_FAMILY.Medium,
    fontSize: 14,
    letterSpacing: -0.21,
    color: 'rgb(51, 51, 51)',
  },
  epsCardContentSubTitle: {
    fontFamily: GLOBAL_FONT_FAMILY.Regular,
    fontSize: 12,
    letterSpacing: -0.18,
    color: 'rgb(102, 102, 102)',
    marginTop: 3,
  },
});

export default EditPasses;
