import React from 'react';
import {Pressable, Text, View} from 'react-native';
import PropTypes from 'prop-types';
import LinearGradient from 'react-native-linear-gradient';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Feather from 'react-native-vector-icons/Feather';
import {isEmptyObject, POLICIES_COLOR_SCHEMA} from '../../helpers/utils';
import {globalStyles} from '../../helpers/globalStyles';
import {smallCardStyles} from './PolicyExpiryCardStyles';

const PolicyExpiryCard = ({data = {}}) => {
  if (!isEmptyObject(data)) {
    if (data.productId === 'Motor') {
      const {
        motorType,
        vehicleRegistrationNumber,
        qucikName,
        vehicleDetails,
        expireDate,
      } = data;
      return (
          <Pressable>
            <LinearGradient
                start={{x: 1, y: 1}}
                end={{x: -0.2, y: -0.2}}
                colors={[
                  POLICIES_COLOR_SCHEMA['0'].topColor,
                  POLICIES_COLOR_SCHEMA['0'].bottomColor,
                ]}
                style={smallCardStyles.policyExpiryCard}
            >
              {/* <Ionicons
                  name="car-sport-outline"
                  color={POLICIES_COLOR_SCHEMA['0'].color}
                  size={40}
              /> */}
              {/*<Image*/}
              {/*  style={{height: 40, width: 40}}*/}
              {/*  source={require(POLICIES_COLOR_SCHEMA['0'].imagePath)}*/}
              {/*/>*/}
              <View style={smallCardStyles.policyExpiryCardContent}>
                <Text
                    style={smallCardStyles.policyExpiryCardContentHeading}>{motorType} Insurance
                  [{vehicleRegistrationNumber}]</Text>
                <Text
                    style={smallCardStyles.policyExpiryCardContentSubHeading}>{qucikName}{vehicleDetails}</Text>
                <View style={[globalStyles.fdr, globalStyles.aic]}>
                  <Feather
                      name="alert-triangle"
                      size={13}
                      color="rgb(226, 51, 51)"
                  />
                  <Text
                      style={smallCardStyles.policyExpiryCardContentCautionText}>Expires
                    on {expireDate}</Text>
                </View>
              </View>
              <Feather
                  name="chevron-right"
                  color={'rgb(102, 102, 102)'}
                  size={25}
              />
            </LinearGradient>
          </Pressable>
      );
    } else if (data.productId === 'Health') {
      const {healthType, nickName, premiumAmount, expireDate} = data;
      return (
          <Pressable>
            <LinearGradient
                start={{x: 1, y: 1}}
                end={{x: -0.2, y: -0.2}}
                colors={[
                  POLICIES_COLOR_SCHEMA['1'].topColor,
                  POLICIES_COLOR_SCHEMA['1'].bottomColor,
                ]}
                style={smallCardStyles.policyExpiryCard}
            >
              <Ionicons
                  name="help-buoy-outline"
                  color={POLICIES_COLOR_SCHEMA['1'].color}
                  size={40}
              />
              <View style={smallCardStyles.policyExpiryCardContent}>
                <Text
                    style={smallCardStyles.policyExpiryCardContentHeading}>{healthType} Insurance</Text>
                <Text
                    style={smallCardStyles.policyExpiryCardContentSubHeading}>{nickName} £{premiumAmount} policy</Text>
                <View style={[globalStyles.fdr, globalStyles.aic]}>
                  <Feather
                      name="alert-triangle"
                      size={13}
                      color="rgb(226, 51, 51)"
                  />
                  <Text
                      style={smallCardStyles.policyExpiryCardContentCautionText}>Expires
                    on {expireDate}</Text>
                </View>
              </View>
              <Feather
                  name="chevron-right"
                  color={'rgb(102, 102, 102)'}
                  size={25}
              />
            </LinearGradient>
          </Pressable>
      );
    } else if (data.productId === 'Property') {
      const {propertyType, doorNo, street, council, expireDate} = data;
      return (
          <Pressable>
            <LinearGradient
                start={{x: 1, y: 1}}
                end={{x: -0.2, y: -0.2}}
                colors={[
                  POLICIES_COLOR_SCHEMA['2'].topColor,
                  POLICIES_COLOR_SCHEMA['2'].bottomColor,
                ]}
                style={smallCardStyles.policyExpiryCard}
            >
              <Ionicons
                  name="home-outline"
                  color={POLICIES_COLOR_SCHEMA['2'].color}
                  size={40}
              />
              <View style={smallCardStyles.policyExpiryCardContent}>
                <Text
                    style={smallCardStyles.policyExpiryCardContentHeading}>{propertyType} Insurance
                  [{doorNo}, {street}]</Text>
                <Text
                    style={smallCardStyles.policyExpiryCardContentSubHeading}>{council} {propertyType}</Text>
                <View style={[globalStyles.fdr, globalStyles.aic]}>
                  <Feather
                      name="alert-triangle"
                      size={13}
                      color="rgb(226, 51, 51)"
                  />
                  <Text
                      style={smallCardStyles.policyExpiryCardContentCautionText}>Expires
                    on {expireDate}</Text>
                </View>
              </View>
              <Feather
                  name="chevron-right"
                  color={'rgb(102, 102, 102)'}
                  size={25}
              />
            </LinearGradient>
          </Pressable>
      );
    } else return null;
  } else return null;
};

PolicyExpiryCard.propTypes = {
  data: PropTypes.object,
  size: PropTypes.oneOf(['small', 'medium']),
};

export {PolicyExpiryCard};
