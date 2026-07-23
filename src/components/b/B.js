import React from 'react';
import {Text} from 'react-native';
import PropTypes from 'prop-types';

const B = ({fontSize = 14, color = '#050a19', children}) => {

  const styles = {
    fontSize,
    fontWeight: 'bold',
    color,
  };

  return <Text style={styles}>{children}</Text>;
};

B.propTypes = {
  fontSize: PropTypes.number,
  color: PropTypes.string,
};

export {B};
