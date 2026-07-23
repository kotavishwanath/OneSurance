import React, {Component} from 'react';
import {Animated, StyleSheet, Text, TextInput, View} from 'react-native';
import {bool, func, number, object, string} from 'prop-types';

export class FloatingLabelInput extends Component {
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
    };
  }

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
      this.setState({isFieldActive: false});
      Animated.timing(this.position, {
        toValue: 0,
        duration: 150,
        useNativeDriver: false,
      }).start();
    }
  };

  _onChangeText = (updatedValue) => {
    const {attrName, updateMasterState} = this.props;
    updateMasterState(attrName, updatedValue);
  };

  _returnAnimatedTitleStyles = () => {
    const {isFieldActive} = this.state;
    const {
      titleActiveColor,
      titleInactiveColor,
      titleActiveSize,
      titleInActiveSize,
    } = this.props;

    return {
      top: this.position.interpolate({
        inputRange: [0, 1],
        outputRange: [30, 0],
      }),
      fontSize: isFieldActive ? titleActiveSize : titleInActiveSize,
      color: isFieldActive ? titleActiveColor : titleInactiveColor,
    };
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

    return (
        <View style={[Styles.container, textInputContainerStyle]}>
          <View style={Styles.textInputWrapper}>
            <Animated.Text
                style={[
                  Styles.titleStyles,
                  this._returnAnimatedTitleStyles(),
                ]}
            >
              {title}
            </Animated.Text>
            <TextInput
                value={value}
                style={this._returnTextInputStyles()}
                underlineColorAndroid="transparent"
                onFocus={this._handleFocus}
                onBlur={this._handleBlur}
                onChangeText={this._onChangeText}
                keyboardType={keyboardType}
                clearButtonMode="while-editing"
                {...otherTextInputProps}
            />
          </View>
          {isValid === false &&
          <Text style={Styles.textInputErrorText}>{validationText}</Text>}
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
    fontSize: 17,
    height: 40,
    margin: 0,
    padding: 0,
    color: '#000000',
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
  },
});
