import React, {Component} from 'react';
import {Image, ImageBackground} from 'react-native';
import {deviceWidth} from '../../helpers/utils';

export default class ScaledBackground extends Component {
  constructor(props) {
    super(props);
    this.state = {
      uri: props.uri,
      width: 0,
      height: 0,
    };
  }

  componentDidMount() {
    this.convertImage();
  }

  componentDidUpdate(prevProps) {
    if (this.props.uri !== prevProps.uri) {
      this.convertImage();
    }
  }

  convertImage = () => {
    const {uri, width} = this.props;
    let newWidth = width === undefined ? deviceWidth : width;

    const {width: imageWidth, height: imageHeight} = Image.resolveAssetSource(
        uri);

    this.setState({
      width: newWidth,
      height: imageHeight * (newWidth / imageWidth),
    });

    // Image.getSize(uri, (imgWidth, imgHeight) => {
    //   this.setState({
    //     width: newWidth,
    //     height: imgHeight * (newWidth / imgWidth),
    //   });
    // });
  };

  render() {
    const {uri, children} = this.props;
    const {width, height} = this.state;

    return (
        <ImageBackground
            source={uri}
            style={{height, width}}
        >
          {children}
        </ImageBackground>
    );
  }
}
