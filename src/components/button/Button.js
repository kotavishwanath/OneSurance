import React from 'react';
import {Pressable, Text, View} from 'react-native';
import PropTypes from 'prop-types';
import {globalStyles} from '../../helpers/globalStyles';
import styles from './ButtonStyles';
import LinearGradient from 'react-native-linear-gradient';

const Button = props => {
  const {
    block = false,
    text = '',
    buttonStyle,
    textStyle,
    size = 'medium',
    outline = false,
    icon,
    onPress,
    disabled = false,
  } = props;

  const getButtonStyles = () => {
    let btnStyles = [
      disabled ?
          styles.disabledButtonStyle :
          outline ?
              styles.defaultOutlineButtonStyle :
              styles.defaultButtonStyle,
    ];

    if (typeof buttonStyle !== 'undefined' && typeof buttonStyle === 'object') {
      if (Array.isArray(buttonStyle)) {
        btnStyles = [...btnStyles, ...buttonStyle];
      } else btnStyles.push(buttonStyle);
    }

    if (size === 'small') {
      btnStyles.push(styles.smallDefaultButtonStyle);
    } else btnStyles.push(styles.mediumDefaultButtonStyle);

    if (block) {
      btnStyles.push(styles.fluidButton);
    }

    return btnStyles;
  };

  const getButtonTextStyles = () => {
    let btnTextStyles = [
      disabled ?
          styles.disabledButtonTextStyle :
          outline ?
              styles.defaultOutlineButtonTextStyle :
              styles.defaultButtonTextStyle,
    ];

    if (icon !== undefined) {
      btnTextStyles.push(globalStyles.mr10);
    }

    if (textStyle !== undefined) {
      btnTextStyles.push(textStyle);
    }

    if (size === 'small') {
      btnTextStyles.push(styles.smallDefaultButtonTextStyle);
    } else btnTextStyles.push(styles.mediumDefaultButtonTextStyle);

    return btnTextStyles;
  };

  const btnTextStyles = getButtonTextStyles();
  const btnStyles = getButtonStyles();
  const gradientColors = outline ? ['transparent', 'transparent'] : [
    'rgba(87,57,106,1)',
    'rgba(23,52,86,1)',
  ];

  return (
      <Pressable onPress={onPress} disabled={disabled}>
        {
          disabled && (
              <View style={btnStyles}>
                <Text style={btnTextStyles}>{text}</Text>
                {icon && icon}
              </View>
          )
        }
        {
          !disabled && (
              <LinearGradient
                  start={{x: 0, y: 0}}
                  end={{x: 0, y: 1}}
                  colors={gradientColors}
                  style={btnStyles}
              >
                <Text style={btnTextStyles}>{text}</Text>
                {icon && icon}
              </LinearGradient>
          )
        }
      </Pressable>
  );
};

Button.propTypes = {
  block: PropTypes.bool,
  text: PropTypes.string.isRequired,
  textStyle: PropTypes.object,
  buttonStyle: PropTypes.oneOfType([
    PropTypes.object,
    PropTypes.array,
  ]),
  icon: PropTypes.element,
  outline: PropTypes.bool,
  onPress: PropTypes.func,
  disabled: PropTypes.bool,
  size: PropTypes.oneOf(['small', 'medium']),
};

export {Button};
