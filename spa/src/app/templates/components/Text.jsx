import PropTypes from 'prop-types';
import { decodeIfEscaped } from '../../services/content-service';

const Text = ({ text }) => {
  return (
    <div
      className='py-6 px-8 bg-light-green'
      dangerouslySetInnerHTML={{ __html: decodeIfEscaped(text) }}
    />
  );
};

Text.propTypes = {
  text: PropTypes.string,
};

export default Text;
