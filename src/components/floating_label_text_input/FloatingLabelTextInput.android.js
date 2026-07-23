import React, {Component, memo} from 'react';
import {Animated, Pressable, StyleSheet, TextInput} from 'react-native';
import Clipboard from '@react-native-clipboard/clipboard';
import {bool, func, number, object, oneOfType, string} from 'prop-types';
import {GLOBAL_FONT_FAMILY} from '../../helpers/utils';

const styles = StyleSheet.create({
  fltiView: {
    justifyContent: 'flex-end',
    position: 'relative',
    backgroundColor: '#ffffff',
    height: 56,
    borderWidth: 1,
    borderColor: '#cccccc',
    borderRadius: 3,
    overflow: 'hidden',
  },
  fltiViewInactive: {
    borderColor: '#cccccc',
  },
  fltiViewActive: {
    borderColor: '#8660a5',
  },
  fltiViewError: {
    borderColor: '#e23333',
  },
  flti: {
    width: '100%',
    height: '70%',
    paddingHorizontal: 15,
    paddingVertical: 10,
  },
  fltiLabel: {
    position: 'absolute',
    left: 15,
    zIndex: 5,
    fontFamily: GLOBAL_FONT_FAMILY.Regular,
  },
});

class FloatingLabelTextInputTwoPre extends Component {
  static propTypes = {
    attrName: string.isRequired,
    title: string.isRequired,
    value: oneOfType([
      string,
      number,
    ]),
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
    disablePaste: bool,
  };

  static defaultProps = {
    keyboardType: 'default',
    isValid: null,
    validationText: '',
    titleActiveSize: 12,
    titleInActiveSize: 14,
    titleActiveColor: '#999999',
    titleInactiveColor: '#666666',
    textInputStyles: {},
    textInputContainerStyle: {},
    otherTextInputAttributes: {},
    disablePaste: false,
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
    if (this.props.disablePaste) {
      this.clearClipboard();
    }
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
    if (this.state.isFieldActive) {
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

  _returnWrapperStyles = () => {
    const {
      state: {isFieldActive},
      props: {textInputContainerStyle, isValid},
    } = this;
    const wrapperStyles = [styles.fltiView, textInputContainerStyle];

    if (isValid === false) {
      wrapperStyles.push(styles.fltiViewError);
    } else if (isFieldActive) {
      wrapperStyles.push(styles.fltiViewActive);
    } else wrapperStyles.push(styles.fltiViewInactive);

    return wrapperStyles;
  };

  _returnAnimatedTitleStyles = () => {
    const {isFieldActive} = this.state;
    const {
      value,
      titleActiveColor,
      titleInactiveColor,
      titleActiveSize,
      titleInActiveSize,
    } = this.props;

    return value.length > 0 ? {
      top: 5,
      fontSize: titleActiveSize,
      color: titleActiveColor,
    } : {
      top: this.position.interpolate({
        inputRange: [0, 1.5],
        outputRange: [17, 0],
      }),
      fontSize: isFieldActive ? titleActiveSize : titleInActiveSize,
      color: isFieldActive ? titleActiveColor : titleInactiveColor,
    };
  };

  focusTextInput = () => {
    this.textInput && this.textInput.focus();
  };

  clearClipboard = () => {
    Clipboard.setString('');
  };

  render() {
    const {
      title,
      value,
      keyboardType,
      disablePaste,
      otherTextInputProps,
    } = this.props;

    return (
        <Pressable
            style={this._returnWrapperStyles}
            onPress={this.focusTextInput}
        >
          <Animated.Text
              style={[
                styles.fltiLabel,
                this._returnAnimatedTitleStyles(),
              ]}
          >{title}</Animated.Text>
          {
            disablePaste ? (
                <TextInput
                    ref={input => this.textInput = input}
                    value={value}
                    onFocus={this._handleFocus}
                    onBlur={this._handleBlur}
                    onChangeText={this._onChangeText}
                    keyboardType={keyboardType}
                    style={styles.flti}
                    onSelectionChange={this.clearClipboard}
                    {...otherTextInputProps}
                />
            ) : (
                <TextInput
                    ref={input => this.textInput = input}
                    value={value}
                    onFocus={this._handleFocus}
                    onBlur={this._handleBlur}
                    onChangeText={this._onChangeText}
                    keyboardType={keyboardType}
                    style={styles.flti}
                    {...otherTextInputProps}
                />
            )
          }
        </Pressable>
    );
  }
}

const FloatingLabelTextInput = memo(FloatingLabelTextInputTwoPre);

export {FloatingLabelTextInput};
