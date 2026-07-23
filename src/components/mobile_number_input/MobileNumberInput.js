import React, {Component} from 'react';
import {
  Animated,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import Modal from 'react-native-modal';
import Icon from 'react-native-vector-icons/Feather';
import {bool, func, number, object, string} from 'prop-types';
import {globalStyles} from '../../helpers/globalStyles';
import phoneCodeList from '../../../asserts/Intlphonecodes.json';
import {CountryListWithCodes} from '../country_list_with_codes/CountryListWithCodes';

export class MobileNumberInput extends Component {
  static propTypes = {
    attrName: string.isRequired,
    title: string.isRequired,
    value: string.isRequired,
    isValid: bool,
    validationText: string,
    updateMasterState: func.isRequired,
    keyboardType: string,
    titleActiveSize: number, // to control size of title when field is active
    titleInActiveSize: number, // to control size of title when field is inactive
    titleActiveColor: string, // to control color of title when field is active
    titleInactiveColor: string, // to control color of title when field is active
    textInputStyles: object,
    textInputContainerStyle: object,
    otherTextInputProps: object,
  };

  static defaultProps = {
    keyboardType: 'default',
    isValid: null,
    validationText: '',
    titleActiveSize: 13,
    titleInActiveSize: 13,
    titleActiveColor: '#000000',
    titleInactiveColor: '#000000',
    textInputStyles: {},
    textInputContainerStyle: {},
    otherTextInputAttributes: {},
  };

  constructor(props) {
    super(props);
    const {value} = this.props;
    this.position = new Animated.Value(value ? 1 : 0);
    this.state = {
      isFieldActive: false,
      selectedCountryData: {
        name: 'United Kingdom',
        dial_code: '+44',
        code: 'GB',
      },
      showModal: false,
    };
  }

  handleCountryChange = (data) => {
    this.setState({
      selectedCountryData: data,
      showModal: false,
    });
  };

  _handleFocus = () => {
    if (!this.state.isFieldActive) {
      this.setState({isFieldActive: true});
      Animated.timing(this.position, {
        toValue: 1,
        duration: 150,
        useNativeDriver: false,
      }).start();
    }
  };

  _handleBlur = () => {
    if (this.state.isFieldActive && !this.props.value) {
      this.setState({
        isFieldActive: false,
      });
      Animated.timing(this.position, {
        toValue: 0,
        duration: 150,
        useNativeDriver: false,
      }).start();
    }
  };

  _onChangeText = mobileNumber => {
    const {selectedCountryData: countryData} = this.state;
    const {attrName, updateMasterState} = this.props;
    updateMasterState(attrName, {countryData, mobileNumber});
  };

  _returnTextInputStyles = () => {
    const {isValid, textInputStyles} = this.props;
    if (isValid === null || isValid === undefined) {
      return [Styles.textInput, Styles.textInputBorder, textInputStyles];
    } else if (isValid) {
      return [Styles.textInput, Styles.textInputSuccessBorder, textInputStyles];
    }
    return [Styles.textInput, Styles.textInputErrorBorder, textInputStyles];
  };

  render() {
    const {
      title,
      value,
      keyboardType,
      textInputContainerStyle,
      isValid,
      validationText,
      otherTextInputProps,
    } = this.props;
    const {selectedCountryData: {code, dial_code}, showModal} = this.state;

    return (
        <View style={[Styles.container, textInputContainerStyle]}>
          <View style={Styles.textInputWrapper}>
            <Text style={Styles.titleStyles}>{title}</Text>
            <View style={this._returnTextInputStyles()}>
              <Pressable onPress={() => this.setState({showModal: true})}>
                <View
                    style={{
                      height: '100%',
                      flexDirection: 'row',
                      alignItems: 'center',
                      marginRight: 10,
                    }}
                >
                  <Text
                      style={[
                        globalStyles.bold,
                        {
                          fontSize: 17,
                          color: '#0a3bec',
                        },
                      ]}
                  >{code} {dial_code}</Text>
                  <Icon name="chevron-down" size={22} color="#0a3bec"/>
                </View>
              </Pressable>
              <TextInput
                  value={value}
                  style={[
                    globalStyles.fl1,
                    globalStyles.m0,
                    globalStyles.p0,
                    {
                      fontSize: 17,
                      height: '100%',
                      color: '#000000',
                    },
                  ]}
                  underlineColorAndroid="transparent"
                  onChangeText={this._onChangeText}
                  keyboardType={keyboardType}
                  clearButtonMode="while-editing"
                  {...otherTextInputProps}
              />
            </View>
          </View>
          {isValid === false &&
          <Text style={Styles.textInputErrorText}>{validationText}</Text>}
          <Modal
              style={{
                flex: 1,
                justifyContent: 'flex-end',
                margin: 0,
              }}
              isVisible={showModal}
              useNativeDriver={true}
              swipeDirection={['left', 'right']}
              onSwipeComplete={() => this.setState({showModal: false})}
              onBackdropPress={() => this.setState({showModal: false})}
          >
            <View
                style={{
                  height: 300,
                  backgroundColor: '#ffffff',
                  borderTopLeftRadius: 15,
                  borderTopRightRadius: 15,
                  overflow: 'hidden',
                }}
            >
              <CountryListWithCodes
                  data={phoneCodeList}
                  selectedCountryCode={code}
                  onCountryChange={this.handleCountryChange}
              />
            </View>
          </Modal>
        </View>
    );
  }
}

const Styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  textInputWrapper: {
    width: '100%',
    height: 60,
    justifyContent: 'flex-end',
    position: 'relative',
  },
  textInput: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 40,
    margin: 0,
    padding: 0,
    borderBottomWidth: 1,
  },
  textInputBorder: {
    borderBottomColor: '#000000',
  },
  textInputErrorBorder: {
    borderBottomColor: '#ed132c',
  },
  textInputSuccessBorder: {
    borderBottomColor: '#00a06b',
  },
  textInputErrorText: {
    fontSize: 13,
    lineHeight: 18,
    letterSpacing: -0.08,
    color: '#ed132c',
    marginTop: 3,
  },
  titleStyles: {
    position: 'absolute',
    top: 0,
  },
});
